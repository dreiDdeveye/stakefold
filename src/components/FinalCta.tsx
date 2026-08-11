import { ArrowUpRight } from "lucide-react";
import { ConnectWalletButton } from "@/components/wallet/ConnectWalletButton";
import { Reveal } from "@/components/Reveal";

export function FinalCta() {
  return (
    <section className="py-20 sm:py-28">
      <div className="site-container">
        <Reveal>
          <div className="relative overflow-hidden rounded-panel bg-signal px-6 py-16 sm:px-10 sm:py-20 lg:px-16 lg:py-24">
            <div className="absolute -right-24 -top-32 h-96 w-96 rounded-full border border-black/15" />
            <div className="absolute -right-8 -top-16 h-72 w-72 rounded-full border border-black/15" />
            <p className="eyebrow mb-8">Phase 2 testnet prototype</p>
            <h2 className="relative max-w-[1000px] text-[clamp(3.2rem,8vw,8.2rem)] font-semibold leading-[0.85] tracking-[-0.075em]">
              Ready to
              <br />
              connect?
            </h2>
            <div className="relative mt-10 flex flex-col gap-4 sm:flex-row sm:items-center">
              <ConnectWalletButton className="button-primary w-full justify-between sm:w-auto">
                <span>Launch App</span>
                <ArrowUpRight className="h-4 w-4" />
              </ConnectWalletButton>
              <p className="max-w-sm text-xs leading-5 text-black/60">
                Connect without signing, switch to testnet, then approve and stake STF test tokens through real testnet contracts.
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
