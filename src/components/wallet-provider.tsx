
"use client";

import {
  createContext,
  useCallback,
  useContext,
  useState,
  type ReactNode,
} from "react";

import {
  connectAdena,
  type AdenaAccount,
} from "@/lib/wallet";

interface WalletContextValue {
  account: AdenaAccount | null;
  connecting: boolean;
  connect: () => Promise<AdenaAccount>;
  disconnect: () => void;
}

const WalletContext = createContext<WalletContextValue | null>(null);

export function WalletProvider({
  children,
}: {
  children: ReactNode;
}) {
  const [account, setAccount] = useState<AdenaAccount | null>(null);
  const [connecting, setConnecting] = useState(false);

  const connect = useCallback(async () => {
    setConnecting(true);

    try {
      const connectedAccount = await connectAdena();
      setAccount(connectedAccount);
      return connectedAccount;
    } finally {
      setConnecting(false);
    }
  }, []);

  const disconnect = useCallback(() => {
    setAccount(null);
  }, []);

  return (
    <WalletContext.Provider
      value={{
        account,
        connecting,
        connect,
        disconnect,
      }}
    >
      {children}
    </WalletContext.Provider>
  );
}

export function useWallet() {
  const context = useContext(WalletContext);

  if (!context) {
    throw new Error("useWallet must be used inside WalletProvider.");
  }

  return context;
}
