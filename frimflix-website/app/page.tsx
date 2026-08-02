import { Nav } from '@/components/sections/Nav';
import { Hero } from '@/components/sections/Hero';
import { BrandsMorning } from '@/components/sections/BrandsMorning';
import { Services } from '@/components/sections/Services';
import { FeaturedWork } from '@/components/sections/FeaturedWork';
import { Insights } from '@/components/sections/Insights';
import { Stats } from '@/components/sections/Stats';
import { Expertise } from '@/components/sections/Expertise';
import { FinalCta } from '@/components/sections/FinalCta';
import { Footer } from '@/components/sections/Footer';
import { WhatsAppButton } from '@/components/ui/WhatsAppButton';
import { Marquee } from '@/components/ui/Marquee';
import { brandsMorning } from '@/lib/content';

export default function HomePage() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Marquee items={brandsMorning.categories} />
        <BrandsMorning />
        <Services />
        <FeaturedWork />
        <Insights />
        <Stats />
        <Expertise />
        <FinalCta />
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}
