import { Gift } from 'lucide-react';
import { GiftReveal } from '@/components/GiftReveal';
import { PrizeShowcase } from '@/components/PrizeShowcase';
import { TruckShowcase } from '@/components/TruckShowcase';
import { PackageSection } from '@/components/PackageSection';
import { DeliveryInformation } from '@/components/DeliveryInformation';
import { SenderSection } from '@/components/SenderSection';
import { Footer } from '@/components/Footer';
import { announcement } from '@/config/announcement';

export default function Home() {
  return (
    <>
      <header className="masthead shell">
        <a className="wordmark" href="#welcome"><Gift size={19} aria-hidden="true" />{announcement.title}</a>
        <span className="demo-label">Demonstration</span>
      </header>
      <main>
        <GiftReveal>
          <PrizeShowcase />
          <TruckShowcase />
          <div className="details">
            <PackageSection />
            <DeliveryInformation />
            <SenderSection />
          </div>
        </GiftReveal>
      </main>
      <Footer />
    </>
  );
}
