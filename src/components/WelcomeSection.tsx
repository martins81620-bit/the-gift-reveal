import { Gift, ShieldCheck, Sparkle } from 'lucide-react';
import { motion } from 'framer-motion';
import type { FormEvent } from 'react';
import { announcement } from '@/config/announcement';

interface Props {
  onReveal: () => void;
  opening: boolean;
  revealed: boolean;
  reducedMotion: boolean;
}

export function WelcomeSection({ onReveal, opening, revealed, reducedMotion }: Props) {
  const amount = new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: announcement.currency,
    maximumFractionDigits: 0,
  }).format(announcement.amount);
  const fields = [
    ['Name', announcement.recipient],
    ['Sender', announcement.sender],
    ['Winnings to receive', announcement.giftsSummary],
    ['Delivery date', announcement.deliveryDate],
    ['Amount to receive', `${amount} ${announcement.currency}`],
  ];

  function submitInformation(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    onReveal();
  }

  return (
    <section id="welcome" className="hero shell" aria-labelledby="welcome-title">
      <div className="hero-copy">
        <p className="eyebrow"><span /> A celebration for</p>
        <h1 id="welcome-title">{announcement.recipient.split(' ')[0]}<br />
          <em>{announcement.recipient.split(' ').slice(1).join(' ')}</em>
        </h1>
        <p className="intro">Unwrap a proposed cash prize, a {announcement.truck.name} and a {announcement.packageName.toLowerCase()} in this interactive demonstration.</p>
        <p id="announcement-disclosure" className="disclosure"><ShieldCheck size={17} aria-hidden="true" />{announcement.disclosure}</p>
        <form className="announcement-form" onSubmit={submitInformation} aria-describedby="announcement-disclosure">
          <div className="announcement-fields">
            {fields.map(([label, value]) => (
              <label key={label} className="announcement-field">
                <span>{label}</span>
                <input type="text" value={value} readOnly />
              </label>
            ))}
          </div>
          <button type="submit" className="reveal-button" aria-controls="prize-showcase" aria-expanded={revealed} aria-disabled={opening}>
            <Gift size={19} aria-hidden="true" />
            {opening ? 'Opening gifts…' : 'Submit Information'}
          </button>
        </form>
      </div>
      <div className="gift-stage" aria-hidden="true">
        <span className="orbit orbit-outer" /><span className="orbit orbit-inner" />
        <Sparkle className="sparkle sparkle-one" size={34} />
        <Sparkle className="sparkle sparkle-two" size={20} />
        <Sparkle className="sparkle sparkle-three" size={15} />
        <div className="gift-art">
          <div className="gift-box"><span /></div>
          <motion.div
            className="gift-lid"
            initial={false}
            animate={reducedMotion ? { y: revealed ? -22 : 0 } : opening || revealed ? { y: -49, rotate: -12 } : { y: [0, -7, 0] }}
            transition={opening || revealed || reducedMotion ? { duration: reducedMotion ? 0 : 0.48 } : { duration: 1.8, repeat: 1 }}
          ><span className="bow bow-left" /><span className="bow bow-right" /><span className="lid-ribbon" /></motion.div>
        </div>
      </div>
    </section>
  );
}
