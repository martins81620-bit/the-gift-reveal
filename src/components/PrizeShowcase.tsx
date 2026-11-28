import { Coins } from 'lucide-react';
import { announcement } from '@/config/announcement';

export function PrizeShowcase() {
  const amount = new Intl.NumberFormat('en-US', { style: 'currency', currency: announcement.currency, maximumFractionDigits: 0 }).format(announcement.amount);

  return (
    <section className="cash panel" aria-labelledby="cash-title">
      <Coins className="section-icon" size={28} aria-hidden="true" />
      <h3 id="cash-title" className="eyebrow">Proposed cash prize</h3>
      <p className="amount">{amount} <span>{announcement.currency}</span></p>
      <p className="muted">Unverified demonstration prize</p>
    </section>
  );
}
