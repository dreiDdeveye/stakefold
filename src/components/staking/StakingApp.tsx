"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  ExternalLink,
  FlaskConical,
  Gift,
  Loader2,
  RefreshCw,
  Wallet,
} from "lucide-react";
import { formatUnits, parseUnits, zeroAddress, type Hash } from "viem";
import {
  useAccount,
  useReadContracts,
  useWaitForTransactionReceipt,
  useWriteContract,
} from "wagmi";
import { BrandMark } from "@/components/BrandMark";
import { TestnetBadge } from "@/components/TestnetBadge";
import { PositionPanel } from "@/components/staking/PositionPanel";
import { ProtocolInfo } from "@/components/protocol/ProtocolInfo";
import { ContractsSection } from "@/components/protocol/ContractsSection";
import { Activity } from "@/components/transaction/Activity";
import { TransactionStatus } from "@/components/transaction/TransactionStatus";
import { NetworkSwitcher } from "@/components/wallet/NetworkSwitcher";
import { WalletMenu } from "@/components/wallet/WalletMenu";
import { useWalletModal } from "@/components/wallet/WalletModalProvider";
import { useStakefoldActivity } from "@/hooks/useStakefoldActivity";
import {
  idleTransaction,
  transactionErrorMessage,
  transactionTechnicalDetails,
  type TransactionMethod,
  type TransactionState,
} from "@/lib/blockchain/transactions";
import {
  STF_DECIMALS,
  formatStf,
} from "@/lib/formatters/token";
import {
  ROBINHOOD_TESTNET_CHAIN_ID,
  robinhoodTestnetDetails,
} from "@/config/robinhood-testnet";
import {
  stakefoldContracts,
  stakefoldContractsConfigured,
} from "@/config/contracts";
import {
  stakefoldTestTokenAbi,
  stakefoldVaultAbi,
} from "@/contracts/abis";

type ActionMode = "stake" | "unstake";

export function StakingApp() {
  const { open: openWallet } = useWalletModal();
  const { address, isConnected, chainId } = useAccount();
  const [mounted, setMounted] = useState(false);
  const [mode, setMode] = useState<ActionMode>("stake");
  const [amount, setAmount] = useState("");
  const [transaction, setTransaction] = useState<TransactionState>(idleTransaction);
  const [activeHash, setActiveHash] = useState<Hash>();
  const [activityRefreshKey, setActivityRefreshKey] = useState(0);

  useEffect(() => setMounted(true), []);

  const connected = mounted && isConnected && Boolean(address);
  const onTestnet = connected && chainId === ROBINHOOD_TESTNET_CHAIN_ID;
  const readsEnabled = Boolean(onTestnet && address && stakefoldContractsConfigured);
  const account = address ?? zeroAddress;

  const reads = useReadContracts({
    allowFailure: true,
    contracts: [
      { address: stakefoldContracts.token, abi: stakefoldTestTokenAbi, functionName: "balanceOf", args: [account] },
      { address: stakefoldContracts.token, abi: stakefoldTestTokenAbi, functionName: "allowance", args: [account, stakefoldContracts.vault] },
      { address: stakefoldContracts.vault, abi: stakefoldVaultAbi, functionName: "balanceOf", args: [account] },
      { address: stakefoldContracts.vault, abi: stakefoldVaultAbi, functionName: "earned", args: [account] },
      { address: stakefoldContracts.vault, abi: stakefoldVaultAbi, functionName: "totalStaked" },
      { address: stakefoldContracts.vault, abi: stakefoldVaultAbi, functionName: "availableRewards" },
      { address: stakefoldContracts.token, abi: stakefoldTestTokenAbi, functionName: "FAUCET_AMOUNT" },
      { address: stakefoldContracts.token, abi: stakefoldTestTokenAbi, functionName: "FAUCET_COOLDOWN" },
      { address: stakefoldContracts.token, abi: stakefoldTestTokenAbi, functionName: "lastFaucetClaim", args: [account] },
      { address: stakefoldContracts.token, abi: stakefoldTestTokenAbi, functionName: "faucetEnabled" },
      { address: stakefoldContracts.vault, abi: stakefoldVaultAbi, functionName: "REWARD_RATE_NUMERATOR" },
      { address: stakefoldContracts.vault, abi: stakefoldVaultAbi, functionName: "REWARD_RATE_DENOMINATOR" },
    ],
    query: {
      enabled: readsEnabled,
      refetchInterval: 10_000,
    },
  });

  const resultAt = (index: number) => reads.data?.[index]?.result;
  const bigintAt = (index: number) => {
    const value = resultAt(index);
    return typeof value === "bigint" ? value : 0n;
  };

  const tokenBalance = bigintAt(0);
  const allowance = bigintAt(1);
  const stakedBalance = bigintAt(2);
  const earnedRewards = bigintAt(3);
  const totalStaked = bigintAt(4);
  const rewardPool = bigintAt(5);
  const faucetAmount = bigintAt(6);
  const faucetCooldown = bigintAt(7);
  const lastFaucetClaim = bigintAt(8);
  const faucetEnabled = resultAt(9) === true;
  const rewardRateNumerator = bigintAt(10);
  const rewardRateDenominator = bigintAt(11);
  const readingContracts = reads.isPending;
  const contractReadFailed =
    reads.isError || Boolean(reads.data?.some((result) => result.status === "failure"));

  const rewardRateDisplay = (() => {
    if (readingContracts) return "Reading…";
    if (contractReadFailed || rewardRateDenominator === 0n) return "Unavailable";
    const percentage = (Number(rewardRateNumerator) / Number(rewardRateDenominator)) * 100;
    return `${percentage.toLocaleString(undefined, {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    })}%`;
  })();

  const displayValue = (value: bigint, precision = 4) => {
    if (readingContracts) return "Reading…";
    if (contractReadFailed) return "Unavailable";
    return formatStf(value, precision);
  };

  const parsedAmount = useMemo(() => {
    try {
      return amount ? parseUnits(amount, STF_DECIMALS) : 0n;
    } catch {
      return 0n;
    }
  }, [amount]);

  const availableForMode = mode === "stake" ? tokenBalance : stakedBalance;
  const amountValid =
    !readingContracts &&
    !contractReadFailed &&
    parsedAmount > 0n &&
    parsedAmount <= availableForMode;
  const approvalRequired = mode === "stake" && parsedAmount > allowance;
  const faucetOnCooldown =
    lastFaucetClaim > 0n &&
    BigInt(Math.floor(Date.now() / 1000)) < lastFaucetClaim + faucetCooldown;

  const activity = useStakefoldActivity({
    address,
    enabled: readsEnabled,
    refreshKey: activityRefreshKey,
  });

  const writer = useWriteContract();
  const receipt = useWaitForTransactionReceipt({
    hash: activeHash,
    chainId: ROBINHOOD_TESTNET_CHAIN_ID,
    query: { enabled: Boolean(activeHash) },
  });

  useEffect(() => {
    if (!activeHash || !receipt.isSuccess || !receipt.data) return;
    setTransaction((current) => ({
      ...current,
      phase: "confirmed",
      hash: activeHash,
      blockNumber: receipt.data.blockNumber,
      message: "Transaction confirmed",
    }));
    if (transaction.method !== "approve") setAmount("");
    setActiveHash(undefined);
    setActivityRefreshKey((key) => key + 1);
    void reads.refetch();
  }, [activeHash, receipt.data, receipt.isSuccess, reads, transaction.method]);

  useEffect(() => {
    if (!activeHash || !receipt.isError) return;
    setTransaction((current) => ({
      ...current,
      phase: "error",
      hash: activeHash,
      message: "The transaction was submitted but its receipt could not be confirmed. Check the explorer before retrying.",
      technicalDetails: receipt.error?.message,
    }));
    setActiveHash(undefined);
  }, [activeHash, receipt.error, receipt.isError]);

  const pending =
    writer.isPending ||
    transaction.phase === "wallet" ||
    transaction.phase === "confirming";

  const execute = async ({
    method,
    label,
    actionAmount,
    request,
  }: {
    method: TransactionMethod;
    label: string;
    actionAmount?: bigint;
    request: Parameters<typeof writer.writeContractAsync>[0];
  }) => {
    if (pending) return;
    if (!connected) {
      setTransaction({ phase: "error", method, label, amount: actionAmount, message: "Connect a wallet before submitting a transaction." });
      return;
    }
    if (!onTestnet) {
      setTransaction({ phase: "error", method, label, amount: actionAmount, message: "Switch to Robinhood Chain Testnet before submitting." });
      return;
    }

    writer.reset();
    setTransaction({ phase: "wallet", method, label, amount: actionAmount });

    try {
      const hash = await writer.writeContractAsync(request);
      setActiveHash(hash);
      setTransaction({
        phase: "confirming",
        method,
        label,
        amount: actionAmount,
        hash,
      });
    } catch (error) {
      setTransaction({
        phase: "error",
        method,
        label,
        amount: actionAmount,
        message: transactionErrorMessage(error),
        technicalDetails: transactionTechnicalDetails(error),
      });
    }
  };

  const primaryAction = () => {
    if (!amountValid) return;
    if (mode === "unstake") {
      return execute({
        method: "unstake",
        label: "Unstake STF",
        actionAmount: parsedAmount,
        request: {
          address: stakefoldContracts.vault,
          abi: stakefoldVaultAbi,
          functionName: "unstake",
          args: [parsedAmount],
          chainId: ROBINHOOD_TESTNET_CHAIN_ID,
          gas: 250_000n,
        },
      });
    }
    if (approvalRequired) {
      return execute({
        method: "approve",
        label: "Approve STF",
        actionAmount: parsedAmount,
        request: {
          address: stakefoldContracts.token,
          abi: stakefoldTestTokenAbi,
          functionName: "approve",
          args: [stakefoldContracts.vault, parsedAmount],
          chainId: ROBINHOOD_TESTNET_CHAIN_ID,
          gas: 120_000n,
        },
      });
    }
    return execute({
      method: "stake",
      label: "Stake STF",
      actionAmount: parsedAmount,
      request: {
        address: stakefoldContracts.vault,
        abi: stakefoldVaultAbi,
        functionName: "stake",
        args: [parsedAmount],
        chainId: ROBINHOOD_TESTNET_CHAIN_ID,
        gas: 250_000n,
      },
    });
  };

  const chooseUnstake = () => {
    setMode("unstake");
    setAmount("");
    window.setTimeout(
      () => document.getElementById("staking-action")?.scrollIntoView({ behavior: "smooth", block: "center" }),
      50,
    );
  };

  return (
    <main id="main-content" className="min-h-screen bg-warm text-black">
      <header className="sticky top-0 z-50 border-b border-line bg-white/95 backdrop-blur-md">
        <div className="site-container flex min-h-[78px] items-center justify-between gap-3 py-3">
          <div className="flex items-center gap-3 sm:gap-4">
            <Link href="/" className="flex items-center gap-2.5" aria-label="Stakefold home">
              <BrandMark className="h-7 w-7" />
              <span className="hidden text-[13px] font-bold sm:inline">STAKEFOLD</span>
            </Link>
            <TestnetBadge />
          </div>
          <div className="flex items-center gap-2 sm:gap-3">
            <span className="hidden items-center gap-2 text-[9px] font-bold uppercase tracking-[0.13em] text-muted md:flex">
              <span className="h-2 w-2 rounded-full bg-signal" /> Robinhood Chain Testnet
            </span>
            <Link href="/" className="hidden items-center gap-2 text-xs font-semibold text-muted hover:text-black lg:flex">
              <ArrowLeft className="h-3.5 w-3.5" /> Protocol home
            </Link>
            <WalletMenu disconnectedLabel="Connect Wallet" />
          </div>
        </div>
      </header>

      <div className="site-container py-8 sm:py-12 lg:py-16">
        <div className="mb-10 flex flex-col gap-6 border-b border-black pb-8 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="eyebrow mb-5">Staking / Robinhood Chain Testnet</p>
            <h1 className="text-[clamp(3.5rem,7vw,7rem)] font-semibold leading-[0.86] tracking-[-0.075em]">Stake STF.</h1>
          </div>
          <div className="max-w-md border-l border-black pl-5">
            <p className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.14em]"><FlaskConical className="h-4 w-4 text-[#739600]" /> Testnet assets only</p>
            <p className="mt-3 text-sm leading-6 text-muted">This application uses testnet assets with no monetary value.</p>
          </div>
        </div>

        {!connected ? (
          <ConnectionGate icon={<Wallet className="h-6 w-6" />} title="Connect Wallet" description="Connect an EVM wallet to read your live STF balance and protocol position." action={<button type="button" onClick={openWallet} className="button-primary">Connect Wallet <ArrowRight className="h-4 w-4" /></button>} />
        ) : !onTestnet ? (
          <ConnectionGate icon={<RefreshCw className="h-6 w-6" />} title="Wrong network" description="Switch to Robinhood Chain Testnet. No mainnet contracts or balances are used." action={<NetworkSwitcher />} />
        ) : !stakefoldContractsConfigured ? (
          <ConnectionGate icon={<RefreshCw className="h-6 w-6" />} title="Contracts unavailable" description="Public testnet contract addresses are not configured. No values have been substituted." />
        ) : (
          <>
            {contractReadFailed ? (
              <p className="mb-5 rounded-[18px] border border-[#F0C9C2] bg-[#FFF1EE] px-5 py-4 text-sm text-[#8A2E23]" role="alert">The testnet RPC could not return complete contract state. No balances or positions have been estimated.</p>
            ) : null}

            <div className="grid gap-4 lg:grid-cols-[0.9fr_1.1fr]">
              <section id="staking-action" className="min-w-0 rounded-card border border-line bg-white p-6 sm:p-9 lg:p-10">
                <div className="flex items-start justify-between gap-4">
                  <div><p className="eyebrow">Staking</p><h2 className="mt-3 text-[2.5rem] font-semibold leading-none tracking-[-0.055em]">{mode === "stake" ? "Stake STF" : "Unstake STF"}</h2></div>
                  <span className="rounded-full border border-line px-3 py-2 text-[9px] font-bold uppercase tracking-[0.13em]">Contract live</span>
                </div>

                <div className="mt-8 flex items-end justify-between border-b border-line pb-5">
                  <div><p className="eyebrow">Available balance</p><p className="mt-3 text-[1.65rem] font-semibold tracking-[-0.04em]">{displayValue(availableForMode)}</p></div>
                  <button type="button" onClick={() => { setMode(mode === "stake" ? "unstake" : "stake"); setAmount(""); }} className="text-xs font-semibold underline decoration-line underline-offset-4">Switch to {mode === "stake" ? "unstake" : "stake"}</button>
                </div>

                <div className="mt-7">
                  <div className="flex items-center justify-between"><label htmlFor="stake-amount" className="eyebrow">Amount</label><button type="button" disabled={readingContracts || contractReadFailed} onClick={() => setAmount(formatUnits(availableForMode, STF_DECIMALS))} className="text-[10px] font-bold uppercase tracking-[0.12em] text-muted hover:text-black disabled:opacity-40">Max</button></div>
                  <div className="mt-3 flex items-end gap-3 border-b border-black pb-4"><input id="stake-amount" inputMode="decimal" value={amount} onChange={(event) => { if (/^\d*\.?\d*$/.test(event.target.value)) setAmount(event.target.value); }} placeholder="0.0" className="min-w-0 flex-1 bg-transparent text-[clamp(2.8rem,7vw,5.5rem)] font-semibold leading-none tracking-[-0.065em] outline-none placeholder:text-black/15" /><span className="pb-1 text-sm font-bold">STF</span></div>
                </div>

                <div className="mt-5 flex items-center justify-between text-[9px] font-bold uppercase tracking-[0.13em] text-muted" aria-live="polite">
                  <span>Transaction state</span>
                  <span className="flex items-center gap-2"><span className={`h-2 w-2 rounded-full ${amountValid ? "bg-signal" : "bg-black/20"}`} />{pending ? "In progress" : amountValid ? "Ready" : "Idle"}</span>
                </div>
                <button type="button" onClick={primaryAction} disabled={!amountValid || pending} className="button-primary mt-3 w-full justify-between disabled:cursor-not-allowed disabled:opacity-35">
                  <span>{transaction.phase === "wallet" ? "Confirm in wallet" : transaction.phase === "submitting" ? "Submitting transaction…" : transaction.phase === "confirming" ? "Confirming transaction…" : mode === "unstake" ? "Unstake STF" : approvalRequired ? "Approve STF" : "Stake STF"}</span>
                  {pending ? <Loader2 className="h-4 w-4 animate-spin" /> : <ArrowRight className="h-4 w-4" />}
                </button>
                {mode === "stake" && approvalRequired && amountValid ? <p className="mt-3 text-xs leading-5 text-muted">Approval is required before the vault can transfer this STF amount.</p> : null}

                <TransactionStatus transaction={transaction} onDismiss={() => setTransaction(idleTransaction)} />

                <div className="mt-7 flex flex-col gap-3 border-t border-line pt-5 text-xs sm:flex-row sm:items-center sm:justify-between">
                  <div><p className="font-semibold">Need test STF?</p><p className="mt-1 text-muted">Contract faucet: {displayValue(faucetAmount)}</p></div>
                  <button type="button" disabled={readingContracts || contractReadFailed || !faucetEnabled || faucetOnCooldown || pending} onClick={() => execute({ method: "faucet", label: "Claim faucet STF", actionAmount: faucetAmount, request: { address: stakefoldContracts.token, abi: stakefoldTestTokenAbi, functionName: "claimFaucet", chainId: ROBINHOOD_TESTNET_CHAIN_ID, gas: 200_000n } })} className="flex items-center gap-2 font-semibold disabled:opacity-35">{faucetOnCooldown ? "Faucet cooldown active" : "Claim test STF"}<Gift className="h-3.5 w-3.5" /></button>
                </div>
              </section>

              <PositionPanel
                staked={displayValue(stakedBalance)}
                rewards={displayValue(earnedRewards, 6)}
                apr={rewardRateDisplay}
                startedAt={activity.positionStartedAt}
                hasStake={!readingContracts && !contractReadFailed && stakedBalance > 0n}
                canClaim={!readingContracts && !contractReadFailed && earnedRewards > 0n}
                pending={pending}
                onUnstake={chooseUnstake}
                onClaim={() => execute({ method: "claimRewards", label: "Claim rewards", actionAmount: earnedRewards, request: { address: stakefoldContracts.vault, abi: stakefoldVaultAbi, functionName: "claimRewards", chainId: ROBINHOOD_TESTNET_CHAIN_ID, gas: 250_000n } })}
              />
            </div>

            <div className="mt-4"><ProtocolInfo totalStaked={displayValue(totalStaked)} rewardPool={displayValue(rewardPool)} apr={rewardRateDisplay} /></div>
            <div className="mt-16 sm:mt-24"><Activity items={activity.items} isLoading={activity.isLoading} error={activity.error} /></div>
            <div className="mt-16 sm:mt-24"><ContractsSection token={stakefoldContracts.token} vault={stakefoldContracts.vault} /></div>
          </>
        )}

        <footer className="mt-12 flex flex-col gap-3 border-t border-line pt-6 text-[11px] leading-5 text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>Testnet rewards have no monetary value. The contract-configured APR is not an investment return.</p>
          <p>Stakefold is an independent third-party prototype and is not affiliated with, endorsed by, or sponsored by Robinhood.</p>
        </footer>
      </div>
    </main>
  );
}

function ConnectionGate({ icon, title, description, action }: { icon: React.ReactNode; title: string; description: string; action?: React.ReactNode }) {
  return (
    <section className="grid min-h-[470px] place-items-center rounded-panel border border-line bg-white p-6 text-center">
      <div className="max-w-md"><span className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-signal">{icon}</span><h2 className="mt-7 text-[2.5rem] font-semibold leading-none tracking-[-0.055em]">{title}</h2><p className="mt-4 text-sm leading-6 text-muted">{description}</p>{action ? <div className="mx-auto mt-7 max-w-sm">{action}</div> : null}</div>
    </section>
  );
}
