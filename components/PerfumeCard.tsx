import Image from 'next/image';
import { Perfume } from '@/data/perfumes';
import { MessageCircle } from 'lucide-react';

interface PerfumeCardProps {
    perfume: Perfume;
}

export default function PerfumeCard({ perfume }: PerfumeCardProps) {
    const whatsappNumber = '51994992633';
    const message = `Hola, estoy interesado en el perfume ${perfume.name} de ${perfume.brand}. Quisiera saber el costo de envío hacia mi ciudad.`;
    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodedMessage}`;

    const handleWhatsAppOrder = () => {
        window.open(whatsappUrl, '_blank');
    };

    return (
        <div className="group bg-white rounded-xl overflow-hidden transition-all duration-500 hover:shadow-[0_20px_40px_-15px_rgba(0,0,0,0.15)] hover:-translate-y-2">
            <div className="relative aspect-square overflow-hidden bg-neutral-100">
                <Image
                    src={perfume.imageUrl}
                    alt={perfume.name}
                    fill
                    className="object-cover object-center transition-transform duration-700 group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/5 transition-colors duration-500" />
            </div>

            <div className="p-4 text-center">
                <p className="text-[10px] font-bold text-amber-700 uppercase tracking-[0.2em] mb-1 font-sans">
                    {perfume.brand}
                </p>
                <h3 className="text-lg font-serif font-medium text-neutral-900 mb-2 line-clamp-1 group-hover:text-amber-700 transition-colors">
                    {perfume.name}
                </h3>

                <div className="flex items-center justify-center gap-4 mt-3">
                    <span className="text-xl font-light text-amber-700 font-sans">
                        S/. {perfume.price}
                    </span>
                </div>

                <button
                    onClick={handleWhatsAppOrder}
                    className="w-[90%] mx-auto mt-4 flex items-center justify-center gap-2 px-4 py-2.5 bg-neutral-950 text-white text-xs font-medium tracking-widest uppercase rounded-full shadow-lg shadow-black/20 hover:scale-105 hover:opacity-90 transition-all duration-300"
                >
                    <MessageCircle size={16} />
                    <span>Pedir</span>
                </button>
            </div>
        </div>
    );
}
