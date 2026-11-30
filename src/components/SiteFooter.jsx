import { Link } from 'react-router-dom';
import { FaWhatsapp, FaFacebookF, FaInstagram } from 'react-icons/fa';
import logoImg from '../assets/logo.webp';
import { SITE_LINKS } from './SiteHeader';

// Rovnaká pätička ako na hlavných stránkach – pre blog, články a GDPR (slovenská verzia).
const link = { color: 'rgba(255,255,255,0.8)', textDecoration: 'none', fontWeight: 600 };
const round = (bg) => ({ width: 44, height: 44, background: bg, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontSize: 18, textDecoration: 'none' });

export default function SiteFooter() {
  return (
    <footer style={{ background: '#0B1020', color: 'rgba(255,255,255,0.7)', textAlign: 'center', padding: '48px 24px', fontSize: 14, borderTop: '1px solid rgba(255,255,255,0.10)' }}>
      <img src={logoImg} alt="WebKlienti logo" width="36" height="36" style={{ height: 36, width: 36, objectFit: 'contain', marginBottom: 16, borderRadius: '50%' }} />
      <div role="navigation" aria-label="Pätička" style={{ display: 'flex', gap: 24, justifyContent: 'center', marginBottom: 16, flexWrap: 'wrap' }}>
        {SITE_LINKS.map((l) => <Link key={l.to} to={l.to} style={link}>{l.label}</Link>)}
      </div>
      <div style={{ display: 'flex', gap: 24, justifyContent: 'center', marginBottom: 16, flexWrap: 'wrap' }}>
        <a href="mailto:info@webklienti.com" style={{ color: 'rgba(255,255,255,0.6)', textDecoration: 'none' }}>info@webklienti.com</a>
        <a href="tel:+421907890600" style={{ color: 'rgba(255,255,255,0.6)', textDecoration: 'none' }}>+421 907 890 600</a>
        <span>webklienti.com</span>
      </div>
      <div style={{ display: 'flex', gap: 12, justifyContent: 'center', marginBottom: 20 }}>
        <a href="https://wa.me/421907890600" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp" style={round('#25D366')}><FaWhatsapp /></a>
        <a href="https://www.facebook.com/profile.php?id=61588797397714" target="_blank" rel="noopener noreferrer" aria-label="Facebook" style={round('#1877F2')}><FaFacebookF /></a>
        <a href="https://www.instagram.com/webklienti" target="_blank" rel="noopener noreferrer" aria-label="Instagram" style={round('linear-gradient(45deg, #f09433, #e6683c, #dc2743, #cc2366, #bc1888)')}><FaInstagram /></a>
      </div>
      <p style={{ marginBottom: 12, fontSize: 13, color: 'rgba(255,255,255,0.6)' }}>
        Ing. A. Sheben - WebKlienti &bull; IČO: 56360495 &bull; DIČ: 1087134598 &bull; Mozartova 12, Trnava, Slovensko
      </p>
      <p style={{ marginBottom: 8 }}>© {new Date().getFullYear()} WebKlienti · Profesionálny webdizajn zameraný na výsledky</p>
      <p style={{ fontSize: 13, color: 'rgba(255,255,255,0.6)' }}>
        <Link to="/privacy" style={{ color: 'rgba(255,255,255,0.6)' }}>Ochrana osobných údajov</Link>
      </p>
    </footer>
  );
}
