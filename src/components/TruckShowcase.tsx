import Image from 'next/image';
import { announcement } from '@/config/announcement';

export function TruckShowcase() {
  const { truck } = announcement;

  return (
    <section className="truck panel" aria-labelledby="truck-title">
      <div className="truck-copy">
        <p className="eyebrow">Proposed vehicle gift</p>
        <h3 id="truck-title">{truck.name}</h3>
        <p className="muted">The supplied photograph shows the red GMC pickup featured in this demonstration.</p>
      </div>
      <Image src={truck.image} alt={truck.alt} sizes="(max-width: 740px) 90vw, 460px" placeholder="blur" />
    </section>
  );
}
