import { announcement } from '@/config/announcement';

export function Footer() {
  return (
    <footer className="footer shell">
      <p className="wordmark">© {announcement.title}</p>
      <div className="footer-notes"><p>{announcement.disclosure}</p><p>{announcement.verification}</p></div>
    </footer>
  );
}
