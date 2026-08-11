import type { LucideIcon } from "lucide-react";

export function FeatureCard({
  index,
  title,
  description,
  theme = "light",
  icon: Icon,
  decoration,
}: {
  index: string;
  title: string;
  description: string;
  theme?: "light" | "dark" | "white";
  icon: LucideIcon;
  decoration?: "orbit" | "vault" | "nodes";
}) {
  const dark = theme === "dark";
  const themeClass = dark
    ? "bg-black text-white border-black"
    : theme === "white"
      ? "bg-white text-black border-line"
      : "bg-mist text-black border-mist";

  return (
    <article className={`group relative flex min-h-[390px] flex-col overflow-hidden rounded-card border p-6 transition-all duration-500 hover:-translate-y-1 hover:border-black/35 sm:p-8 ${themeClass}`}>
      <div className="relative z-10 flex items-start justify-between">
        <span className={`text-[10px] font-bold uppercase tracking-[0.14em] ${dark ? "text-white/45" : "text-muted"}`}>
          {index}
        </span>
        <span className={`grid h-10 w-10 place-items-center rounded-full border ${dark ? "border-white/20" : "border-black/15"}`}>
          <Icon className="h-[17px] w-[17px]" strokeWidth={1.8} />
        </span>
      </div>

      <div className="relative flex flex-1 items-center justify-center py-5" aria-hidden="true">
        {decoration === "orbit" ? <OrbitDecoration dark={dark} /> : null}
        {decoration === "vault" ? <VaultDecoration dark={dark} /> : null}
        {decoration === "nodes" ? <NodesDecoration dark={dark} /> : null}
      </div>

      <div className="relative z-10">
        <div className="flex items-end justify-between gap-4"><h3 className="text-[1.75rem] font-semibold leading-[1.02] tracking-[-0.045em]">{title}</h3><span className="text-sm transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden>↗</span></div>
        <p className={`mt-3 max-w-sm text-sm leading-6 ${dark ? "text-white/58" : "text-muted"}`}>{description}</p>
      </div>
    </article>
  );
}

function OrbitDecoration({ dark }: { dark: boolean }) {
  return (
    <div className="relative h-36 w-52 transition-transform duration-700 group-hover:-rotate-2 group-hover:scale-[1.03]">
      <div className={`absolute left-1/2 top-1/2 h-24 w-24 -translate-x-1/2 -translate-y-1/2 rounded-full border ${dark ? "border-white/25" : "border-black/20"}`} />
      <div className={`absolute left-1/2 top-1/2 h-12 w-12 -translate-x-1/2 -translate-y-1/2 rounded-full shadow-[0_16px_35px_rgba(0,0,0,0.18)] ${dark ? "bg-white" : "bg-black"}`} />
      <div className="absolute left-[62%] top-[17%] h-4 w-4 rounded-full bg-signal ring-4 ring-black/5" />
      <div className={`absolute left-[10%] top-1/2 h-px w-[80%] -rotate-[20deg] ${dark ? "bg-white/35" : "bg-black/30"}`} />
    </div>
  );
}

function VaultDecoration({ dark }: { dark: boolean }) {
  return (
    <div className="relative h-32 w-44 transition-transform duration-700 group-hover:-translate-y-1">
      <div className={`absolute inset-x-3 bottom-2 h-20 rounded-[24px] border shadow-[0_18px_35px_rgba(0,0,0,0.12)] ${dark ? "border-white/25 bg-white/10" : "border-black/20 bg-white"}`} />
      <div className={`absolute left-1/2 top-0 h-24 w-16 -translate-x-1/2 rounded-[18px] border ${dark ? "border-white/30 bg-black" : "border-black/20 bg-mist"}`} />
      <div className="absolute left-1/2 top-10 h-2 w-2 -translate-x-1/2 rounded-full bg-signal" />
      <div className={`absolute bottom-9 left-6 right-6 h-px ${dark ? "bg-white/25" : "bg-black/15"}`} />
    </div>
  );
}

function NodesDecoration({ dark }: { dark: boolean }) {
  return (
    <div className="relative h-36 w-52 transition-transform duration-700 group-hover:scale-[1.04]">
      <div className={`absolute left-6 top-7 h-px w-36 rotate-[18deg] ${dark ? "bg-white/25" : "bg-black/25"}`} />
      <div className={`absolute bottom-7 left-7 h-px w-36 -rotate-[16deg] ${dark ? "bg-white/25" : "bg-black/25"}`} />
      <span className={`absolute left-2 top-8 h-12 w-12 rounded-full ${dark ? "bg-white" : "bg-black"}`} />
      <span className={`absolute right-3 top-12 h-16 w-16 rounded-[22px] border shadow-[0_14px_28px_rgba(0,0,0,0.1)] ${dark ? "border-white/35" : "border-black/20"}`} />
      <span className="absolute bottom-4 left-[44%] h-8 w-8 rounded-full bg-signal" />
    </div>
  );
}
