import { HeroSection } from '@/components/features/main/hero-section';
import { homeMetadata } from '@/lib/metadata';

export const metadata = homeMetadata;

export default function Home() {
   return (
      <main>
         <HeroSection />
      </main>
   );
}
