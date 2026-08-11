import { ArrowUpRight, Check, CircleDashed } from "lucide-react";
import { NetworkStatus } from "@/components/NetworkStatus";
import { Reveal } from "@/components/Reveal";
import { robinhoodTestnetDetails } from "@/config/robinhood-testnet";

export function TechnicalSection() {
  return (
    <section id="technical" className="relative scroll-mt-24 overflow-hidden border-y border-line bg-[#F3F1EE] py-24 text-black sm:py-32 lg:py-40">
      <img
        src="/docs-background.png"
        alt=""
        aria-hidden="true"
        loading="lazy"
        decoding="async"
        className="absolute inset-0 h-full w-full object-cover object-center"
      />
      <div className="absolute inset-0 bg-white/40" aria-hidden="true" />

      <div className="site-container relative z-10">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-end">
          <Reveal className="lg:col-span-7">
            <p className="mb-8 text-[10px] font-bold uppercase tracking-[0.16em] text-muted">Network layer</p>
            <h2 className="section-title max-w-[800px] text-black">
              Precise where
              <br />
              it matters.
            </h2>
          </Reveal>
          <Reveal className="lg:col-span-5" delay={0.08}>
            <div className="max-w-xl rounded-[22px] border border-black/10 bg-white/80 p-6 backdrop-blur-sm sm:p-7">
              <p className="text-[1.1rem] leading-7 text-[#4F4F4F]">
                The network configuration lives separately from the interface and uses Robinhood Chain&apos;s documented testnet parameters.
              </p>
            </div>
          </Reveal>
        </div>

        <div className="mt-16 grid gap-4 lg:mt-24 lg:grid-cols-[1.35fr_0.65fr]">
          <Reveal>
            <article className="overflow-hidden rounded-card border border-white/18 bg-[#111111] text-white">
              <div className="flex items-center justify-between border-b border-white/15 p-6 sm:p-8">
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-[0.15em] text-white/40">Network</p>
                  <h3 className="mt-2 text-[1.7rem] font-semibold tracking-[-0.04em]">Robinhood Chain Testnet</h3>
                </div>
                <div className="rounded-full bg-white px-3 py-2 text-black">
                  <NetworkStatus compact />
                </div>
              </div>
              <dl className="grid sm:grid-cols-3">
                <div className="border-b border-white/15 p-6 sm:border-b-0 sm:border-r sm:p-8">
                  <dt className="text-[9px] font-bold uppercase tracking-[0.15em] text-white/38">Chain ID</dt>
                  <dd className="mt-3 font-mono text-lg font-semibold">{robinhoodTestnetDetails.chainId}</dd>
                </div>
                <div className="border-b border-white/15 p-6 sm:border-b-0 sm:border-r sm:p-8">
                  <dt className="text-[9px] font-bold uppercase tracking-[0.15em] text-white/38">Native currency</dt>
                  <dd className="mt-3 font-mono text-lg font-semibold">{robinhoodTestnetDetails.currencySymbol}</dd>
                </div>
                <div className="p-6 sm:p-8">
                  <dt className="text-[9px] font-bold uppercase tracking-[0.15em] text-white/38">Compatibility</dt>
                  <dd className="mt-3 font-mono text-lg font-semibold">EVM</dd>
                </div>
              </dl>
              <div className="flex flex-col gap-3 border-t border-white/15 p-6 text-xs sm:flex-row sm:items-center sm:justify-between sm:p-8">
                <div className="flex items-center gap-2 text-white/45">
                  <Check className="h-4 w-4 text-signal" /> Configuration verified against official documentation
                </div>
                <a
                  href="https://docs.robinhood.com/chain/connecting/"
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-1.5 font-semibold text-white transition-colors hover:text-signal"
                >
                  View network docs <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </article>
          </Reveal>

          <Reveal delay={0.08}>
            <article className="flex h-full min-h-[330px] flex-col justify-between rounded-card bg-white p-7 text-black sm:p-9">
              <div className="flex items-start justify-between">
                <p className="text-[10px] font-bold uppercase tracking-[0.15em] text-muted">Protocol state</p>
                <CircleDashed className="h-5 w-5" />
              </div>
              <div>
                <div className="mb-5 h-3 w-3 rounded-full bg-signal ring-4 ring-black/5" />
                <h3 className="text-[2.25rem] font-semibold leading-[0.95] tracking-[-0.055em]">
                  Interface
                  <br />
                  ready.
                </h3>
                <p className="mt-5 text-sm leading-6 text-muted">
                  Wallet connection and the Phase 2 staking interface are active on testnet. All displayed tokens and rewards are test-only.
                </p>
              </div>
            </article>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
