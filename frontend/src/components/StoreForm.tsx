import { useState } from 'react';
import { Save, Lock } from 'lucide-react';

interface StoreFormProps {
  isOwner: boolean;
  account: string;
  loading: boolean;
  onStore: (value: string) => void;
}

export default function StoreForm({ isOwner, account, loading, onStore }: StoreFormProps) {
  const [inputValue, setInputValue] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputValue || loading) return;
    onStore(inputValue);
    setInputValue('');
  };

  if (!account) {
    return (
      <div className="neu-inset p-6 md:p-8 text-center">
        <Lock size={24} className="mx-auto mb-3 text-text-muted opacity-50" />
        <p className="text-text-muted text-sm">
          Connect your wallet to interact with the contract.
        </p>
      </div>
    );
  }

  if (!isOwner) {
    return (
      <div className="neu-inset p-6 md:p-8 text-center">
        <Lock size={24} className="mx-auto mb-3 text-warning opacity-70" />
        <p className="text-warning text-sm font-medium">
          Only the contract owner can store values.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="neu-raised p-6 md:p-8">
      <div className="flex items-center gap-2 mb-5">
        <Save size={16} className="text-accent" />
        <h3 className="text-sm font-semibold text-text tracking-wide uppercase">Owner Controls</h3>
      </div>

      <div className="flex flex-col sm:flex-row gap-3">
        <input
          type="number"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          placeholder="Enter a new value..."
          min="0"
          className="neu-input flex-1 px-4 py-3 text-sm"
        />
        <button
          type="submit"
          disabled={loading || !inputValue}
          className="neu-btn-primary px-6 py-3 text-sm whitespace-nowrap flex items-center justify-center gap-2"
        >
          {loading ? (
            <>
              <div className="w-4 h-4 border-2 border-surface border-t-transparent rounded-full spinner" />
              Storing...
            </>
          ) : (
            <>
              <Save size={14} />
              Store Value
            </>
          )}
        </button>
      </div>
    </form>
  );
}
