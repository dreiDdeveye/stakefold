"use client";

import { useEffect, useState } from "react";
import { useAccount } from "wagmi";
import { ROBINHOOD_TESTNET_CHAIN_ID } from "@/config/robinhood-testnet";

export function NetworkStatus({ compact = false }: { compact?: boolean }) {
  const { isConnected, chainId } = useAccount();
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  // The server and first client render intentionally share the disconnected
  // snapshot. Persisted wallet state is shown immediately after hydration.
  const walletConnected = mounted && isConnected;
  const isCorrectNetwork = walletConnected && chainId === ROBINHOOD_TESTNET_CHAIN_ID;
  const label = isCorrectNetwork
    ? "Connected to Robinhood Chain Testnet"
    : walletConnected
      ? "Testnet switch required"
      : "Robinhood Chain Testnet available";

  return (
    <div className={`inline-flex items-center gap-2.5 ${compact ? "text-[10px]" : "text-[11px]"} font-bold uppercase tracking-[0.13em]`}>
      <span className="relative flex h-2 w-2">
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-signal opacity-45" />
        <span className={`relative inline-flex h-2 w-2 rounded-full ${walletConnected && !isCorrectNetwork ? "bg-[#EF7B67]" : "bg-signal"}`} />
      </span>
      <span>{label}</span>
    </div>
  );
}
