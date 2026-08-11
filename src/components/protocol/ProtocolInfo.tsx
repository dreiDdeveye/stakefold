import { Coins, Gift, Percent } from "lucide-react";

const details = [
  { key: "total", label: "Total STF staked", icon: Coins },
  { key: "pool", label: "Reward pool", icon: Gift },
  { key: "apr", label: "APR", icon: Percent },
] as const;

export function ProtocolInfo({ totalStaked, rewardPool, apr }: { totalStaked: string; rewardPool: string; apr: string }) {
  const values = { total: totalStaked, pool: rewardPool, apr };
  return (
    <section className="border-y border-line bg-white">
      <div className="grid sm:grid-cols-3">
        {details.map(({ key, label, icon: Icon }, index) => (
          <div key={key} className={`flex min-h-[150px] flex-col justify-between p-6 sm:p-8 ${index < details.length - 1 ? "border-b border-line sm:border-b-0 sm:border-r" : ""}`}>
            <div className="flex items-center justify-between gap-3"><p className="eyebrow">{label}</p><Icon className="h-4 w-4 text-muted" /></div>
            <p className="mt-8 text-[2rem] font-semibold tracking-[-0.05em]">{values[key]}</p>
          </div>
        ))}
      </div>
      <p className="border-t border-line px-6 py-4 text-[11px] leading-5 text-muted sm:px-8">Testnet reward rate. Reward parameters are configured for testing and may change.</p>
    </section>
  );
}
