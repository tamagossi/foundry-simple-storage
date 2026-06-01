import { RefreshCw } from 'lucide-react';
import { useAnimatedNumber } from '../hooks/useAnimatedNumber';

interface ValueDisplayProps {
  value: string;
  onRefresh?: () => void;
  loading?: boolean;
}

export default function ValueDisplay({ value, onRefresh, loading }: ValueDisplayProps) {
  const animatedValue = useAnimatedNumber(value);

  return (
    <div className="neu-raised p-8 md:p-12 flex flex-col items-center justify-center relative overflow-hidden">
      {/* Subtle inner glow ring */}
      <div className="absolute inset-0 rounded-2xl opacity-20 pointer-events-none"
        style={{
          background: 'radial-gradient(circle at 50% 50%, rgba(94,234,212,0.08) 0%, transparent 70%)'
        }}
      />

      <div className="relative z-10 flex flex-col items-center gap-6">
        <div className="text-text-muted text-sm tracking-widest uppercase font-medium">
          Stored Value
        </div>

        <div className="neu-inset px-10 py-8 md:px-16 md:py-10 min-w-[240px] flex items-center justify-center">
          <span className="text-5xl md:text-7xl font-bold text-accent tabular-nums tracking-tight">
            {animatedValue.toLocaleString()}
          </span>
        </div>

        {onRefresh && (
          <button
            onClick={onRefresh}
            disabled={loading}
            className="neu-btn-sm flex items-center gap-2 px-4 py-2 text-sm text-text-muted hover:text-accent disabled:opacity-50"
            title="Refresh value"
          >
            <RefreshCw size={14} className={loading ? 'spinner' : ''} />
            Sync Contract
          </button>
        )}
      </div>
    </div>
  );
}
