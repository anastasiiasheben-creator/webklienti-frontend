import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { FaPhoneAlt } from 'react-icons/fa';
import logoImg from '../assets/logo.webp';
import { C } from '../lib/constants';

// Spoločná hlavička pre blog, články a ochranu súkromia (slovenská verzia webu).
export const SITE_LINKS = [
  { to: '/', label: 'Domov' },
  { to: '/cennik', label: 'Cenník' },
  { to: '/referencie', label: 'Referencie' },
  { to: '/o-nas', label: 'O nás' },
  { to: '/blog', label: 'Blog' },
  { to: '/kontakt', label: 'Kontakt' },
];

const CSS = `
  .sh-link { color: #6B7280; font-size: 15px; font-weight: 500; text-decoration: none; padding: 8px 12px; border-radius: 8px; transition: color .15s, background .15s; }
  .sh-link:hover, .sh-link[aria-current="page"] { color: #2563EB; background: rgba(37,99,235,0.08); }
  .sh-cta { display: inline-flex; align-items: center; height: 40px; padding: 0 18px; border-radius: 12px; background: #2563EB; color: #fff; font-size: 14px; font-weight: 600; text-decoration: none; }
  .sh-cta:hover { background: #1D4ED8; }
  .sh-burger { display: none; background: none; border: none; cursor: pointer; padding: 8px; flex-direction: column; gap: 5px; }
  @media (max-width: 900px) { .sh-desktop { display: none !important; } .sh-burger { display: flex; } }
`;

export default function SiteHeader() {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  const current = (to) => (to === '/' ? pathname === '/' : pathname === to || pathname.startsWith(to + '/')) ? 'page' : undefined;
  return (
    <>
      <style>{CSS}</style>
      <header style={{ position: 'sticky', top: 0, zIndex: 100, background: 'rgba(255,255,255,0.97)', backdropFilter: 'blur(8px)', borderBottom: `1px solid ${C.border}`, padding: '0 24px', height: 64, display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12 }}>
        <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: 10, textDecoration: 'none' }}>
          <img src={logoImg} alt="WebKlienti logo" width="36" height="36" style={{ height: 36, width: 36, objectFit: 'contain', borderRadius: '50%' }} />
          <span style={{ fontWeight: 700, fontSize: 18, color: C.text }}>Web<span style={{ color: C.blue }}>Klienti</span></span>
        </Link>
        <div className="sh-desktop" role="navigation" aria-label="Hlavná navigácia" style={{ display: 'flex', gap: 4 }}>
          {SITE_LINKS.map((l) => <Link key={l.to} to={l.to} className="sh-link" aria-current={current(l.to)}>{l.label}</Link>)}
        </div>
        <div className="sh-desktop" style={{ display: 'flex', gap: 20, alignItems: 'center' }}>
          <a href="tel:+421907890600" style={{ display: 'flex', alignItems: 'center', gap: 6, color: C.text, textDecoration: 'none', fontSize: 14, fontWeight: 600 }}>
            <FaPhoneAlt size={12} style={{ color: C.blue }} /> +421 907 890 600
          </a>
          <Link to="/kontakt" className="sh-cta">Získať návrh zdarma</Link>
        </div>
        <button className="sh-burger" onClick={() => setOpen(!open)} aria-label="Menu" aria-expanded={open}>
          {[0, 1, 2].map((i) => <span key={i} style={{ display: 'block', width: 24, height: 2, background: C.text }} />)}
        </button>
      </header>
      {open && (
        <div style={{ position: 'fixed', top: 64, left: 0, right: 0, zIndex: 99, background: C.white, padding: '20px 24px', display: 'flex', flexDirection: 'column', gap: 12, borderBottom: `1px solid ${C.border}` }}>
          {SITE_LINKS.map((l) => (
            <Link key={l.to} to={l.to} onClick={() => setOpen(false)} style={{ color: C.text, textDecoration: 'none', fontSize: 18, fontWeight: 600, padding: '6px 0' }}>{l.label}</Link>
          ))}
          <a href="tel:+421907890600" style={{ color: C.text, textDecoration: 'none', fontSize: 16, fontWeight: 600, padding: '6px 0' }}>📞 +421 907 890 600</a>
          <Link to="/kontakt" onClick={() => setOpen(false)} className="sh-cta" style={{ justifyContent: 'center', height: 48 }}>Získať návrh zdarma</Link>
        </div>
      )}
    </>
  );
}
