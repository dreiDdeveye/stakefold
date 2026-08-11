"use client";

import Image from "next/image";
import { motion } from "framer-motion";

export function HeroIllustration() {
  return (
    <motion.div
      className="group relative h-full min-h-[390px] overflow-hidden rounded-card bg-[#F1F1EF] sm:min-h-[520px] lg:min-h-[640px]"
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
    >
      <motion.div
        className="absolute inset-0"
        animate={{ y: [0, -5, 0] }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
      >
        <Image
          src="/stakefold-hero.png"
          alt="Abstract staking device with wallet, token forms, cable, and a small green status light"
          fill
          priority
          sizes="(max-width: 1024px) 100vw, 50vw"
          className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.012]"
        />
      </motion.div>
      <div className="absolute left-5 top-5 rounded-full border border-black/10 bg-white/80 px-3 py-2 text-[9px] font-bold uppercase tracking-[0.14em] backdrop-blur-md sm:left-7 sm:top-7">
        Staking interface / 01
      </div>
      <div className="absolute bottom-5 right-5 flex items-center gap-2 rounded-full bg-black px-3 py-2 text-[9px] font-bold uppercase tracking-[0.13em] text-white sm:bottom-7 sm:right-7">
        <span className="h-1.5 w-1.5 rounded-full bg-signal" /> Non-custodial
      </div>
    </motion.div>
  );
}
