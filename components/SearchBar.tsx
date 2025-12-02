import { Search } from 'lucide-react';

interface SearchBarProps {
    searchTerm: string;
    onSearchChange: (term: string) => void;
    resultCount: number;
}

export default function SearchBar({ searchTerm, onSearchChange, resultCount }: SearchBarProps) {
    return (
        <div className="w-full max-w-2xl mx-auto relative z-20 -mt-8">
            <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-6 flex items-center pointer-events-none text-neutral-400 group-focus-within:text-gold-600 transition-colors duration-300">
                    <Search size={22} />
                </div>
                <input
                    type="text"
                    value={searchTerm}
                    onChange={(e) => onSearchChange(e.target.value)}
                    placeholder="Buscar por nombre o marca..."
                    className="w-full pl-14 pr-6 py-4 bg-white/80 backdrop-blur-xl border border-white/20 rounded-full shadow-lg hover:shadow-xl focus:shadow-2xl focus:ring-2 focus:ring-gold-500/50 focus:border-gold-500 transition-all duration-300 text-neutral-900 placeholder-neutral-400 text-lg font-sans outline-none"
                />
            </div>
            <div className="absolute -bottom-8 right-4 text-sm text-neutral-500 font-sans tracking-wide">
                {resultCount} resultados
            </div>
        </div>
    );
}
