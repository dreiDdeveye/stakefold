"use client";

import { Check, ExternalLink, Loader2, WalletCards, X } from "lucide-react";
import { formatStf } from "@/lib/formatters/token";
import type { TransactionState } from "@/lib/blockchain/transactions";
import { robinhoodTestnetDetails } from "@/config/robinhood-testnet";

export function TransactionStatus({
  transaction,
  onDismiss,
}: {
  transaction: TransactionState;
  onDismiss: () => void;
}) {
  if (transaction.phase === "idle") return null;

  const copy = {
    wallet: {
      title: "Confirm in wallet",
      detail: "Review the testnet request in your connected wallet.",
      icon: <WalletCards className="h-5 w-5" />,
      tone: "bg-mist",
    },
    submitting: {
      title: "Submitting transaction…",
      detail: "Your wallet approved the request and it is being submitted to testnet.",
      icon: <Loader2 className="h-5 w-5 animate-spin" />,
      tone: "bg-mist",
    },
    confirming: {
      title: "Confirming on Robinhood Chain…",
      detail: "The transaction was submitted and is waiting for testnet confirmation.",
      icon: <Loader2 className="h-5 w-5 animate-spin" />,
      tone: "bg-mist",
    },
    confirmed: {
      title: "Transaction confirmed",
      detail: "Contract state has been refetched from Robinhood Chain Testnet.",
      icon: <Check className="h-5 w-5" />,
      tone: "bg-[#EEF8D0]",
    },
    error: {
      title: "Transaction not completed",
      detail: transaction.message ?? "The testnet action did not complete.",
      icon: <X className="h-5 w-5" />,
      tone: "bg-[#FFF1EE]",
    },
  }[transaction.phase];

  return (
    <div className={`mt-5 rounded-[20px] border border-black/10 p-5 ${copy.tone}`} role="status" aria-live="polite">
      <div className="flex items-start justify-between gap-4">
        <div className="flex items-start gap-3">
          <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-white">{copy.icon}</span>
          <div>
            <p className="text-sm font-semibold">{copy.title}</p>
            <p className="mt-1 text-xs leading-5 text-black/55">{copy.detail}</p>
          </div>
        </div>
        {(transaction.phase === "confirmed" || transaction.phase === "error") ? (
          <button type="button" onClick={onDismiss} className="text-[10px] font-bold uppercase tracking-[0.12em] text-black/45 hover:text-black">Dismiss</button>
        ) : null}
      </div>

      {(transaction.method || transaction.amount || transaction.blockNumber) ? (
        <dl className="mt-4 grid gap-3 border-t border-black/10 pt-4 text-xs sm:grid-cols-3">
          {transaction.method ? <div><dt className="text-[9px] font-bold uppercase tracking-[0.12em] text-black/40">Method</dt><dd className="mt-1 font-mono">{transaction.method}</dd></div> : null}
          {transaction.amount !== undefined ? <div><dt className="text-[9px] font-bold uppercase tracking-[0.12em] text-black/40">Amount</dt><dd className="mt-1 font-mono">{formatStf(transaction.amount, 6)}</dd></div> : null}
          {transaction.blockNumber !== undefined ? <div><dt className="text-[9px] font-bold uppercase tracking-[0.12em] text-black/40">Block</dt><dd className="mt-1 font-mono">{transaction.blockNumber.toString()}</dd></div> : null}
        </dl>
      ) : null}

      {transaction.phase === "error" && transaction.technicalDetails ? (
        <details className="mt-4 border-t border-black/10 pt-4">
          <summary className="cursor-pointer text-xs font-semibold">View details</summary>
          <pre className="mt-3 max-h-40 overflow-auto whitespace-pre-wrap break-words rounded-[12px] bg-white/70 p-3 font-mono text-[10px] leading-5 text-black/60">{transaction.technicalDetails}</pre>
        </details>
      ) : null}

      {transaction.hash ? (
        <div className="mt-4 flex flex-col gap-2 border-t border-black/10 pt-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="truncate font-mono text-[10px] text-black/45">{transaction.hash}</p>
          <a href={`${robinhoodTestnetDetails.explorerUrl}/tx/${transaction.hash}`} target="_blank" rel="noreferrer" className="flex shrink-0 items-center gap-1.5 text-xs font-semibold hover:underline">
            View on Explorer <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </div>
      ) : null}
    </div>
  );
}
