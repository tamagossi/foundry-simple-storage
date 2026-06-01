import { Shield, User, Activity } from 'lucide-react';

interface InfoPanelProps {
  owner: string;
  account: string;
  isOwner: boolean;
}

function formatAddress(addr: string) {
  if (!addr) return '—';
  return `${addr.slice(0, 8)}...${addr.slice(-6)}`;
}

export default function InfoPanel({ owner, account, isOwner }: InfoPanelProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
      {/* Contract Info */}
      <div className="neu-raised p-5 md:p-6">
        <div className="flex items-center gap-2 mb-4">
          <Shield size={16} className="text-accent" />
          <h3 className="text-sm font-semibold text-text tracking-wide uppercase">Contract Info</h3>
        </div>
        <div className="space-y-3">
          <div className="flex justify-between items-center">
            <span className="text-xs text-text-muted">Owner</span>
            <span className="font-mono text-sm text-text">{formatAddress(owner)}</span>
          </div>
          <div className="h-px bg-surface-light" />
          <div className="flex justify-between items-center">
            <span className="text-xs text-text-muted">Network</span>
            <span className="text-sm text-text">Local / Hardhat</span>
          </div>
        </div>
      </div>

      {/* Account Info */}
      <div className="neu-raised p-5 md:p-6">
        <div className="flex items-center gap-2 mb-4">
          <User size={16} className="text-accent" />
          <h3 className="text-sm font-semibold text-text tracking-wide uppercase">Your Account</h3>
        </div>
        <div className="space-y-3">
          <div className="flex justify-between items-center">
            <span className="text-xs text-text-muted">Address</span>
            <span className="font-mono text-sm text-text">{account ? formatAddress(account) : '—'}</span>
          </div>
          <div className="h-px bg-surface-light" />
          <div className="flex justify-between items-center">
            <span className="text-xs text-text-muted">Role</span>
            <span className={`flex items-center gap-1.5 text-sm font-medium ${isOwner ? 'text-emerald-400' : 'text-text-muted'}`}>
              <Activity size={12} className={isOwner ? 'text-emerald-400' : 'text-text-muted'} />
              {isOwner ? 'Owner' : 'Read-only'}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
