import { ArrowDownRight } from "lucide-react";
import { Reveal } from "@/components/Reveal";

export function WhatIsSection() {
  return (
    <section id="about" className="scroll-mt-24 border-y border-line bg-warm py-24 sm:py-32 lg:py-40">
      <div className="site-container">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
          <Reveal className="lg:col-span-7">
            <p className="eyebrow mb-8">About the protocol</p>
            <h2 className="section-title max-w-[850px]">
              What is
              <br />
              Stakefold?
            </h2>
          </Reveal>
          <Reveal className="lg:col-span-5 lg:pt-16" delay={0.08}>
            <ArrowDownRight className="mb-8 h-7 w-7" />
            <p className="max-w-xl text-[1.35rem] leading-[1.45] tracking-[-0.025em] text-ink sm:text-[1.65rem]">
              Stakefold is a non-custodial staking interface designed to make interacting with assets on Robinhood Chain simple, transparent, and accessible.
            </p>
            <p className="mt-6 max-w-lg text-sm leading-6 text-muted">
              Phase 2 adds a real Robinhood Chain Testnet prototype using STF test tokens. No real assets or mainnet contracts are supported.
            </p>
          </Reveal>
        </div>

        <div className="mt-16 grid gap-4 lg:mt-24 lg:grid-cols-12">
          <Reveal className="lg:col-span-8">
            <div className="relative min-h-[460px] overflow-hidden rounded-card bg-white sm:min-h-[580px]">
              <div className="absolute inset-x-[10%] top-[15%] h-[70%] rounded-[50%] border border-black/10" />
              <div className="absolute inset-x-[19%] top-[24%] h-[52%] rounded-[50%] border border-black/20" />
              <div className="absolute left-[12%] top-[18%] h-4 w-4 rounded-full bg-signal ring-4 ring-white" />
              <div className="absolute left-[23%] top-1/2 h-[2px] w-[55%] -rotate-[10deg] bg-black/30" />

              <div className="absolute left-1/2 top-1/2 h-48 w-[54%] -translate-x-1/2 -translate-y-1/2 rounded-[42px] bg-black shadow-[0_30px_80px_rgba(0,0,0,0.14)] sm:h-64">
                <div className="absolute inset-x-5 top-5 h-px bg-white/20" />
                <div className="absolute left-[15%] top-[28%] h-[45%] w-[24%] rounded-full border border-white/25 bg-[#191919]" />
                <div className="absolute left-[24%] top-[41%] h-[20%] w-[10%] rounded-full bg-white" />
                <div className="absolute right-[12%] top-[23%] h-[54%] w-[32%] rounded-[28px] border border-white/25 bg-white/10" />
                <div className="absolute right-[25%] top-[47%] h-3 w-3 rounded-full bg-signal shadow-[0_0_22px_rgba(200,255,39,0.7)]" />
              </div>

              <div className="absolute bottom-6 left-6 text-[10px] font-bold uppercase tracking-[0.14em] text-muted sm:bottom-8 sm:left-8">
                Wallet → Protocol → Chain
              </div>
              <div className="absolute bottom-6 right-6 rounded-full border border-line bg-warm px-3 py-2 text-[9px] font-bold uppercase tracking-[0.13em] sm:bottom-8 sm:right-8">
                Direct interaction
              </div>
            </div>
          </Reveal>

          <Reveal className="lg:col-span-4" delay={0.08}>
            <div className="flex min-h-[380px] h-full flex-col justify-between rounded-card bg-signal p-7 sm:min-h-[460px] sm:p-9">
              <div className="flex items-start justify-between">
                <p className="text-[10px] font-bold uppercase tracking-[0.14em]">Design principle</p>
                <span className="text-xl">↘</span>
              </div>
              <div>
                <p className="text-[3rem] font-semibold leading-[0.9] tracking-[-0.065em] sm:text-[4rem]">
                  Fewer
                  <br />
                  layers.
                </p>
                <p className="mt-6 max-w-xs text-sm leading-6 text-black/65">
                  A focused interface between your wallet and transparent onchain contracts—with no custodial detour.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
