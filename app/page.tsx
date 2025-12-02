import { perfumes } from '@/data/perfumes';
import PerfumeCatalog from '@/components/PerfumeCatalog';
import HeroSection from '@/components/HeroSection';

export default function Home() {
  return (
    <main className="min-h-screen bg-[#FDFBF7]">
      <HeroSection />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 -mt-10 relative z-20">
        <PerfumeCatalog initialPerfumes={perfumes} />
      </div>
    </main>
  );
}
