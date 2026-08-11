"use client";

import { useCallback, useEffect, useState } from "react";
import { parseAbiItem, type Address, type Hash } from "viem";
import { usePublicClient } from "wagmi";
import { stakefoldContracts } from "@/config/contracts";

const stakedEvent = parseAbiItem(
  "event Staked(address indexed account, uint256 amount)",
);
const unstakedEvent = parseAbiItem(
  "event Unstaked(address indexed account, uint256 amount)",
);
const rewardPaidEvent = parseAbiItem(
  "event RewardPaid(address indexed account, uint256 amount)",
);
const approvalEvent = parseAbiItem(
  "event Approval(address indexed owner, address indexed spender, uint256 value)",
);

export type OnchainActivityItem = {
  hash: Hash;
  method: "approve" | "stake" | "claimRewards" | "unstake";
  label: string;
  amount?: bigint;
  blockNumber: bigint;
  timestamp: number;
  logIndex: number;
};

export function useStakefoldActivity({
  address,
  enabled,
  refreshKey = 0,
}: {
  address?: Address;
  enabled: boolean;
  refreshKey?: number;
}) {
  const client = usePublicClient();
  const [items, setItems] = useState<OnchainActivityItem[]>([]);
  const [positionStartedAt, setPositionStartedAt] = useState<number>();
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string>();

  const refetch = useCallback(async () => {
    if (!enabled || !address || !client || stakefoldContracts.deploymentBlock === 0n) {
      setItems([]);
      setPositionStartedAt(undefined);
      return;
    }

    setIsLoading(true);
    setError(undefined);

    try {
      const fromBlock = stakefoldContracts.deploymentBlock;
      const [staked, unstaked, rewards, approvals] = await Promise.all([
        client.getLogs({
          address: stakefoldContracts.vault,
          event: stakedEvent,
          args: { account: address },
          fromBlock,
          toBlock: "latest",
        }),
        client.getLogs({
          address: stakefoldContracts.vault,
          event: unstakedEvent,
          args: { account: address },
          fromBlock,
          toBlock: "latest",
        }),
        client.getLogs({
          address: stakefoldContracts.vault,
          event: rewardPaidEvent,
          args: { account: address },
          fromBlock,
          toBlock: "latest",
        }),
        client.getLogs({
          address: stakefoldContracts.token,
          event: approvalEvent,
          args: { owner: address, spender: stakefoldContracts.vault },
          fromBlock,
          toBlock: "latest",
        }),
      ]);

      const rawItems = [
        ...staked.map((log) => ({
          hash: log.transactionHash,
          method: "stake" as const,
          label: "Stake STF",
          amount: log.args.amount,
          blockNumber: log.blockNumber,
          logIndex: log.logIndex,
        })),
        ...unstaked.map((log) => ({
          hash: log.transactionHash,
          method: "unstake" as const,
          label: "Unstake STF",
          amount: log.args.amount,
          blockNumber: log.blockNumber,
          logIndex: log.logIndex,
        })),
        ...rewards.map((log) => ({
          hash: log.transactionHash,
          method: "claimRewards" as const,
          label: "Claim rewards",
          amount: log.args.amount,
          blockNumber: log.blockNumber,
          logIndex: log.logIndex,
        })),
        ...approvals.map((log) => ({
          hash: log.transactionHash,
          method: "approve" as const,
          label: "Approve STF",
          amount: log.args.value,
          blockNumber: log.blockNumber,
          logIndex: log.logIndex,
        })),
      ];

      const blockNumbers = [...new Set(rawItems.map((item) => item.blockNumber.toString()))].map(
        (value) => BigInt(value),
      );
      const blocks = await Promise.all(
        blockNumbers.map((blockNumber) => client.getBlock({ blockNumber })),
      );
      const timestamps = new Map(
        blocks.map((block) => [block.number.toString(), Number(block.timestamp)]),
      );

      const hydrated = rawItems
        .map((item) => ({
          ...item,
          timestamp: timestamps.get(item.blockNumber.toString()) ?? 0,
        }))
        .sort((a, b) => {
          if (a.blockNumber === b.blockNumber) return b.logIndex - a.logIndex;
          return a.blockNumber > b.blockNumber ? -1 : 1;
        });

      const positionEvents = hydrated
        .filter((item) => item.method === "stake" || item.method === "unstake")
        .sort((a, b) => {
          if (a.blockNumber === b.blockNumber) return a.logIndex - b.logIndex;
          return a.blockNumber < b.blockNumber ? -1 : 1;
        });

      let runningPosition = 0n;
      let cycleStartedAt: number | undefined;
      for (const item of positionEvents) {
        if (item.method === "stake") {
          if (runningPosition === 0n) cycleStartedAt = item.timestamp;
          runningPosition += item.amount ?? 0n;
        } else {
          const amount = item.amount ?? 0n;
          runningPosition = amount >= runningPosition ? 0n : runningPosition - amount;
          if (runningPosition === 0n) cycleStartedAt = undefined;
        }
      }

      setItems(hydrated);
      setPositionStartedAt(cycleStartedAt);
    } catch (activityError) {
      setError(
        activityError instanceof Error
          ? activityError.message.split("\n")[0]
          : "Activity could not be read from the testnet.",
      );
    } finally {
      setIsLoading(false);
    }
  }, [address, client, enabled]);

  useEffect(() => {
    void refetch();
  }, [refetch, refreshKey]);

  useEffect(() => {
    if (!enabled) return;
    const interval = window.setInterval(() => void refetch(), 20_000);
    return () => window.clearInterval(interval);
  }, [enabled, refetch]);

  return { items, positionStartedAt, isLoading, error, refetch };
}
