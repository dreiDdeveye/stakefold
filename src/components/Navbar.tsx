"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import { BrandMark } from "@/components/BrandMark";
import { TestnetBadge } from "@/components/TestnetBadge";
import { WalletMenu } from "@/components/wallet/WalletMenu";

const links = [
  { label: "About", href: "#about" },
  { label: "How It Works", href: "#how-it-works" },
  { label: "Docs", href: "/docs" },
];

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-transparent bg-white/90 backdrop-blur-xl supports-[backdrop-filter]:bg-white/80">
      <nav className="site-container grid h-[78px] grid-cols-[1fr_auto] items-center lg:grid-cols-[1fr_auto_1fr]" aria-label="Main navigation">
        <div className="flex w-fit items-center gap-3">
          <a href="#top" className="flex items-center gap-2.5" aria-label="Stakefold home">
            <BrandMark className="h-7 w-7 text-black" />
            <span className="text-[13px] font-bold tracking-[-0.01em]">STAKEFOLD</span>
          </a>
          <TestnetBadge />
        </div>

        <div className="hidden items-center gap-9 lg:flex">
          {links.map((link) => (
            <a key={link.href} href={link.href} className="nav-link">
              {link.label}
            </a>
          ))}
        </div>

        <div className="hidden justify-self-end lg:block">
          <WalletMenu />
        </div>

        <button
          type="button"
          onClick={() => setMenuOpen((value) => !value)}
          className="grid h-11 w-11 place-items-center rounded-full border border-line lg:hidden"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      <AnimatePresence>
        {menuOpen ? (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden border-t border-line bg-white lg:hidden"
          >
            <div className="site-container flex flex-col py-5">
              {links.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="border-b border-line py-4 text-lg font-semibold tracking-[-0.025em]"
                >
                  {link.label}
                </a>
              ))}
              <div className="mt-5"><WalletMenu disconnectedLabel="Launch App ↗" fullWidth /></div>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
