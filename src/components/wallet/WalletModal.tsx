"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Loader2, ShieldCheck, WalletCards, X } from "lucide-react";
import { useEffect, useState } from "react";
import { useAccount, useConnect } from "wagmi";
import { BrandMark } from "@/components/BrandMark";
import { WalletStatus } from "@/components/wallet/WalletStatus";

export function WalletModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { isConnected } = useAccount();
  const { connectors, connect, isPending, error, reset } = useConnect();
  const [hasInjectedProvider, setHasInjectedProvider] = useState(false);
  const [connectingUid, setConnectingUid] = useState<string | null>(null);

  useEffect(() => {
    setHasInjectedProvider(typeof window !== "undefined" && "ethereum" in window);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = overflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open, onClose]);

  useEffect(() => {
    if (open) {
      reset();
      setConnectingUid(null);
    }
  }, [open, reset]);

  return (
    <AnimatePresence>
      {open ? (
        <motion.div
          className="fixed inset-0 z-[100] flex items-end justify-center bg-black/45 p-0 backdrop-blur-[3px] sm:items-center sm:p-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) onClose();
          }}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={isConnected ? "Connected wallet" : "Connect wallet"}
            className="relative grid max-h-[92dvh] w-full max-w-[880px] overflow-y-auto rounded-t-[30px] bg-white shadow-modal sm:max-h-[760px] sm:rounded-[30px] md:grid-cols-[0.9fr_1.1fr]"
            initial={{ opacity: 0, y: 24, scale: 0.985 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 18, scale: 0.99 }}
            transition={{ type: "spring", stiffness: 340, damping: 30 }}
          >
            <button
              type="button"
              onClick={onClose}
              className="absolute right-4 top-4 z-10 rounded-full border border-line bg-white p-2.5 transition-transform hover:rotate-3 hover:bg-warm sm:right-5 sm:top-5"
              aria-label="Close wallet dialog"
              autoFocus
            >
              <X className="h-4 w-4" />
            </button>

            <div className="relative hidden min-h-[550px] overflow-hidden bg-black p-8 text-white md:flex md:flex-col md:justify-between">
              <div className="absolute -left-20 top-28 h-64 w-64 rounded-full border border-white/15" />
              <div className="absolute left-20 top-48 h-52 w-52 rounded-full border border-white/20" />
              <div className="absolute -right-8 top-40 h-28 w-28 rounded-full bg-signal" />
              <div className="absolute left-[46%] top-[43%] h-4 w-44 -rotate-[22deg] rounded-full bg-white" />
              <div className="absolute bottom-24 right-9 h-36 w-24 rotate-12 rounded-[28px] border border-white/30 bg-white/10 backdrop-blur-sm" />

              <div className="relative flex items-center gap-2.5">
                <BrandMark className="h-7 w-7" />
                <span className="text-sm font-semibold tracking-[-0.02em]">STAKEFOLD</span>
              </div>
              <div className="relative">
                <p className="mb-3 text-[10px] font-bold uppercase tracking-[0.15em] text-white/50">Access layer 01</p>
                <p className="max-w-[260px] text-[2.35rem] font-semibold leading-[0.98] tracking-[-0.055em]">
                  Your wallet stays yours.
                </p>
                <div className="mt-6 flex items-center gap-2 text-xs text-white/55">
                  <ShieldCheck className="h-4 w-4 text-signal" /> Non-custodial connection
                </div>
              </div>
            </div>

            <div className="min-h-[470px] p-6 pt-16 sm:p-10 sm:pt-16 md:flex md:min-h-[550px] md:items-center md:p-12">
              <div className="w-full">
                {isConnected ? (
                  <WalletStatus onContinue={onClose} />
                ) : (
                  <>
                    <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-line px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.14em] text-muted">
                      <span className="h-1.5 w-1.5 rounded-full bg-signal ring-1 ring-black/20" />
                      Secure connection
                    </div>
                    <h2 className="text-[2.25rem] font-semibold leading-[1.02] tracking-[-0.05em] text-ink">
                      Connect wallet.
                    </h2>
                    <p className="mt-3 max-w-sm text-[15px] leading-6 text-muted">
                      Choose an injected EVM wallet to continue. Connecting does not trigger a transaction or signature.
                    </p>

                    <div className="mt-8 space-y-2.5">
                      {connectors.map((connector) => {
                        const waiting = isPending && connectingUid === connector.uid;
                        const label = connector.name === "Injected" ? "Browser wallet" : connector.name;
                        return (
                          <button
                            key={connector.uid}
                            type="button"
                            disabled={isPending}
                            onClick={() => {
                              setConnectingUid(connector.uid);
                              connect({ connector });
                            }}
                            className="group flex w-full items-center justify-between rounded-[17px] border border-line bg-white p-4 text-left transition-all hover:-translate-y-0.5 hover:border-black hover:bg-warm disabled:cursor-wait disabled:opacity-65"
                          >
                            <span className="flex items-center gap-3.5">
                              <span className="grid h-10 w-10 place-items-center rounded-full bg-mist">
                                <WalletCards className="h-[18px] w-[18px]" />
                              </span>
                              <span>
                                <span className="block text-sm font-semibold">{label}</span>
                                <span className="mt-0.5 block text-xs text-muted">
                                  {connector.name === "Injected" ? "MetaMask, Rabby or compatible wallet" : "Detected in this browser"}
                                </span>
                              </span>
                            </span>
                            {waiting ? (
                              <Loader2 className="h-4 w-4 animate-spin" />
                            ) : (
                              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                            )}
                          </button>
                        );
                      })}
                    </div>

                    {error ? (
                      <p className="mt-4 rounded-[14px] bg-[#FFF1EE] px-4 py-3 text-sm leading-5 text-[#8A2E23]" role="alert">
                        {error.message.toLowerCase().includes("rejected")
                          ? "The connection request was declined."
                          : "No compatible wallet responded. Check your wallet extension and try again."}
                      </p>
                    ) : null}

                    {!hasInjectedProvider ? (
                      <p className="mt-5 text-xs leading-5 text-muted">
                        No injected wallet was detected. Install a compatible EVM wallet such as MetaMask, then refresh this page.
                      </p>
                    ) : null}

                    <p className="mt-7 text-[11px] leading-5 text-[#858585]">
                      Testnet only. STF and test rewards have no monetary value. Stakefold is independent and is not affiliated with or endorsed by Robinhood.
                    </p>
                  </>
                )}
              </div>
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
