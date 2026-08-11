"use client";

import type { ReactNode } from "react";
import { useWalletModal } from "@/components/wallet/WalletModalProvider";

export function ConnectWalletButton({
  children,
  className = "button-primary",
}: {
  children?: ReactNode;
  className?: string;
}) {
  const { open } = useWalletModal();

  return (
    <button type="button" onClick={open} className={className}>
      {children ?? (
        <>
          <span>Launch App</span>
          <span aria-hidden>↗</span>
        </>
      )}
    </button>
  );
}
