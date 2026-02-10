'use client';

import * as React from 'react';

interface Web3ContextType {
  address: string | null;
  isConnected: boolean;
  connect: () => void;
  disconnect: () => void;
}

const Web3Context = React.createContext<Web3ContextType>({
  address: null,
  isConnected: false,
  connect: () => {},
  disconnect: () => {},
});

export function Web3Provider({ children }: { children: React.ReactNode }) {
  const [address, setAddress] = React.useState<string | null>(null);
  const isConnected = !!address;

  const connect = () => {
    // Mock connection - in production this would connect to MetaMask/WalletConnect
    setAddress('0x742d35Cc6634C0532925a3b844Bc9e7595f0bEb1');
  };

  const disconnect = () => {
    setAddress(null);
  };

  return (
    <Web3Context.Provider value={{ address, isConnected, connect, disconnect }}>
      {children}
    </Web3Context.Provider>
  );
}

export function useAccount() {
  const context = React.useContext(Web3Context);
  return {
    address: context.address,
    isConnected: context.isConnected,
  };
}

export function useConnect() {
  const context = React.useContext(Web3Context);
  return {
    connect: context.connect,
  };
}

export function useDisconnect() {
  const context = React.useContext(Web3Context);
  return {
    disconnect: context.disconnect,
  };
}
