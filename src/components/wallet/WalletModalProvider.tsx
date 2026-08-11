"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { WalletModal } from "@/components/wallet/WalletModal";

type WalletModalContextValue = {
  open: () => void;
  close: () => void;
};

const WalletModalContext = createContext<WalletModalContextValue | null>(null);

export function WalletModalProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const open = useCallback(() => setIsOpen(true), []);
  const close = useCallback(() => setIsOpen(false), []);
  const value = useMemo(() => ({ open, close }), [open, close]);

  return (
    <WalletModalContext.Provider value={value}>
      {children}
      <WalletModal open={isOpen} onClose={close} />
    </WalletModalContext.Provider>
  );
}

export function useWalletModal() {
  const value = useContext(WalletModalContext);
  if (!value) throw new Error("useWalletModal must be used within WalletModalProvider");
  return value;
}
