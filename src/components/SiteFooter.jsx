import Footer from './Footer';
import { SITE_LINKS } from './SiteHeader';

// Pätička pre blog, články a GDPR (slovenská verzia) – rovnaká ako na hlavných stránkach.
export default function SiteFooter() {
  return <Footer lang="sk" links={SITE_LINKS} />;
}
