export const STAKEFOLD_ENV = process.env.NEXT_PUBLIC_STAKEFOLD_ENV ?? "testnet";
export const IS_TESTNET = STAKEFOLD_ENV === "testnet";

if (!IS_TESTNET) {
  throw new Error("Stakefold Phase 2 is testnet-only. Set NEXT_PUBLIC_STAKEFOLD_ENV=testnet.");
}
