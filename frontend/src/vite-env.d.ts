/// <reference types="vite/client" />

type EthereumEventCallback = (...args: unknown[]) => void;

interface Window {
  ethereum?: {
    request: (args: { method: string; params?: unknown[] }) => Promise<unknown>;
    on: (event: string, callback: EthereumEventCallback) => void;
    removeListener: (event: string, callback: EthereumEventCallback) => void;
  };
}
