import { UserRound } from 'lucide-react';
import { announcement } from '@/config/announcement';

export function SenderSection() {
  return <section className="panel detail"><UserRound className="section-icon" aria-hidden="true" /><h3>Provided sender</h3><p className="detail-value">{announcement.sender}</p><p className="muted">Identity and authorisation are unverified.</p></section>;
}
