import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/Reveal";

const steps = [
  {
    number: "01",
    label: "Connect",
    description: "Connect your EVM wallet to Robinhood Chain Testnet.",
  },
  {
    number: "02",
    label: "Stake",
    description: "Approve STF and choose how much you want to stake.",
  },
  {
    number: "03",
    label: "Earn",
    description: "Rewards accrue according to the testnet reward configuration.",
  },
  {
    number: "04",
    label: "Claim or Unstake",
    description: "Claim rewards or withdraw your staked STF when available.",
  },
];

export function HowItWorks() {
  return (
    <section id="how-it-works" className="relative scroll-mt-24 overflow-hidden border-y border-line bg-[#F3F1EE] py-24 sm:py-32 lg:py-40">
      <img src="/how-it-works-background.png" alt="" aria-hidden="true" loading="lazy" decoding="async" className="absolute inset-0 h-full w-full object-cover object-center" />
      <div className="absolute inset-0 bg-white/35" aria-hidden="true" />

      <div className="site-container relative z-10">
        <Reveal className="flex items-end justify-between gap-6 border-b border-black pb-8">
          <div><p className="eyebrow mb-7">Direct by design</p><h2 className="section-title">How it works</h2></div>
          <ArrowRight className="mb-2 hidden h-8 w-8 sm:block" />
        </Reveal>

        <div className="divide-y divide-black/15">
          {steps.map((step, index) => (
            <Reveal key={step.number} delay={index * 0.05}>
              <article className="group grid gap-5 py-8 sm:grid-cols-[90px_0.8fr_1.2fr] sm:items-center sm:gap-8 sm:py-10">
                <p className="font-mono text-xs font-semibold text-muted">{step.number}</p>
                <h3 className="text-[2.35rem] font-semibold leading-[0.95] tracking-[-0.05em] transition-transform duration-300 group-hover:translate-x-1 sm:text-[3rem]">{step.label}</h3>
                <p className="max-w-lg text-sm leading-6 text-muted">{step.description}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
