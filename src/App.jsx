import { useState, useEffect, lazy, Suspense } from 'react';
import { Routes, Route, Link, Navigate, useLocation, useNavigate } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { FaWhatsapp, FaFacebookF, FaInstagram, FaPhoneAlt } from 'react-icons/fa';
import logoImg from './assets/logo.webp';

import sk from './i18n/sk';
import cz from './i18n/cz';
import en from './i18n/en';

import { C } from './lib/constants';
import PAGE_META from './lib/pageMeta.json';
import { apiClient } from './lib/api';

import HeroSection from './components/home/HeroSection';
import ProblemSection from './components/home/ProblemSection';
import { AgitationStrip, SolutionSection } from './components/home/SolutionSection';
import CaseStudySection from './components/home/CaseStudySection';
import PricingSection from './components/home/PricingSection';
import { RiskSection, FAQSection, FinalCtaSection } from './components/home/MiscSections';
import ContactSection from './components/home/ContactSection';
import { CaseTeaser, AboutTeaser } from './components/home/HomeTeasers';
import AboutSection from './components/home/AboutSection';
import ResultsTicker from './components/home/ResultsTicker';
import './design.css';

const Blog = lazy(() => import('./pages/Blog'));
const Privacy = lazy(() => import('./pages/Privacy'));
const BlogPost = lazy(() => import('./pages/BlogPost'));
const Web149 = lazy(() => import('./pages/Web149'));

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => { window.scrollTo(0, 0); }, [pathname]);
  return null;
}

const T = { sk, cz, en };
const EMPTY_FORM = { name: '', email: '', phone: '', website: '', package: '', message: '', consent: false };
const NAV_PAGES = ['o-nas', 'referencie', 'cennik'];
const HOME_LABEL = { sk: 'Domov', cz: 'Domů', en: 'Home' };
const PRICE_SUB = {
  sk: [['/cennik#weby', 'Weby'], ['/cennik#eshopy', 'E-shopy']],
  cz: [['/cennik#weby', 'Weby'], ['/cennik#eshopy', 'E-shopy']],
  en: [['/cennik#weby', 'Websites'], ['/cennik#eshopy', 'Online stores']],
};
const Chevron = () => <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true"><path d="M2.5 4.5 6 8l3.5-3.5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></svg>;

const HERO_TRUST = {
  sk: ['Návrh zdarma do 24 hodín', 'Pevná cena bez skrytých poplatkov', 'Komunikujete priamo s tvorcom webu'],
  cz: ['Návrh zdarma do 24 hodin', 'Pevná cena bez skrytých poplatků', 'Komunikujete přímo s tvůrcem webu'],
  en: ['Free draft within 24 hours', 'Fixed price, no hidden fees', 'You talk directly to the web developer'],
};

function PageHeader({ meta, lang, t, page, onCta }) {
  return (
    <div className="sec-dark hero-dark" style={{ padding: '96px 24px 80px', textAlign: 'center' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto', position: 'relative', zIndex: 1 }}>
        <nav aria-label="Breadcrumb" className="crumbs"><Link to="/">{HOME_LABEL[lang]}</Link><span aria-hidden="true">/</span><span aria-current="page">{meta.nav}</span></nav>
        <h1 className="hero-h1" style={{ fontSize: 'clamp(32px, 4.4vw, 60px)', marginBottom: 20 }}>{meta.h1}</h1>
        <p className="hero-sub" style={{ margin: '0 auto 32px', maxWidth: 680 }}>{meta.intro}</p>
        {page !== 'kontakt' && (
          <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap', marginBottom: 28 }}>
            <button onClick={onCta} className="btn-primary">{t.navCta} →</button>
            <a href="tel:+421907890600" className="btn-ghost">📞 +421 907 890 600</a>
          </div>
        )}
        <ul className="trust-bullets" style={{ listStyle: 'none', display: 'flex', gap: 24, justifyContent: 'center', flexWrap: 'wrap' }}>
          {(HERO_TRUST[lang] || HERO_TRUST.sk).map((x) => (
            <li key={x} style={{ fontSize: 14, color: '#E2E8F0', display: 'flex', gap: 8, alignItems: 'center' }}>
              <span style={{ color: '#FBBF24', fontWeight: 700 }}>✓</span>{x}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

function SitePage({ page = 'home' }) {
  const [lang, setLang] = useState('sk');
  const [form, setForm] = useState(EMPTY_FORM);
  const [consentError, setConsentError] = useState(false);
  const [formStatus, setFormStatus] = useState('idle');
  const [cookieVisible, setCookieVisible] = useState(() => !localStorage.getItem('wk_cookie'));
  const [privacyOpen, setPrivacyOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState(null);
  const [navScrolled, setNavScrolled] = useState(false);
  const [contactVisible, setContactVisible] = useState(false);
  const [heroVisible, setHeroVisible] = useState(true);
  const [finalCtaVisible, setFinalCtaVisible] = useState(false);

  const { pathname, hash } = useLocation();

  // Links like /#contact (e.g. from the blog) scroll to that section after the page renders
  useEffect(() => {
    if (!hash) return;
    const timer = setTimeout(() => document.getElementById(hash.slice(1))?.scrollIntoView({ behavior: 'smooth' }), 150);
    return () => clearTimeout(timer);
  }, [hash]);

  useEffect(() => {
    const handler = () => setNavScrolled(window.scrollY > 10);
    window.addEventListener('scroll', handler, { passive: true });
    return () => window.removeEventListener('scroll', handler);
  }, []);

  useEffect(() => {
    const el = document.getElementById('contact');
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => setContactVisible(entry.isIntersecting),
      { threshold: 0.1 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [pathname]);

  useEffect(() => {
    const hero = document.querySelector('main > div:first-child');
    if (!hero) return;
    const observer = new IntersectionObserver(
      ([entry]) => setHeroVisible(entry.isIntersecting),
      { threshold: 0.1 }
    );
    observer.observe(hero);
    return () => observer.disconnect();
  }, [pathname]);

  // Sledujeme viditeľnosť FinalCtaSection
  useEffect(() => {
    const el = document.getElementById('final-cta');
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => setFinalCtaVisible(entry.isIntersecting),
      { threshold: 0.1 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [pathname]);

  const t = T[lang];
  const pageMeta = page === 'home' ? null : PAGE_META[page][lang];
  const seo = pageMeta ? { title: pageMeta.title, description: pageMeta.description } : { title: t.seoTitle, description: t.seoDescription };
  const navigate = useNavigate();
  const currentCanonicalUrl = `https://www.webklienti.com${pathname}`;

  const scrollTo = (id) => {
    setMenuOpen(false);
    const el = document.getElementById(id);
    if (el) { el.scrollIntoView({ behavior: 'smooth' }); return; }
    if (id === 'contact') navigate('/kontakt');
  };

  const acceptCookies = () => { localStorage.setItem('wk_cookie', '1'); setCookieVisible(false); window.wkLoadGTM?.(); };
  const declineCookies = () => { localStorage.setItem('wk_cookie', '0'); setCookieVisible(false); };

  const handleSubmit = async () => {
    if (!form.name || !form.email || !form.phone || !form.package) {
      alert(lang === 'en' ? 'Please fill in name, email, phone and select a plan'
        : lang === 'cz' ? 'Vyplňte jméno, email, telefon a vyberte balíček'
        : 'Vyplňte meno, email, telefón a vyberte balík');
      return;
    }
    if (!form.consent) { setConsentError(true); return; }
    setConsentError(false);
    setFormStatus('loading');
    try {
      const data = await apiClient.createOrder({ ...form, lang });
      if (data.success) {
        setFormStatus('success');
        setForm(EMPTY_FORM);
        window.dataLayer = window.dataLayer || [];
        window.dataLayer.push({ event: 'form_submit_success', package: form.package });
      } else {
        console.error('Order failed:', data);
        setFormStatus('error');
      }
    } catch (err) {
      console.error('Order error:', err);
      setFormStatus('error');
    }
  };

  const handleSelectPackage = (pkg) => {
    setForm(p => ({ ...p, package: pkg }));
    setTimeout(() => scrollTo('contact'), 50);
  };

  const langBtn = (code) => ({
    background: lang === code ? '#FBBF24' : 'transparent',
    border: lang === code ? '1px solid #FBBF24' : '1px solid rgba(255,255,255,0.22)',
    color: lang === code ? '#0B1020' : '#E2E8F0',
    padding: '4px 10px', borderRadius: 8, fontSize: 12, fontWeight: 700,
    cursor: 'pointer', transition: 'all .15s', letterSpacing: 1,
  });

  return (
    <div style={{ fontFamily: "'Inter', -apple-system, sans-serif", background: C.bg, color: C.text, minHeight: '100vh' }}>
      <Helmet>
        <html lang={lang} />
        <title>{seo.title}</title>
        <meta name="description" content={seo.description} />
        <link rel="canonical" href={currentCanonicalUrl} />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta property="og:type" content="website" />
        <meta property="og:url" content={currentCanonicalUrl} />
        <meta property="og:title" content={seo.title} />
        <meta property="og:description" content={seo.description} />
        <meta property="og:image" content="https://www.webklienti.com/og-image.jpg" />
        <meta property="og:locale" content={lang === 'sk' ? 'sk_SK' : lang === 'cz' ? 'cs_CZ' : 'en_US'} />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={seo.title} />
        <meta name="twitter:description" content={seo.description} />
        <meta name="twitter:image" content="https://www.webklienti.com/og-image.jpg" />
        <script type="application/ld+json">{`{"@context":"https://schema.org","@type":"LocalBusiness","name":"WebKlienti","url":"https://www.webklienti.com","logo":"https://www.webklienti.com/logo.webp","image":"https://www.webklienti.com/og-image.jpg","telephone":"+421907890600","email":"info@webklienti.com","address":{"@type":"PostalAddress","streetAddress":"Ulica Mozartova 5652/12","addressLocality":"Trnava","postalCode":"917 08","addressCountry":"SK"},"areaServed":["SK","CZ"],"priceRange":"\u20ac\u20ac","openingHours":"Mo-Fr 09:00-18:00","sameAs":["https://www.facebook.com/profile.php?id=61588797397714","https://www.instagram.com/webklienti"]}`}</script>
      </Helmet>

      <style>{`
        * { box-sizing: border-box; margin: 0; padding: 0; }
        .market-tag-short { display: none; }
        @media (max-width: 768px) {
          .market-tag-full { display: none !important; }
          .market-tag-short { display: inline !important; }
          .market-tag { font-size: 11px !important; letter-spacing: 0.5px !important; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
          .desktop-nav { display: none !important; }
          .hamburger { display: flex !important; }
          .hero-grid { grid-template-columns: 1fr !important; }
          .hero-right { display: none !important; }
          .pricing-grid { grid-template-columns: 1fr !important; }
          .pricing-card-featured { transform: none !important; }
          .solution-grid { grid-template-columns: 1fr 1fr !important; }
          .problem-grid { grid-template-columns: 1fr !important; }
          .montwell-grid { grid-template-columns: 1fr !important; }
          .montwell-facts { grid-template-columns: 1fr 1fr !important; }
          .about-grid { grid-template-columns: 1fr !important; gap: 24px !important; text-align: center; }
          .sticky-cta { display: flex !important; }
          .footer-links { flex-direction: column !important; gap: 8px !important; }          
          .trust-bullets { justify-content: flex-start !important; }
          .intent-sub { display: none !important; }
        }
        @media (max-width: 480px) { .solution-grid { grid-template-columns: 1fr !important; } }
        .btn-primary { display: inline-flex; align-items: center; justify-content: center; height: 52px; padding: 0 26px; border-radius: 999px; background: #FBBF24; color: #0B1020; font-size: 16px; font-weight: 700; border: none; cursor: pointer; transition: all .15s; text-decoration: none; font-family: 'Inter', sans-serif; box-shadow: 0 10px 30px rgba(251,191,36,0.22); }
        .btn-primary:hover { background: #FCD34D; box-shadow: 0 12px 32px rgba(251,191,36,0.32); transform: translateY(-1px); }
        .btn-primary:active { transform: translateY(0); }
        .btn-primary:disabled { background: #FDE68A; opacity: 0.6; cursor: not-allowed; transform: none; }
        .btn-secondary { display: inline-flex; align-items: center; justify-content: center; height: 52px; padding: 0 24px; border-radius: 999px; background: #FFFFFF; color: #111827; font-size: 16px; font-weight: 600; border: 1px solid #E5E7EB; cursor: pointer; transition: all .15s; font-family: 'Inter', sans-serif; }
        .btn-secondary:hover { background: #F9FAFB; transform: translateY(-1px); }
        .btn-secondary:active { transform: translateY(0); }
        .nav-link { background: none; border: none; color: #CBD5E1; cursor: pointer; font-size: 15px; font-weight: 500; font-family: 'Inter', sans-serif; text-decoration: none; padding: 8px 12px; border-radius: 8px; transition: color .15s, background .15s; }
        .nav-link:hover, .nav-link[aria-current="page"] { color: #fff; background: rgba(255,255,255,0.08); }
        @media (min-width: 1680px) { .nav-links-center { position: absolute; left: 50%; transform: translateX(-50%); } }
        
        /* Из этой строки убрали принудительный flex-start, чтобы работал десктопный center */
        .card { background: #FFFFFF; border: 1px solid #E5E7EB; border-radius: 16px; padding: 24px; box-shadow: 0 1px 2px rgba(0,0,0,0.04); transition: all .2s; }
        .card:hover { transform: translateY(-2px); box-shadow: 0 10px 30px rgba(0,0,0,0.08); }
        .section-label { font-size: 13px; font-weight: 700; color: #B45309; text-transform: uppercase; letter-spacing: 1px; margin-bottom: 12px; }
        .faq-btn { background: none; border: none; cursor: pointer; font-family: 'Inter', sans-serif; }
        input, select, textarea { font-family: 'Inter', sans-serif; }
        input:focus, select:focus, textarea:focus { outline: none; border-color: #2563EB !important; box-shadow: 0 0 0 3px rgba(37,99,235,0.12); }
        input[type="checkbox"]:focus { outline: 2px solid #2563EB; outline-offset: 2px; }
        .nav-phone { display: flex; align-items: center; gap: 6px; color: #fff; text-decoration: none; font-size: 14px; font-weight: 600; transition: color .15s; }
        .nav-phone:hover { color: #FBBF24; }
      `}</style>

      {/* NAV */}
      <nav style={{ position: 'sticky', top: 0, zIndex: 100, background: 'rgba(11,16,32,0.86)', backdropFilter: 'blur(14px)', borderBottom: '1px solid rgba(255,255,255,0.10)', padding: '0 24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', height: 64, boxShadow: navScrolled ? '0 4px 20px rgba(0,0,0,0.35)' : 'none', transition: 'box-shadow .2s', gap: 12 }}>
        <Link to="/" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} style={{ display: 'flex', alignItems: 'center', gap: 10, textDecoration: 'none' }}>
          <img src={logoImg} alt="WebKlienti logo" width="36" height="36" style={{ height: 36, width: 36, objectFit: 'contain', borderRadius: '50%' }} />
          <span style={{ fontWeight: 800, fontSize: 18, color: '#fff', letterSpacing: -0.5 }}>Web<span style={{ color: '#FBBF24' }}>Klienti</span></span>
        </Link>
        <div style={{ display: 'flex', gap: 8, alignItems: 'center' }} className="desktop-nav nav-links-center">
          <Link to="/" className="nav-link" aria-current={pathname === '/' ? 'page' : undefined}>{HOME_LABEL[lang]}</Link>
          {NAV_PAGES.map(k => k === 'cennik' ? (
            <div key={k} className="nav-dd">
              <Link to={PAGE_META[k].route} className="nav-link nav-dd-btn" aria-haspopup="true" aria-current={pathname === PAGE_META[k].route ? 'page' : undefined}>{PAGE_META[k][lang].nav}<Chevron /></Link>
              <div className="nav-dd-menu"><div>
                {PRICE_SUB[lang].map(([to, label]) => <Link key={to} to={to} onClick={e => e.currentTarget.blur()}>{label}</Link>)}
              </div></div>
            </div>
          ) : (
            <Link key={k} to={PAGE_META[k].route} className="nav-link" aria-current={pathname === PAGE_META[k].route ? 'page' : undefined}>{PAGE_META[k][lang].nav}</Link>
          ))}
          {lang === 'sk' && <Link to="/blog" className="nav-link">Blog</Link>}
          <Link to="/kontakt" className="nav-link" aria-current={pathname === '/kontakt' ? 'page' : undefined}>{PAGE_META.kontakt[lang].nav}</Link>
        </div>
        <div style={{ display: 'flex', gap: 20, alignItems: 'center' }} className="desktop-nav">
          <a href="tel:+421907890600" className="nav-phone">
            <FaPhoneAlt size={12} style={{ color: '#FBBF24' }} /> +421 907 890 600
          </a>
          <div style={{ display: 'flex', gap: 4 }}>
            {['sk', 'cz', 'en'].map(code => (
              <button key={code} onClick={() => setLang(code)} style={langBtn(code)}>{code.toUpperCase()}</button>
            ))}
          </div>
          <button onClick={() => scrollTo('contact')} className="btn-primary" style={{ height: 40, fontSize: 14, padding: '0 18px' }}>{t.navCta}</button>
        </div>
        <button onClick={() => setMenuOpen(!menuOpen)} className="hamburger" aria-label="Menu" style={{ display: 'none', background: 'none', border: 'none', cursor: 'pointer', padding: 8, flexDirection: 'column', gap: 5 }}>
          <span style={{ display: 'block', width: 24, height: 2, background: menuOpen ? '#FBBF24' : '#fff', transition: 'all .3s', transform: menuOpen ? 'rotate(45deg) translate(5px, 5px)' : 'none' }} />
          <span style={{ display: 'block', width: 24, height: 2, background: menuOpen ? 'transparent' : '#fff', transition: 'all .3s' }} />
          <span style={{ display: 'block', width: 24, height: 2, background: menuOpen ? '#FBBF24' : '#fff', transition: 'all .3s', transform: menuOpen ? 'rotate(-45deg) translate(5px, -5px)' : 'none' }} />
        </button>
      </nav>

      {menuOpen && (
        <div style={{ position: 'fixed', top: 64, left: 0, right: 0, zIndex: 99, background: '#0B1020', padding: '20px 24px', display: 'flex', flexDirection: 'column', gap: 16, borderBottom: '1px solid rgba(255,255,255,0.10)' }}>
          {['home', ...NAV_PAGES, ...(lang === 'sk' ? ['blog'] : []), 'kontakt'].map(k => (
            <div key={k}>
              <Link to={k === 'home' ? '/' : k === 'blog' ? '/blog' : PAGE_META[k].route} onClick={() => setMenuOpen(false)} style={{ display: 'block', color: '#fff', textDecoration: 'none', fontSize: 18, fontWeight: 600, padding: '8px 0' }}>{k === 'home' ? HOME_LABEL[lang] : k === 'blog' ? 'Blog' : PAGE_META[k][lang].nav}</Link>
              {k === 'cennik' && PRICE_SUB[lang].map(([to, label]) => <Link key={to} to={to} onClick={() => setMenuOpen(false)} className="nav-sub">{label}</Link>)}
            </div>
          ))}
          <a href="tel:+421907890600" className="nav-phone" style={{ fontSize: 16, padding: '8px 0' }}>
            <FaPhoneAlt size={14} style={{ color: C.blue }} /> +421 907 890 600
          </a>
          <div style={{ display: 'flex', gap: 8, paddingTop: 4 }}>
            {['sk', 'cz', 'en'].map(code => (
              <button key={code} onClick={() => setLang(code)} style={langBtn(code)}>{code.toUpperCase()}</button>
            ))}
          </div>
          <button onClick={() => scrollTo('contact')} className="btn-primary" style={{ width: '100%', marginTop: 8 }}>{t.navCta}</button>
        </div>
      )}

      <main>
        {page === 'home' && (<>
          <HeroSection t={t} lang={lang} onCta={() => scrollTo('contact')} />
          <ResultsTicker lang={lang} />
          <CaseTeaser lang={lang} />
          <ProblemSection t={t} />
          <AgitationStrip t={t} />
          <SolutionSection t={t} lang={lang} onCta={() => scrollTo('contact')} />
          <PricingSection t={t} onSelectPackage={handleSelectPackage} home />
          <AboutTeaser lang={lang} />
          <FAQSection t={t} openFaq={openFaq} setOpenFaq={setOpenFaq} />
        </>)}
        {pageMeta && <PageHeader meta={pageMeta} lang={lang} t={t} page={page} onCta={() => scrollTo('contact')} />}
        {page === 'cennik' && (<>
          <PricingSection t={t} onSelectPackage={handleSelectPackage} />
          <RiskSection t={t} />
          <FAQSection t={t} openFaq={openFaq} setOpenFaq={setOpenFaq} />
        </>)}
        {page === 'referencie' && <CaseStudySection t={t} lang={lang} />}
        {page === 'o-nas' && <AboutSection lang={lang} />}
        {page !== 'kontakt' && (
          <div id="final-cta">
            <FinalCtaSection t={t} onCta={() => scrollTo('contact')} />
          </div>
        )}
        {page === 'kontakt' && (
          <ContactSection
            t={t} lang={lang}
            form={form} setForm={setForm}
            formStatus={formStatus} setFormStatus={setFormStatus}
            consentError={consentError} setConsentError={setConsentError}
            onSubmit={handleSubmit}
          />
        )}
      </main>

     {/* Sticky CTA skryté v hero, kontaktoch, final CTA a pätičke */}
      <div className="sticky-cta" style={{ 
        display: 'none', 
        position: 'fixed', 
        bottom: 0, 
        left: 0, 
        right: 0, 
        zIndex: 998, 
        background: C.white, 
        borderTop: `1px solid ${C.border}`, 
        padding: '12px 16px 20px', 
        boxShadow: '0 -4px 20px rgba(0,0,0,0.08)', 
        visibility: (heroVisible || contactVisible || finalCtaVisible || (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 100)) ? 'hidden' : 'visible', 
        opacity: (heroVisible || contactVisible || finalCtaVisible || (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 100)) ? 0 : 1, 
        transition: 'opacity .2s, visibility .2s' 
      }}>
        <button onClick={() => scrollTo('contact')} className="btn-primary" style={{ width: '100%', fontSize: 15 }}>{t.stickyCtaBtn}</button>
      </div>

      {/* FOOTER */}
      <footer id="footer" style={{ background: C.dark, color: 'rgba(255,255,255,0.7)', textAlign: 'center', padding: '48px 24px', fontSize: 14 }}>
        <img src={logoImg} alt="WebKlienti logo" width="36" height="36" style={{ height: 36, width: 36, objectFit: 'contain', marginBottom: 16, borderRadius: '50%' }} />
        <div role="navigation" aria-label="Pätička" className="footer-links" style={{ display: 'flex', gap: 24, justifyContent: 'center', marginBottom: 16, flexWrap: 'wrap' }}>
          <Link to="/" style={{ color: 'rgba(255,255,255,0.8)', textDecoration: 'none', fontWeight: 600 }}>{HOME_LABEL[lang]}</Link>
          {[...NAV_PAGES, 'kontakt'].map(k => (
            <Link key={k} to={PAGE_META[k].route} style={{ color: 'rgba(255,255,255,0.8)', textDecoration: 'none', fontWeight: 600 }}>{PAGE_META[k][lang].nav}</Link>
          ))}
          {lang === 'sk' && <Link to="/blog" style={{ color: 'rgba(255,255,255,0.8)', textDecoration: 'none', fontWeight: 600 }}>Blog</Link>}
        </div>
        <div className="footer-links" style={{ display: 'flex', gap: 24, justifyContent: 'center', marginBottom: 16, flexWrap: 'wrap' }}>
          <a href="mailto:info@webklienti.com" style={{ color: 'rgba(255,255,255,0.6)', textDecoration: 'none' }}>info@webklienti.com</a>
          <a href="tel:+421907890600" style={{ color: 'rgba(255,255,255,0.6)', textDecoration: 'none' }}>+421 907 890 600</a>
          <span>webklienti.com</span>
        </div>
        <div style={{ display: 'flex', gap: 12, justifyContent: 'center', marginBottom: 20 }}>
          <a href="https://wa.me/421907890600" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp" style={{ width: 44, height: 44, background: '#25D366', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontSize: 20, textDecoration: 'none' }}><FaWhatsapp /></a>
          <a href="https://www.facebook.com/profile.php?id=61588797397714" target="_blank" rel="noopener noreferrer" aria-label="Facebook" style={{ width: 44, height: 44, background: '#1877F2', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontSize: 18, textDecoration: 'none' }}><FaFacebookF /></a>
          <a href="https://www.instagram.com/webklienti" target="_blank" rel="noopener noreferrer" aria-label="Instagram" style={{ width: 44, height: 44, background: 'linear-gradient(45deg, #f09433, #e6683c, #dc2743, #cc2366, #bc1888)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontSize: 18, textDecoration: 'none' }}><FaInstagram /></a>
        </div>
        <p style={{ marginBottom: 12, fontSize: 13, color: 'rgba(255,255,255,0.6)' }}>
          Ing. A. Sheben - WebKlienti &bull; IČO: 56360495 &bull; DIČ: 1087134598 &bull; Mozartova 12, Trnava, Slovensko
        </p>
        <p style={{ marginBottom: 8 }}>{t.footerRights}</p>
        <p style={{ fontSize: 13, color: 'rgba(255,255,255,0.6)', fontStyle: 'italic' }}>{t.statNote}</p>
        <div style={{ marginTop: 32, paddingTop: 32, borderTop: '1px solid rgba(255,255,255,0.1)' }}>
          <button onClick={() => scrollTo('contact')} className="btn-primary" style={{ fontSize: 15 }}>
            {t.heroCta}
          </button>
        </div>
      </footer>

      {/* COOKIE BANNER */}
      {cookieVisible && (
        <div role="dialog" aria-label="Cookie súhlas" aria-modal="false" style={{ position: 'fixed', bottom: 0, left: 0, right: 0, zIndex: 9999, background: C.dark, borderTop: `1px solid rgba(255,255,255,0.08)`, padding: '16px 24px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 12 }}>
          <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: 14, margin: 0, flex: 1 }}>
            🍪 {t.cookieMsg}{' '}
            <button onClick={() => setPrivacyOpen(true)} style={{ background: 'none', border: 'none', color: '#93C5FD', cursor: 'pointer', fontSize: 14, textDecoration: 'underline', padding: 0, fontFamily: 'Inter, sans-serif' }}>{t.privacyLink}</button>
          </p>
          <div style={{ display: 'flex', gap: 8 }}>
            <button onClick={declineCookies} className="btn-secondary" style={{ height: 40, fontSize: 13, padding: '0 16px', background: 'transparent', border: '1px solid rgba(255,255,255,0.2)', color: 'rgba(255,255,255,0.6)' }}>{t.cookieDecline}</button>
            <button onClick={acceptCookies} className="btn-primary" style={{ height: 40, fontSize: 13, padding: '0 18px' }}>{t.cookieAccept}</button>
          </div>
        </div>
      )}

      {/* PRIVACY MODAL */}
      {privacyOpen && (
        <div role="dialog" aria-modal="true" style={{ position: 'fixed', inset: 0, zIndex: 10000, background: 'rgba(0,0,0,0.6)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 16 }}>
          <div style={{ background: C.white, borderRadius: 16, padding: '36px 28px', maxWidth: 580, width: '100%', maxHeight: '85vh', overflowY: 'auto', position: 'relative' }}>
            <button onClick={() => setPrivacyOpen(false)} style={{ position: 'absolute', top: 16, right: 16, background: 'none', border: 'none', fontSize: 22, cursor: 'pointer', color: C.textSub, fontFamily: 'Inter, sans-serif' }}>✕</button>
            <h2 style={{ fontWeight: 700, fontSize: 20, marginBottom: 20 }}>{t.privacyTitle}</h2>
            <pre style={{ whiteSpace: 'pre-wrap', fontSize: 14, lineHeight: 1.7, color: C.textSub, fontFamily: 'inherit' }}>{t.privacyContent}</pre>
          </div>
        </div>
      )}
    </div>
  );
}

export default function App() {
  return (
    <>
      <ScrollToTop />
      <Suspense fallback={null}>
        <Routes>
          <Route path="/" element={<SitePage page="home" />} />
          <Route path="/cennik" element={<SitePage page="cennik" />} />
          <Route path="/portfolio" element={<SitePage page="referencie" />} />
          <Route path="/referencie" element={<Navigate to="/portfolio" replace />} />
          <Route path="/o-nas" element={<SitePage page="o-nas" />} />
          <Route path="/kontakt" element={<SitePage page="kontakt" />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/blog/:slug" element={<BlogPost />} />
          <Route path="/privacy" element={<Privacy />} />
          <Route path="/web-249" element={<Web149 />} />
          <Route path="/web-149" element={<Navigate to="/web-249" replace />} />
          <Route path="/web-299" element={<Navigate to="/web-249" replace />} />
        </Routes>
      </Suspense>
    </>
  );
}
