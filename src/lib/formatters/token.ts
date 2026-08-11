import { formatUnits } from "viem";

export const STF_DECIMALS = 18;

export function formatStf(value: bigint, maximumFractionDigits = 4) {
  const formatted = Number(formatUnits(value, STF_DECIMALS));
  if (!Number.isFinite(formatted)) return "—";
  if (formatted > 0 && formatted < 0.000001) return "<0.000001 STF";
  return `${formatted.toLocaleString(undefined, { maximumFractionDigits })} STF`;
}

export function formatStfNumber(value: bigint, maximumFractionDigits = 4) {
  return formatStf(value, maximumFractionDigits).replace(/ STF$/, "");
}

export function shortenAddress(address: string) {
  return `${address.slice(0, 6)}…${address.slice(-4)}`;
}

export function formatRelativeTime(timestamp: number, now = Date.now()) {
  const seconds = Math.max(0, Math.floor((now - timestamp * 1000) / 1000));
  if (seconds < 60) return "just now";
  const minutes = Math.floor(seconds / 60);
  if (minutes < 60) return `${minutes} minute${minutes === 1 ? "" : "s"} ago`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours} hour${hours === 1 ? "" : "s"} ago`;
  const days = Math.floor(hours / 24);
  return `${days} day${days === 1 ? "" : "s"} ago`;
}

export function formatPositionDate(timestamp?: number) {
  if (!timestamp) return "—";
  return new Intl.DateTimeFormat("en", {
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(new Date(timestamp * 1000));
}
