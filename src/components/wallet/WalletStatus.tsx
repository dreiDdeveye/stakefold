"use client";

import { useEffect, useMemo, useState } from "react";
import { Check, Copy, ExternalLink, LogOut } from "lucide-react";
import { usePathname, useRouter } from "next/navigation";
import { formatUnits } from "viem";
import { useAccount, useBalance, useDisconnect } from "wagmi";
import {
  ROBINHOOD_TESTNET_CHAIN_ID,
  robinhoodTestnetDetails,
} from "@/config/robinhood-testnet";
import { NetworkSwitcher } from "@/components/wallet/NetworkSwitcher";

function shortenAddress(address: string) {
  return `${address.slice(0, 6)}…${address.slice(-4)}`;
}

function displayBalance(value?: string) {
  if (value === undefined) return null;
  const amount = Number(value);
  if (!Number.isFinite(amount)) return null;
  if (amount === 0) return "0 ETH";
  if (amount < 0.0001) return "<0.0001 ETH";
  return `${amount.toLocaleString(undefined, { maximumFractionDigits: 4 })} ETH`;
}

export function WalletStatus({ onContinue }: { onContinue: () => void }) {
  const { address, chain, chainId } = useAccount();
  const { disconnect } = useDisconnect();
  const router = useRouter();
  const pathname = usePathname();
  const [copied, setCopied] = useState(false);
  const onTestnet = chainId === ROBINHOOD_TESTNET_CHAIN_ID;

  const balance = useBalance({
    address,
    chainId: ROBINHOOD_TESTNET_CHAIN_ID,
    query: {
      enabled: Boolean(address && onTestnet),
      refetchInterval: 15_000,
    },
  });

  useEffect(() => {
    if (!copied) return;
    const timeout = window.setTimeout(() => setCopied(false), 1_500);
    return () => window.clearTimeout(timeout);
  }, [copied]);

  const formattedBalance = useMemo(() => {
    if (!balance.data) return null;
    return displayBalance(formatUnits(balance.data.value, balance.data.decimals));
  }, [balance.data]);

  if (!address) return null;

  const copyAddress = async () => {
    await navigator.clipboard.writeText(address);
    setCopied(true);
  };

  const continueToApp = () => {
    onContinue();
    if (pathname !== "/app") router.push("/app");
  };

  if (!onTestnet) {
    return (
      <div>
        <div className="mb-7 inline-flex items-center gap-2 rounded-full bg-[#FFF1EE] px-3 py-1.5 text-[11px] font-bold uppercase tracking-[0.12em] text-[#A2392D]">
          <span className="h-1.5 w-1.5 rounded-full bg-[#D54B3D]" /> Wrong network
        </div>
        <h2 className="text-[2rem] font-semibold leading-[1.02] tracking-[-0.045em] text-ink">Switch to the lab.</h2>
        <p className="mt-3 max-w-sm text-[15px] leading-6 text-muted">
          Your wallet is connected to {chain?.name ?? `chain ${chainId}`}. Phase 2 accepts Robinhood Chain Testnet only.
        </p>

        <div className="my-7 rounded-[20px] border border-line bg-warm p-4">
          <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-muted">Connected wallet</p>
          <div className="mt-2 flex items-center justify-between gap-3">
            <span className="font-mono text-sm font-semibold">{shortenAddress(address)}</span>
            <button type="button" onClick={copyAddress} className="rounded-full p-2 transition-colors hover:bg-mist" aria-label="Copy wallet address">
              {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
            </button>
          </div>
        </div>

        <NetworkSwitcher />
        <button type="button" onClick={() => disconnect()} className="mt-4 flex w-full items-center justify-center gap-2 py-2 text-sm font-semibold text-muted hover:text-ink">
          <LogOut className="h-4 w-4" /> Disconnect
        </button>
      </div>
    );
  }

  return (
    <div>
      <div className="mb-7 inline-flex items-center gap-2 rounded-full bg-[#F0F9D8] px-3 py-1.5 text-[11px] font-bold uppercase tracking-[0.12em] text-ink">
        <span className="h-1.5 w-1.5 rounded-full bg-[#82A900]" /> Testnet connected
      </div>
      <h2 className="text-[2rem] font-semibold leading-[1.02] tracking-[-0.045em] text-ink">Wallet ready.</h2>
      <p className="mt-3 text-[15px] leading-6 text-muted">
        Connected to Robinhood Chain Testnet. STF and test rewards have no monetary value.
      </p>

      <div className="my-7 overflow-hidden rounded-[22px] border border-line">
        <div className="border-b border-line bg-warm p-5">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-muted">Account</p>
              <p className="mt-2 font-mono text-base font-semibold">{shortenAddress(address)}</p>
            </div>
            <div className="flex gap-1">
              <button type="button" onClick={copyAddress} className="rounded-full border border-line bg-white p-2.5 hover:bg-mist" aria-label="Copy wallet address">
                {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
              </button>
              <a href={`${robinhoodTestnetDetails.explorerUrl}/address/${address}`} target="_blank" rel="noreferrer" className="rounded-full border border-line bg-white p-2.5 hover:bg-mist" aria-label="View address in testnet explorer">
                <ExternalLink className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>
        <div className="grid grid-cols-2 bg-white">
          <div className="border-r border-line p-5">
            <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-muted">Network</p>
            <p className="mt-2 text-sm font-semibold">Robinhood Testnet</p>
          </div>
          <div className="p-5">
            <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-muted">Test ETH</p>
            <p className="mt-2 text-sm font-semibold" aria-live="polite">
              {balance.isPending ? "Reading…" : balance.isError ? "Unavailable" : (formattedBalance ?? "Unavailable")}
            </p>
          </div>
        </div>
      </div>

      <button type="button" onClick={continueToApp} className="button-primary w-full justify-between">
        <span>{pathname === "/app" ? "Continue" : "Open staking prototype"}</span>
        <span aria-hidden>→</span>
      </button>
      <button type="button" onClick={() => disconnect()} className="mt-4 flex w-full items-center justify-center gap-2 py-2 text-sm font-semibold text-muted hover:text-ink">
        <LogOut className="h-4 w-4" /> Disconnect wallet
      </button>
    </div>
  );
}
