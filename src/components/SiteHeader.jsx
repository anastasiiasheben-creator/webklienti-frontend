import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { FaPhoneAlt } from 'react-icons/fa';
import logoImg from '../assets/logo.webp';

// Spoločná hlavička pre blog, články a ochranu súkromia (slovenská verzia webu).
export const SITE_LINKS = [
  { to: '/', label: 'Domov' },
  { to: '/o-nas', label: 'O nás' },
  { to: '/portfolio', label: 'Portfólio' },
  { to: '/cennik', label: 'Cenník' },
  { to: '/blog', label: 'Blog' },
  { to: '/kontakt', label: 'Kontakt' },
];

const PRICE_SUB = [['/cennik#weby', 'Weby'], ['/cennik#eshopy', 'E-shopy'], ['/cennik#sprava-webu', 'Správa webu']];

const CSS = `
  .sh-link { color: #CBD5E1; font-size: 15px; font-weight: 500; text-decoration: none; padding: 8px 12px; border-radius: 8px; transition: color .15s, background .15s; }
  .sh-link:hover, .sh-link[aria-current="page"] { color: #fff; background: rgba(255,255,255,0.08); }
  .sh-cta { display: inline-flex; align-items: center; height: 40px; padding: 0 18px; border-radius: 999px; background: #FBBF24; color: #0B1020; font-size: 14px; font-weight: 700; text-decoration: none; }
  .sh-cta:hover { background: #FCD34D; }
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
      <header style={{ position: 'sticky', top: 0, zIndex: 100, background: 'rgba(11,16,32,0.92)', backdropFilter: 'blur(14px)', borderBottom: '1px solid rgba(255,255,255,0.10)', padding: '0 24px', height: 64, display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12 }}>
        <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: 10, textDecoration: 'none' }}>
          <img src={logoImg} alt="WebKlienti logo" width="36" height="36" style={{ height: 36, width: 36, objectFit: 'contain', borderRadius: '50%' }} />
          <span style={{ fontWeight: 800, fontSize: 18, color: '#fff' }}>Web<span style={{ color: '#FBBF24' }}>Klienti</span></span>
        </Link>
        <div className="sh-desktop" role="navigation" aria-label="Hlavná navigácia" style={{ display: 'flex', gap: 4 }}>
          {SITE_LINKS.map((l) => l.to === '/cennik' ? (
            <div key={l.to} className="nav-dd">
              <Link to={l.to} className="sh-link nav-dd-btn" aria-haspopup="true" aria-current={current(l.to)}>{l.label}<svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true"><path d="M2.5 4.5 6 8l3.5-3.5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></svg></Link>
              <div className="nav-dd-menu"><div>{PRICE_SUB.map(([to, label]) => <Link key={to} to={to}>{label}</Link>)}</div></div>
            </div>
          ) : <Link key={l.to} to={l.to} className="sh-link" aria-current={current(l.to)}>{l.label}</Link>)}
        </div>
        <div className="sh-desktop" style={{ display: 'flex', gap: 20, alignItems: 'center' }}>
          <a href="tel:+421907890600" style={{ display: 'flex', alignItems: 'center', gap: 6, color: '#fff', textDecoration: 'none', fontSize: 14, fontWeight: 600 }}>
            <FaPhoneAlt size={12} style={{ color: '#FBBF24' }} /> +421 907 890 600
          </a>
          <Link to="/kontakt" className="sh-cta">Získať návrh zdarma</Link>
        </div>
        <button className="sh-burger" onClick={() => setOpen(!open)} aria-label="Menu" aria-expanded={open}>
          {[0, 1, 2].map((i) => <span key={i} style={{ display: 'block', width: 24, height: 2, background: '#fff' }} />)}
        </button>
      </header>
      {open && (
        <div style={{ position: 'fixed', top: 64, left: 0, right: 0, zIndex: 99, background: '#0B1020', padding: '20px 24px', display: 'flex', flexDirection: 'column', gap: 12, borderBottom: '1px solid rgba(255,255,255,0.10)' }}>
          {SITE_LINKS.map((l) => (
            <div key={l.to}>
              <Link to={l.to} onClick={() => setOpen(false)} style={{ display: 'block', color: '#fff', textDecoration: 'none', fontSize: 18, fontWeight: 600, padding: '6px 0' }}>{l.label}</Link>
              {l.to === '/cennik' && PRICE_SUB.map(([to, label]) => <Link key={to} to={to} onClick={() => setOpen(false)} className="nav-sub">{label}</Link>)}
            </div>
          ))}
          <a href="tel:+421907890600" style={{ color: '#fff', textDecoration: 'none', fontSize: 16, fontWeight: 600, padding: '6px 0' }}>📞 +421 907 890 600</a>
          <Link to="/kontakt" onClick={() => setOpen(false)} className="sh-cta" style={{ justifyContent: 'center', height: 48 }}>Získať návrh zdarma</Link>
        </div>
      )}
    </>
  );
}
