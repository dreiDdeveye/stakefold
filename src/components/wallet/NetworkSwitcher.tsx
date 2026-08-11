"use client";

import { ArrowRight, Loader2 } from "lucide-react";
import { useSwitchChain } from "wagmi";
import { ROBINHOOD_TESTNET_CHAIN_ID } from "@/config/robinhood-testnet";

export function NetworkSwitcher() {
  const { switchChain, isPending, error, reset } = useSwitchChain();

  const handleSwitch = () => {
    reset();
    switchChain({ chainId: ROBINHOOD_TESTNET_CHAIN_ID });
  };

  return (
    <div>
      <button
        type="button"
        onClick={handleSwitch}
        disabled={isPending}
        className="button-primary w-full justify-between disabled:cursor-wait disabled:opacity-70"
      >
        <span>{isPending ? "Requesting testnet…" : "Switch to Robinhood Chain Testnet"}</span>
        {isPending ? <Loader2 className="h-4 w-4 animate-spin" /> : <ArrowRight className="h-4 w-4" />}
      </button>
      {error ? (
        <p className="mt-3 text-sm leading-5 text-[#A2392D]" role="alert">
          {error.message.toLowerCase().includes("rejected")
            ? "The network request was declined. Try again when you’re ready."
            : "We couldn’t switch networks. Add Robinhood Chain Testnet in your wallet and try again."}
        </p>
      ) : null}
    </div>
  );
}
