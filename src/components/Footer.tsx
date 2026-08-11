import { ArrowUp, ArrowUpRight } from "lucide-react";
import { BrandMark } from "@/components/BrandMark";
import { robinhoodTestnetDetails } from "@/config/robinhood-testnet";

const navigation = [
  { label: "Protocol", href: "/" },
  { label: "Docs", href: "/docs" },
  { label: "Contracts", href: "/#technical" },
];

export function Footer() {
  return (
    <footer className="border-t border-line bg-white pb-8 pt-12 sm:pt-16">
      <div className="site-container">
        <div className="grid gap-12 lg:grid-cols-[1fr_auto] lg:items-start">
          <div>
            <a href="/#top" className="flex w-fit items-center gap-2.5" aria-label="Stakefold protocol home">
              <BrandMark className="h-8 w-8" />
              <span className="text-sm font-bold">STAKEFOLD</span>
            </a>
            <p className="mt-5 max-w-md text-sm leading-6 text-muted">Independent staking protocol prototype for Robinhood Chain Testnet.</p>
            <span className="mt-5 inline-flex rounded-full bg-signal px-3 py-2 text-[9px] font-bold uppercase tracking-[0.14em]">Testnet • No monetary value</span>
          </div>

          <nav className="grid grid-cols-2 gap-x-12 gap-y-4 sm:grid-cols-4" aria-label="Footer navigation">
            {navigation.map((item) => (
              <a key={item.href} href={item.href} className="text-sm font-semibold transition-opacity hover:opacity-50">{item.label}</a>
            ))}
            <a href={robinhoodTestnetDetails.explorerUrl} target="_blank" rel="noreferrer" className="flex items-center gap-1.5 text-sm font-semibold transition-opacity hover:opacity-50">Explorer <ArrowUpRight className="h-3.5 w-3.5" /></a>
          </nav>
        </div>

        <div className="mt-14 flex flex-col gap-6 border-t border-line pt-7 text-[11px] leading-5 text-muted sm:flex-row sm:items-end sm:justify-between">
          <p className="max-w-3xl">Independent third-party prototype. Not affiliated with, endorsed by, or sponsored by Robinhood. Testnet tokens and rewards have no monetary value.</p>
          <a href="#top" className="flex shrink-0 items-center gap-2 font-semibold text-black">Back to top <ArrowUp className="h-3.5 w-3.5" /></a>
        </div>
      </div>
    </footer>
  );
}
