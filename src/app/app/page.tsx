import type { Metadata } from "next";
import { StakingApp } from "@/components/staking/StakingApp";

export const metadata: Metadata = {
  title: "Stakefold Testnet Staking Prototype",
  description:
    "Stake, claim test rewards, and unstake STF on Robinhood Chain Testnet. Testnet tokens have no monetary value.",
};

export default function AppPage() {
  return <StakingApp />;
}
