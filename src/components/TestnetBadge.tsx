import { FlaskConical } from "lucide-react";
import { IS_TESTNET } from "@/config/environment";

export function TestnetBadge({ className = "" }: { className?: string }) {
  if (!IS_TESTNET) return null;

  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full border border-black/15 bg-signal px-2.5 py-1 text-[9px] font-bold uppercase tracking-[0.14em] text-black ${className}`}>
      <FlaskConical className="h-3 w-3" /> Testnet
    </span>
  );
}
