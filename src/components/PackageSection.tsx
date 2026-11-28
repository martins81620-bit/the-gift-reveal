import { Package } from 'lucide-react';
import { announcement } from '@/config/announcement';

export function PackageSection() {
  return <section className="panel detail"><Package className="section-icon" aria-hidden="true" /><h3>{announcement.packageName}</h3><p className="muted">Proposed gift. Contents unspecified.</p></section>;
}
