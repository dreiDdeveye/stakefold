"use client";

import { motion } from "framer-motion";
import { ArrowDownRight, ArrowRight } from "lucide-react";
import { NetworkStatus } from "@/components/NetworkStatus";
import { ConnectWalletButton } from "@/components/wallet/ConnectWalletButton";

export function Hero() {
  const item = {
    hidden: { opacity: 0, y: 22 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <section id="top" className="site-container pb-6 pt-6 sm:pb-8 sm:pt-8 lg:pb-11">
      <div className="hero-shell rounded-panel border border-black/10 bg-[#F2F0ED]">
        <div className="hero-media-wrap">
          <img
            src="/hero-background.webp"
            alt="Abstract staking system connecting a wallet, ETH vault, secure protocol module, and token stack"
            className="hero-media"
            fetchPriority="high"
          />
          <div className="hero-overlay" />
        </div>

        <motion.div
          initial="hidden"
          animate="visible"
          variants={{ visible: { transition: { staggerChildren: 0.1, delayChildren: 0.12 } } }}
          className="hero-content p-5 sm:p-8 lg:p-12 xl:p-14"
        >
          <motion.div variants={item} transition={{ duration: 0.65 }} className="flex items-start justify-between gap-4">
            <div className="inline-flex items-center gap-2 rounded-full border border-black/10 bg-white/80 px-3.5 py-2 backdrop-blur-sm">
              <span className="h-1.5 w-1.5 rounded-full bg-signal ring-1 ring-black/15" />
              <p className="text-[9px] font-bold uppercase tracking-[0.15em]">Staking protocol / Robinhood Chain</p>
            </div>
            <div className="hidden items-center gap-3 rounded-full border border-black/10 bg-white/70 px-3.5 py-2 text-[9px] font-bold uppercase tracking-[0.14em] backdrop-blur-sm sm:flex">
              Built on Robinhood Chain
              <ArrowDownRight className="h-3.5 w-3.5" />
            </div>
          </motion.div>

          <div className="py-12 sm:py-16 lg:my-auto lg:max-w-[900px] lg:py-8">
            <motion.h1
              variants={item}
              transition={{ duration: 0.72, ease: [0.22, 1, 0.36, 1] }}
              className="hero-title text-ink"
            >
              Onchain staking,
              <br />
              <span className="relative inline-block">
                simplified.
                <span className="absolute -right-3 top-0 h-2.5 w-2.5 rounded-full bg-signal ring-1 ring-black/10 sm:-right-5 sm:h-3.5 sm:w-3.5" />
              </span>
            </motion.h1>

            <motion.p
              variants={item}
              transition={{ duration: 0.65 }}
              className="mt-8 max-w-[550px] text-[1.05rem] leading-7 tracking-[-0.015em] text-[#535353] sm:mt-9 sm:text-[1.15rem] sm:leading-8"
            >
              An intuitive, non-custodial staking experience built for Robinhood Chain.
            </motion.p>

            <motion.div variants={item} transition={{ duration: 0.65 }} className="mt-8 flex max-w-lg flex-col gap-3 sm:mt-9 sm:flex-row">
              <ConnectWalletButton className="button-primary w-full justify-between sm:w-auto">
                <span>Launch App</span>
                <ArrowRight className="h-4 w-4" />
              </ConnectWalletButton>
              <a href="#how-it-works" className="button-secondary w-full justify-between sm:w-auto">
                <span>How it works</span>
                <ArrowDownRight className="h-4 w-4" />
              </a>
            </motion.div>
          </div>

          <motion.div variants={item} transition={{ duration: 0.65 }} className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div className="w-fit rounded-full border border-black/10 bg-white/80 px-4 py-3 backdrop-blur-sm">
              <NetworkStatus />
            </div>
            <p className="max-w-[260px] text-[9px] font-bold uppercase leading-4 tracking-[0.14em] text-black/45 sm:text-right">
              Testnet staking prototype
              <br />
              No real assets
            </p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
