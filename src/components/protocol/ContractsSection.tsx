"use client";

import { useEffect, useState } from "react";
import { Check, Copy, ExternalLink } from "lucide-react";
import type { Address } from "viem";
import { shortenAddress } from "@/lib/formatters/token";
import { robinhoodTestnetDetails } from "@/config/robinhood-testnet";

function ContractRow({ label, address }: { label: string; address: Address }) {
  const [copied, setCopied] = useState(false);
  useEffect(() => {
    if (!copied) return;
    const timer = window.setTimeout(() => setCopied(false), 1500);
    return () => window.clearTimeout(timer);
  }, [copied]);

  return (
    <div className="grid gap-3 border-t border-line py-5 sm:grid-cols-[1fr_auto] sm:items-center">
      <div><p className="text-[9px] font-bold uppercase tracking-[0.14em] text-muted">{label}</p><p className="mt-2 font-mono text-sm font-semibold">{shortenAddress(address)}</p></div>
      <div className="flex gap-2">
        <button type="button" onClick={async () => { await navigator.clipboard.writeText(address); setCopied(true); }} className="flex items-center gap-2 rounded-full border border-line px-4 py-2 text-xs font-semibold hover:bg-mist">
          {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />} {copied ? "Copied" : "Copy"}
        </button>
        <a href={`${robinhoodTestnetDetails.explorerUrl}/address/${address}`} target="_blank" rel="noreferrer" className="flex items-center gap-2 rounded-full border border-line px-4 py-2 text-xs font-semibold hover:bg-mist">Explorer <ExternalLink className="h-3.5 w-3.5" /></a>
      </div>
    </div>
  );
}

export function ContractsSection({ token, vault }: { token: Address; vault: Address }) {
  return (
    <section className="grid gap-10 rounded-card border border-line bg-white p-6 sm:p-8 lg:grid-cols-[0.7fr_1.3fr] lg:p-10">
      <div><p className="eyebrow">Protocol references</p><h2 className="mt-4 text-[2.8rem] font-semibold leading-[0.92] tracking-[-0.06em]">Contracts</h2><p className="mt-5 max-w-sm text-sm leading-6 text-muted">Verify every interaction against the deployed Robinhood Chain Testnet contracts.</p></div>
      <div>
        <ContractRow label="STF Token" address={token} />
        <ContractRow label="Staking Contract" address={vault} />
        <ContractRow label="Reward Vault (same deployed vault)" address={vault} />
        <dl className="grid grid-cols-2 gap-4 border-t border-line pt-5"><div><dt className="text-[9px] font-bold uppercase tracking-[0.14em] text-muted">Network</dt><dd className="mt-2 text-sm font-semibold">Robinhood Chain Testnet</dd></div><div><dt className="text-[9px] font-bold uppercase tracking-[0.14em] text-muted">Chain ID</dt><dd className="mt-2 font-mono text-sm font-semibold">46630</dd></div></dl>
      </div>
    </section>
  );
}
