"use client";

import { useEffect, useRef, useState } from "react";
import { Check, ChevronDown, Copy, ExternalLink, LogOut } from "lucide-react";
import { useAccount, useDisconnect } from "wagmi";
import { useWalletModal } from "@/components/wallet/WalletModalProvider";
import { shortenAddress } from "@/lib/formatters/token";
import { robinhoodTestnetDetails } from "@/config/robinhood-testnet";

export function WalletMenu({
  disconnectedLabel = "Launch App ↗",
  fullWidth = false,
}: {
  disconnectedLabel?: string;
  fullWidth?: boolean;
}) {
  const { open: openWallet } = useWalletModal();
  const { address, isConnected } = useAccount();
  const { disconnect } = useDisconnect();
  const [mounted, setMounted] = useState(false);
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => setMounted(true), []);
  useEffect(() => {
    const onPointerDown = (event: PointerEvent) => {
      if (root.current && !root.current.contains(event.target as Node)) setOpen(false);
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, []);
  useEffect(() => {
    if (!copied) return;
    const timer = window.setTimeout(() => setCopied(false), 1500);
    return () => window.clearTimeout(timer);
  }, [copied]);

  if (!mounted || !isConnected || !address) {
    return (
      <button type="button" onClick={openWallet} className={`button-primary !min-h-[44px] !px-5 !py-2.5 ${fullWidth ? "w-full" : ""}`}>
        {disconnectedLabel}
      </button>
    );
  }

  return (
    <div ref={root} className={`relative ${fullWidth ? "w-full" : ""}`}>
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        className={`flex min-h-[44px] items-center justify-center gap-2 rounded-full bg-black px-5 py-2.5 font-mono text-xs font-semibold text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 ${fullWidth ? "w-full" : ""}`}
        aria-expanded={open}
        aria-haspopup="menu"
        aria-controls="wallet-menu"
      >
        <span className="h-2 w-2 rounded-full bg-signal" />
        {shortenAddress(address)}
        <ChevronDown className={`h-3.5 w-3.5 transition-transform ${open ? "rotate-180" : ""}`} />
      </button>

      {open ? (
        <div id="wallet-menu" role="menu" className="absolute right-0 z-[70] mt-2 w-[290px] rounded-[20px] border border-line bg-white p-3 shadow-modal">
          <div className="rounded-[14px] bg-warm p-4">
            <p className="text-[9px] font-bold uppercase tracking-[0.14em] text-muted">Connected wallet</p>
            <p className="mt-2 break-all font-mono text-xs leading-5">{address}</p>
          </div>
          <div className="mt-2 grid gap-1">
            <button role="menuitem" type="button" onClick={async () => { await navigator.clipboard.writeText(address); setCopied(true); }} className="flex items-center justify-between rounded-[12px] px-3 py-3 text-left text-sm font-semibold hover:bg-mist">
              {copied ? "Address copied" : "Copy address"}{copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
            </button>
            <a role="menuitem" href={`${robinhoodTestnetDetails.explorerUrl}/address/${address}`} target="_blank" rel="noreferrer" className="flex items-center justify-between rounded-[12px] px-3 py-3 text-sm font-semibold hover:bg-mist">View on Explorer <ExternalLink className="h-4 w-4" /></a>
            <button role="menuitem" type="button" onClick={() => { disconnect(); setOpen(false); }} className="flex items-center justify-between rounded-[12px] px-3 py-3 text-left text-sm font-semibold text-[#A2392D] hover:bg-[#FFF1EE]">Disconnect <LogOut className="h-4 w-4" /></button>
          </div>
        </div>
      ) : null}
    </div>
  );
}
