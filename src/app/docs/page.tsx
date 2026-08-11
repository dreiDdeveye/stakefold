import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ExternalLink } from "lucide-react";
import { BrandMark } from "@/components/BrandMark";
import { TestnetBadge } from "@/components/TestnetBadge";
import { ContractsSection } from "@/components/protocol/ContractsSection";
import { Footer } from "@/components/Footer";
import { stakefoldContracts } from "@/config/contracts";
import { robinhoodTestnetDetails } from "@/config/robinhood-testnet";

export const metadata: Metadata = {
  title: "Docs — Stakefold",
  description: "Concise documentation for the Stakefold Robinhood Chain Testnet staking prototype.",
};

const sections = [
  ["overview", "Overview"],
  ["how-it-works", "How It Works"],
  ["staking", "Staking"],
  ["rewards", "Rewards"],
  ["unstaking", "Unstaking"],
  ["contracts", "Contracts"],
  ["testnet", "Testnet"],
  ["security", "Security"],
] as const;

export default function DocsPage() {
  return (
    <main id="main-content" className="min-h-screen bg-warm text-black">
      <div id="top" />
      <header className="sticky top-0 z-50 border-b border-line bg-white/95 backdrop-blur-md">
        <div className="site-container flex min-h-[78px] items-center justify-between gap-4 py-3">
          <div className="flex items-center gap-3">
            <Link href="/" className="flex items-center gap-2.5" aria-label="Stakefold protocol home"><BrandMark className="h-7 w-7" /><span className="text-[13px] font-bold">STAKEFOLD</span></Link>
            <TestnetBadge />
          </div>
          <div className="flex items-center gap-3"><Link href="/" className="hidden items-center gap-2 text-xs font-semibold text-muted hover:text-black sm:flex"><ArrowLeft className="h-3.5 w-3.5" /> Protocol</Link><Link href="/app" className="button-primary !min-h-[44px] !px-5 !py-2.5">Launch App <ArrowRight className="h-4 w-4" /></Link></div>
        </div>
      </header>

      <div className="site-container py-16 sm:py-24">
        <div className="border-b border-black pb-12 sm:pb-16">
          <p className="eyebrow mb-6">Stakefold documentation</p>
          <h1 className="text-[clamp(4rem,9vw,9rem)] font-semibold leading-[0.84] tracking-[-0.075em]">Simple by<br />design.</h1>
          <p className="mt-8 max-w-2xl text-[1.15rem] leading-8 text-muted">Technical and product documentation for the independent Stakefold prototype running on Robinhood Chain Testnet.</p>
        </div>

        <div className="mt-12 grid gap-14 lg:grid-cols-[220px_1fr] lg:gap-20">
          <aside>
            <nav className="sticky top-28 border-l border-line pl-5" aria-label="Documentation sections">
              {sections.map(([id, label]) => <a key={id} href={`#${id}`} className="block py-2 text-sm font-semibold text-muted hover:text-black">{label}</a>)}
            </nav>
          </aside>

          <article className="min-w-0 max-w-4xl">
            <DocsSection id="overview" number="01" title="Overview">
              <p>Stakefold is a non-custodial interface for staking STF test tokens through the deployed StakefoldVault contract. Wallet balances, positions, rewards, and activity are read from Robinhood Chain Testnet.</p>
              <Callout>Testnet only — STF, testnet ETH, and test rewards have no monetary value.</Callout>
            </DocsSection>

            <DocsSection id="how-it-works" number="02" title="How It Works">
              <ol className="divide-y divide-line border-y border-line">
                {[
                  ["Connect", "Connect an EVM wallet and switch to Robinhood Chain Testnet."],
                  ["Approve", "Authorize the deployed vault to transfer the selected STF amount."],
                  ["Stake", "Submit STF to the vault. The position is recorded onchain."],
                  ["Claim or unstake", "Claim accrued test rewards or withdraw some or all staked STF."],
                ].map(([title, description], index) => <li key={title} className="grid gap-2 py-5 sm:grid-cols-[45px_150px_1fr]"><span className="font-mono text-xs text-muted">0{index + 1}</span><strong>{title}</strong><span className="text-muted">{description}</span></li>)}
              </ol>
            </DocsSection>

            <DocsSection id="staking" number="03" title="Staking">
              <p>Choose an amount no greater than the wallet’s live STF balance. If allowance is insufficient, approval is a separate transaction. Stakefold waits for confirmation before refetching the wallet balance and vault position.</p>
              <p>Zero-value stakes and stakes above the available balance are blocked in the interface and rejected by the contract where applicable.</p>
            </DocsSection>

            <DocsSection id="rewards" number="04" title="Rewards">
              <p>Rewards are calculated by the deployed contract from the staked amount and blockchain timestamps. The interface reads <code>earned(address)</code>; it does not increment rewards locally.</p>
              <Callout>The current 10% annualized rate is testnet configuration. Reward parameters are configured for testing and may change. It is not a promised return or mainnet rate.</Callout>
            </DocsSection>

            <DocsSection id="unstaking" number="05" title="Unstaking">
              <p>Users may unstake a partial amount or their full recorded position. A successful transaction returns STF directly to the connected wallet. Rewards accrued before unstaking remain claimable.</p>
            </DocsSection>

            <DocsSection id="contracts" number="06" title="Contracts">
              <p>Use the official testnet explorer links below to inspect bytecode, events, and transactions. The StakefoldVault contract performs both staking accounting and funded reward distribution.</p>
              <div className="mt-8"><ContractsSection token={stakefoldContracts.token} vault={stakefoldContracts.vault} /></div>
            </DocsSection>

            <DocsSection id="testnet" number="07" title="Testnet">
              <dl className="grid gap-4 sm:grid-cols-2">
                <Fact label="Network" value="Robinhood Chain Testnet" />
                <Fact label="Chain ID" value={robinhoodTestnetDetails.chainId.toString()} mono />
                <Fact label="Currency" value="Testnet ETH" />
                <Fact label="Environment" value="No monetary value" />
              </dl>
              <div className="mt-5 flex flex-wrap gap-3"><a href={robinhoodTestnetDetails.explorerUrl} target="_blank" rel="noreferrer" className="button-secondary">Explorer <ExternalLink className="h-4 w-4" /></a><a href={robinhoodTestnetDetails.faucetUrl} target="_blank" rel="noreferrer" className="button-secondary">Testnet ETH faucet <ExternalLink className="h-4 w-4" /></a></div>
            </DocsSection>

            <DocsSection id="security" number="08" title="Security">
              <ul className="space-y-4 text-muted">
                <li><strong className="text-black">Non-custodial:</strong> users authorize and submit transactions from their own wallet.</li>
                <li><strong className="text-black">Onchain state:</strong> positions and rewards are read from deployed testnet contracts.</li>
                <li><strong className="text-black">Transparent addresses:</strong> contracts and transactions link to the testnet explorer.</li>
                <li><strong className="text-black">Testnet-only:</strong> the application does not configure Robinhood Chain Mainnet contracts.</li>
              </ul>
              <Callout>Stakefold has not represented these contracts as independently audited. Testnet software may contain defects. No security, uptime, reward rate, or return is guaranteed.</Callout>
            </DocsSection>
          </article>
        </div>
      </div>

      <Footer />
    </main>
  );
}

function DocsSection({ id, number, title, children }: { id: string; number: string; title: string; children: React.ReactNode }) {
  return <section id={id} className="scroll-mt-28 border-b border-line pb-14 pt-5 first:pt-0 sm:pb-20"><p className="font-mono text-xs text-muted">{number}</p><h2 className="mt-4 text-[2.8rem] font-semibold leading-none tracking-[-0.06em] sm:text-[4rem]">{title}</h2><div className="mt-7 space-y-5 text-[1rem] leading-7 text-muted">{children}</div></section>;
}

function Callout({ children }: { children: React.ReactNode }) {
  return <div className="rounded-[18px] border border-black/15 bg-white p-5 text-sm leading-6 text-black">{children}</div>;
}

function Fact({ label, value, mono = false }: { label: string; value: string; mono?: boolean }) {
  return <div className="rounded-[18px] border border-line bg-white p-5"><dt className="eyebrow">{label}</dt><dd className={`mt-3 text-sm font-semibold ${mono ? "font-mono" : ""}`}>{value}</dd></div>;
}
