"use client";

import { ArrowDownLeft, Gift, Loader2 } from "lucide-react";
import { formatPositionDate } from "@/lib/formatters/token";

export function PositionPanel({
  staked,
  rewards,
  apr,
  startedAt,
  hasStake,
  canClaim,
  pending,
  onClaim,
  onUnstake,
}: {
  staked: string;
  rewards: string;
  apr: string;
  startedAt?: number;
  hasStake: boolean;
  canClaim: boolean;
  pending: boolean;
  onClaim: () => void;
  onUnstake: () => void;
}) {
  return (
    <section className="flex min-h-[550px] min-w-0 flex-col justify-between overflow-hidden rounded-card bg-black p-6 text-white sm:p-9 lg:p-10">
      <div className="flex items-center justify-between gap-4">
        <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-white/45">Your position</p>
        <span className="flex items-center gap-2 text-[9px] font-bold uppercase tracking-[0.13em] text-white/45"><span className="h-2 w-2 rounded-full bg-signal" /> Onchain</span>
      </div>

      <div className="py-12">
        <p className="text-[clamp(3rem,6vw,5.8rem)] font-semibold leading-[0.88] tracking-[-0.075em]">{staked}</p>
        <p className="mt-4 text-sm text-white/50">Currently staked</p>

        <dl className="mt-10 grid gap-6 border-t border-white/20 pt-7 sm:grid-cols-3">
          <div><dt className="text-[9px] font-bold uppercase tracking-[0.14em] text-white/40">Rewards earned</dt><dd className="mt-3 text-lg font-semibold tracking-[-0.025em]">{rewards}</dd></div>
          <div><dt className="text-[9px] font-bold uppercase tracking-[0.14em] text-white/40">APR</dt><dd className="mt-3 text-lg font-semibold">{apr}</dd></div>
          <div><dt className="text-[9px] font-bold uppercase tracking-[0.14em] text-white/40">Started</dt><dd className="mt-3 text-lg font-semibold">{hasStake ? formatPositionDate(startedAt) : "—"}</dd></div>
        </dl>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        <button type="button" onClick={onClaim} disabled={!canClaim || pending} className="flex min-h-[52px] items-center justify-between rounded-full bg-white px-5 text-sm font-semibold text-black transition-transform hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-35">
          <span>Claim rewards</span>{pending ? <Loader2 className="h-4 w-4 animate-spin" /> : <Gift className="h-4 w-4" />}
        </button>
        <button type="button" onClick={onUnstake} disabled={!hasStake || pending} className="flex min-h-[52px] items-center justify-between rounded-full border border-white/30 px-5 text-sm font-semibold transition-colors hover:border-white disabled:cursor-not-allowed disabled:opacity-35">
          <span>Unstake</span><ArrowDownLeft className="h-4 w-4" />
        </button>
      </div>
    </section>
  );
}
