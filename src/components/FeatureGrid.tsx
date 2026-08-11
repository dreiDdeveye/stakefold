import { Blocks, Network, ShieldCheck } from "lucide-react";
import { FeatureCard } from "@/components/FeatureCard";
import { Reveal } from "@/components/Reveal";

export function FeatureGrid() {
  return (
    <section className="site-container pb-24 pt-4 sm:pb-32 lg:pb-40">
      <div className="grid gap-4 lg:grid-cols-3">
        <Reveal>
          <FeatureCard
            index="01 / Network"
            title="Built for Robinhood Chain"
            description="Designed around the EVM-compatible Robinhood Chain ecosystem."
            icon={Network}
            decoration="orbit"
            theme="light"
          />
        </Reveal>
        <Reveal delay={0.08}>
          <FeatureCard
            index="02 / Ownership"
            title="Non-custodial"
            description="Your assets remain in your wallet until you choose to interact with the protocol."
            icon={ShieldCheck}
            decoration="vault"
            theme="dark"
          />
        </Reveal>
        <Reveal delay={0.16}>
          <FeatureCard
            index="03 / Settlement"
            title="Onchain by design"
            description="Testnet staking interactions execute transparently through the StakefoldVault smart contract."
            icon={Blocks}
            decoration="nodes"
            theme="white"
          />
        </Reveal>
      </div>
    </section>
  );
}
