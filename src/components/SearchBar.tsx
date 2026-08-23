import { Search, X } from 'lucide-react';

interface SearchBarProps {
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  autoFocus?: boolean;
}

export default function SearchBar({
  value,
  onChange,
  placeholder = 'ابحثي عن وصفة أو مكون...',
  autoFocus = false,
}: SearchBarProps) {
  return (
    <div className="relative w-full">
      <div className="absolute right-4 top-1/2 -translate-y-1/2 text-warm-400 pointer-events-none">
        <Search className="w-5 h-5" />
      </div>
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        autoFocus={autoFocus}
        className="w-full bg-cream-50 border-2 border-cream-300/60 focus:border-saffron-500 focus:bg-cream-50 rounded-2xl pr-12 pl-12 py-4 text-base font-medium text-warm-800 placeholder:text-warm-400 outline-none transition-all shadow-sm focus:shadow-lg focus:shadow-saffron-500/10"
      />
      {value && (
        <button
          onClick={() => onChange('')}
          className="absolute left-4 top-1/2 -translate-y-1/2 p-1.5 rounded-full bg-warm-200 hover:bg-warm-300 text-warm-600 transition-colors"
          aria-label="مسح البحث"
        >
          <X className="w-4 h-4" />
        </button>
      )}
    </div>
  );
}
