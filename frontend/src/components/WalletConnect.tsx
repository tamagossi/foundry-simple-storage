import { useState, useRef, useEffect } from 'react';
import { Wallet, ChevronDown, Copy, ExternalLink, LogOut, Check } from 'lucide-react';

interface WalletConnectProps {
  account: string;
  onConnect: () => void;
  onDisconnect: () => void;
}

export default function WalletConnect({ account, onConnect, onDisconnect }: WalletConnectProps) {
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const formatAddress = (addr: string) => {
    if (!addr) return '';
    return `${addr.slice(0, 6)}...${addr.slice(-4)}`;
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(account);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // ignore
    }
  };

  if (!account) {
    return (
      <button onClick={onConnect} className="neu-btn-primary flex items-center gap-2 px-5 py-2.5 text-sm">
        <Wallet size={16} />
        Connect Wallet
      </button>
    );
  }

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        onClick={() => setOpen(!open)}
        className="neu-btn flex items-center gap-2 px-4 py-2.5 text-sm"
      >
        <div className="w-2 h-2 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.5)]" />
        <span className="font-mono">{formatAddress(account)}</span>
        <ChevronDown size={14} className={`transition-transform ${open ? 'rotate-180' : ''}`} />
      </button>

      {open && (
        <div className="neu-dropdown absolute right-0 top-full mt-3 w-64 p-3 z-50">
          <div className="neu-inset p-3 mb-2">
            <div className="text-xs text-text-muted mb-1">Connected Account</div>
            <div className="font-mono text-sm text-text break-all">{account}</div>
          </div>

          <div className="flex flex-col gap-1.5">
            <button
              onClick={handleCopy}
              className="neu-btn-sm flex items-center gap-2 px-3 py-2 text-sm text-text-muted hover:text-text"
            >
              {copied ? <Check size={14} className="text-emerald-400" /> : <Copy size={14} />}
              {copied ? 'Copied!' : 'Copy Address'}
            </button>

            <a
              href={`https://etherscan.io/address/${account}`}
              target="_blank"
              rel="noopener noreferrer"
              className="neu-btn-sm flex items-center gap-2 px-3 py-2 text-sm text-text-muted hover:text-text no-underline"
            >
              <ExternalLink size={14} />
              View on Explorer
            </a>

            <div className="h-px bg-surface-light my-1" />

            <button
              onClick={() => { onDisconnect(); setOpen(false); }}
              className="neu-btn-sm flex items-center gap-2 px-3 py-2 text-sm text-danger hover:text-red-300"
            >
              <LogOut size={14} />
              Disconnect
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
