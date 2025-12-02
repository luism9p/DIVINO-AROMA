import Image from 'next/image';

export default function HeroSection() {
    return (
        <section className="relative w-full py-20 md:py-32 overflow-hidden bg-neutral-50">
            {/* Abstract Background Pattern */}
            {/* Abstract Background Pattern */}
            <div className="absolute inset-0 opacity-40 pointer-events-none">
                <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_50%_0%,rgba(212,175,55,0.15),transparent_60%)]" />
                <div className="absolute bottom-0 right-0 w-1/3 h-1/3 bg-[radial-gradient(circle_at_100%_100%,rgba(212,175,55,0.1),transparent_70%)]" />
            </div>

            <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                <div className="flex justify-center mb-6">
                    <div className="relative w-16 h-16 md:w-20 md:h-20">
                        <Image
                            src="/LOGO/LOGOAROMA.png"
                            alt="Divino Aroma Logo"
                            fill
                            className="object-contain"
                            priority
                        />
                    </div>
                </div>

                <h1 className="font-serif text-5xl md:text-7xl font-bold text-neutral-900 mb-6 tracking-tight">
                    Encuentra tu <span className="text-gold-600 italic">esencia ideal</span>
                </h1>

                <p className="font-sans text-lg md:text-xl text-neutral-600 max-w-2xl mx-auto leading-relaxed">
                    Una colección curada de fragancias exclusivas que definen tu personalidad.
                    Lujo, elegancia y distinción en cada gota.
                </p>
            </div>
        </section>
    );
}
