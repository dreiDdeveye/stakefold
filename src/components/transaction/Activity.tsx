"use client";

import { Check, ExternalLink, Loader2 } from "lucide-react";
import type { OnchainActivityItem } from "@/hooks/useStakefoldActivity";
import { formatRelativeTime, formatStf } from "@/lib/formatters/token";
import { robinhoodTestnetDetails } from "@/config/robinhood-testnet";

export function Activity({
  items,
  isLoading,
  error,
}: {
  items: OnchainActivityItem[];
  isLoading: boolean;
  error?: string;
}) {
  return (
    <section className="border-t border-black pt-8 sm:pt-10">
      <div className="flex items-end justify-between gap-4">
        <div>
          <p className="eyebrow">Verified events</p>
          <h2 className="mt-3 text-[2.8rem] font-semibold leading-none tracking-[-0.06em] sm:text-[4rem]">Activity</h2>
        </div>
        <a href={robinhoodTestnetDetails.explorerUrl} target="_blank" rel="noreferrer" className="mb-1 flex items-center gap-1.5 text-xs font-semibold text-muted hover:text-black">
          Testnet explorer <ExternalLink className="h-3.5 w-3.5" />
        </a>
      </div>

      {error ? (
        <p className="mt-7 rounded-[16px] border border-[#F0C9C2] bg-[#FFF1EE] px-5 py-4 text-sm text-[#8A2E23]">Activity could not be read from the testnet RPC. No history has been fabricated.</p>
      ) : isLoading && items.length === 0 ? (
        <div className="mt-7 flex items-center gap-3 border-y border-line py-7 text-sm text-muted"><Loader2 className="h-4 w-4 animate-spin" /> Reading contract events…</div>
      ) : items.length === 0 ? (
        <div className="mt-7 border-y border-line py-8 text-sm text-muted">No testnet activity yet.</div>
      ) : (
        <div className="mt-7 divide-y divide-line border-y border-line">
          {items.slice(0, 12).map((item) => (
            <a key={`${item.hash}-${item.logIndex}`} href={`${robinhoodTestnetDetails.explorerUrl}/tx/${item.hash}`} target="_blank" rel="noreferrer" className="group grid gap-3 py-5 sm:grid-cols-[34px_1fr_auto_auto] sm:items-center sm:gap-5">
              <span className="grid h-8 w-8 place-items-center rounded-full bg-[#EEF8D0]"><Check className="h-4 w-4" /></span>
              <div><p className="text-sm font-semibold">{item.label}</p><p className="mt-1 font-mono text-[10px] text-muted">{item.hash.slice(0, 10)}…{item.hash.slice(-6)}</p></div>
              <div className="sm:text-right"><p className="text-sm font-semibold">{item.amount !== undefined ? formatStf(item.amount, 6) : "—"}</p><p className="mt-1 text-[10px] text-muted">Confirmed · {formatRelativeTime(item.timestamp)}</p></div>
              <ExternalLink className="hidden h-4 w-4 text-muted transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 sm:block" />
            </a>
          ))}
        </div>
      )}
    </section>
  );
}
