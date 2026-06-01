import { useState, useEffect, useCallback } from 'react';
import { BrowserProvider, Contract, JsonRpcSigner, ethers } from 'ethers';
import SimpleStorageAbi from './abi/SimpleStorage.json';
import { CONTRACT_ADDRESS } from './config';
import WalletConnect from './components/WalletConnect';
import ValueDisplay from './components/ValueDisplay';
import InfoPanel from './components/InfoPanel';
import StoreForm from './components/StoreForm';
import { Database, AlertTriangle } from 'lucide-react';

function App() {
  const [account, setAccount] = useState<string>('');
  const [error, setError] = useState<string>('');
  const [isOwner, setIsOwner] = useState(false);
  const [loading, setLoading] = useState(false);
  const [owner, setOwner] = useState<string>('');
  const [provider, setProvider] = useState<BrowserProvider | null>(null);
  const [signer, setSigner] = useState<JsonRpcSigner | null>(null);
  const [storedValue, setStoredValue] = useState<string>('0');

  const fetchContractData = useCallback(async () => {
    if (!provider) return;
    try {
      const contract = new Contract(CONTRACT_ADDRESS, SimpleStorageAbi, provider);
      const value = await contract.retrieve();
      const ownerAddr = await contract.owner();
      setStoredValue(value.toString());
      setOwner(ownerAddr);
    } catch (err) {
      console.error('Error fetching contract data:', err);
    }
  }, [provider]);



  const connect = async () => {
    if (!window.ethereum) {
      setError('MetaMask is not installed. Please install it to use this app.');
      return;
    }
    setError('');
    try {
      await window.ethereum.request({ method: 'eth_requestAccounts' });
      const newProvider = new BrowserProvider(window.ethereum);
      const newSigner = await newProvider.getSigner();
      const address = await newSigner.getAddress();
      setProvider(newProvider);
      setSigner(newSigner);
      setAccount(address);
    } catch (err: any) {
      setError(err.message || 'Failed to connect wallet');
    }
  };

  const disconnect = () => {
    setSigner(null);
    setAccount('');
    setIsOwner(false);
  };

  const handleStore = async (value: string) => {
    if (!signer || !value) return;
    setLoading(true);
    setError('');
    try {
      const contract = new Contract(CONTRACT_ADDRESS, SimpleStorageAbi, signer);
      const tx = await contract.store(ethers.toBigInt(value));
      await tx.wait();
      await fetchContractData();
    } catch (err: any) {
      setError(err.message || 'Transaction failed');
    } finally {
      setLoading(false);
    }
  };

    useEffect(() => {
    if (window.ethereum) {
      const newProvider = new BrowserProvider(window.ethereum);
      setProvider(newProvider);
    }
  }, []);

  useEffect(() => {
    if (provider) {
      fetchContractData();
    }
  }, [provider, fetchContractData]);

  useEffect(() => {
    if (account && owner) {
      setIsOwner(account.toLowerCase() === owner.toLowerCase());
    } else {
      setIsOwner(false);
    }
  }, [account, owner]);

  useEffect(() => {
    const ethereum = window.ethereum;
    if (!ethereum) return;

    const handleAccountsChanged = (...args: unknown[]) => {
      const accounts = args[0] as string[];
      if (accounts.length === 0) {
        disconnect();
      } else {
        setAccount(accounts[0]);
      }
    };

    ethereum.on('accountsChanged', handleAccountsChanged);
    return () => {
      ethereum.removeListener('accountsChanged', handleAccountsChanged);
    };
  }, []);

  return (
    <div className="min-h-screen bg-bg-base text-text relative overflow-hidden">
      {/* Animated background blobs */}
      <div className="blob blob-1" />
      <div className="blob blob-2" />
      <div className="blob blob-3" />

      {/* Content */}
      <div className="relative z-10">
        {/* Header */}
        <header className="border-b border-surface-light/30">
          <div className="max-w-5xl mx-auto px-4 md:px-6 h-16 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="neu-raised-sm w-9 h-9 flex items-center justify-center">
                <Database size={18} className="text-accent" />
              </div>
              <h1 className="text-lg font-bold tracking-tight">
                Simple <span className="text-accent">Storage</span>
              </h1>
            </div>
            <WalletConnect account={account} onConnect={connect} onDisconnect={disconnect} />
          </div>
        </header>

        {/* Main */}
        <main className="max-w-5xl mx-auto px-4 md:px-6 py-8 md:py-12 space-y-6 md:space-y-8">
          {/* Error Banner */}
          {error && (
            <div className="neu-inset p-4 flex items-start gap-3 border border-danger/20">
              <AlertTriangle size={18} className="text-danger mt-0.5 flex-shrink-0" />
              <p className="text-sm text-danger">{error}</p>
            </div>
          )}

          {/* Hero Value */}
          <ValueDisplay
            value={storedValue}
            onRefresh={fetchContractData}
            loading={loading}
          />

          {/* Info Grid */}
          <InfoPanel owner={owner} account={account} isOwner={isOwner} />

          {/* Owner Controls */}
          <StoreForm
            isOwner={isOwner}
            account={account}
            loading={loading}
            onStore={handleStore}
          />
        </main>

        {/* Footer */}
        <footer className="max-w-5xl mx-auto px-4 md:px-6 py-8 text-center">
          <p className="text-xs text-text-muted">
            Interacting with contract at{' '}
            <span className="font-mono">{CONTRACT_ADDRESS}</span>
          </p>
        </footer>
      </div>
    </div>
  );
}

export default App;
