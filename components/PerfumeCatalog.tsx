'use client';

import { useState, useMemo } from 'react';
import { Perfume } from '@/data/perfumes';
import PerfumeCard from './PerfumeCard';
import SearchBar from './SearchBar';
import { motion, AnimatePresence } from 'framer-motion';

interface PerfumeCatalogProps {
    initialPerfumes: Perfume[];
}

type Category = 'all' | 'male' | 'female' | 'unisex';

export default function PerfumeCatalog({ initialPerfumes }: PerfumeCatalogProps) {
    const [searchTerm, setSearchTerm] = useState('');
    const [category, setCategory] = useState<Category>('all');

    const filteredPerfumes = useMemo(() => {
        let result = initialPerfumes;

        // Filter by category
        if (category !== 'all') {
            result = result.filter((p) => p.gender === category);
        }

        // Filter by search term
        if (searchTerm.trim()) {
            const lowerTerm = searchTerm.toLowerCase();
            result = result.filter(
                (perfume) =>
                    perfume.name.toLowerCase().includes(lowerTerm) ||
                    perfume.brand.toLowerCase().includes(lowerTerm)
            );
        }

        return result;
    }, [initialPerfumes, searchTerm, category]);

    const categories: { id: Category; label: string }[] = [
        { id: 'all', label: 'Todos' },
        { id: 'male', label: 'Para Él' },
        { id: 'female', label: 'Para Ella' },
        { id: 'unisex', label: 'Unisex' },
    ];

    return (
        <div className="w-full">
            <div className="flex flex-col items-center gap-6 mb-12">
                <SearchBar
                    searchTerm={searchTerm}
                    onSearchChange={setSearchTerm}
                    resultCount={filteredPerfumes.length}
                />

                {/* Filter Pills */}
                <div className="flex flex-wrap justify-center gap-3">
                    {categories.map((cat) => (
                        <button
                            key={cat.id}
                            onClick={() => setCategory(cat.id)}
                            className={`px-6 py-2 rounded-full text-sm font-medium transition-all duration-300 ${category === cat.id
                                ? 'bg-neutral-900 text-white shadow-lg scale-105'
                                : 'bg-white text-neutral-600 hover:bg-neutral-100 hover:shadow-md'
                                }`}
                        >
                            {cat.label}
                        </button>
                    ))}
                </div>
            </div>

            <AnimatePresence mode="wait">
                {filteredPerfumes.length === 0 ? (
                    <motion.div
                        key="empty"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        className="text-center py-20"
                    >
                        <p className="text-gray-500 text-lg">No encontramos perfumes que coincidan con tu búsqueda.</p>
                        <button
                            onClick={() => {
                                setSearchTerm('');
                                setCategory('all');
                            }}
                            className="mt-4 text-amber-700 font-medium hover:text-amber-900 underline decoration-amber-700/30 underline-offset-4"
                        >
                            Ver todos los perfumes
                        </button>
                    </motion.div>
                ) : (
                    <motion.div
                        layout
                        className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-4 lg:gap-6"
                    >
                        <AnimatePresence>
                            {filteredPerfumes.map((perfume) => (
                                <motion.div
                                    key={perfume.id}
                                    layout
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, scale: 0.9 }}
                                    transition={{ duration: 0.3 }}
                                >
                                    <PerfumeCard perfume={perfume} />
                                </motion.div>
                            ))}
                        </AnimatePresence>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}
