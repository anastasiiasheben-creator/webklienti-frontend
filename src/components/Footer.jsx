import { Link } from 'react-router-dom';
import { FaWhatsapp, FaFacebookF, FaInstagram, FaPhoneAlt, FaEnvelope, FaMapMarkerAlt } from 'react-icons/fa';
import logoImg from '../assets/logo.webp';

// Spoločná pätička pre všetky stránky (hlavné stránky aj blog/GDPR).
// links = [{ to, label }] – položky menu v jazyku stránky.
const L = {
  sk: { tagline: 'Profesionálny webdizajn zameraný na výsledky', note: 'Každý projekt staviame od prvej línie kódu – žiadne pomalé, kupované šablóny.', pages: 'Stránky', services: 'Služby', contact: 'Kontakt', webs: 'Webstránky', eshops: 'E-shopy', portfolio: 'Landing page od 249 €', free: 'Návrh zdarma', cta: 'Získať návrh zdarma', country: 'Slovensko', privacy: 'Ochrana osobných údajov', foot: 'Pätička', open: 'Prijímame nové projekty' },
  cz: { tagline: 'Profesionální webdesign zaměřený na výsledky', note: 'Každý projekt stavíme od první linie kódu – žádné pomalé, kupované šablony.', pages: 'Stránky', services: 'Služby', contact: 'Kontakt', webs: 'Webové stránky', eshops: 'E-shopy', portfolio: 'Landing page od 249 €', free: 'Návrh zdarma', cta: 'Získat návrh zdarma', country: 'Slovensko', privacy: 'Ochrana osobních údajů', foot: 'Patička', open: 'Přijímáme nové projekty' },
  en: { tagline: 'Professional web design focused on results', note: 'Every project is hand-coded from line one – no slow, bought themes.', pages: 'Pages', services: 'Services', contact: 'Contact', webs: 'Websites', eshops: 'E-shops', portfolio: 'Landing page from €249', free: 'Free proposal', cta: 'Get a free proposal', country: 'Slovakia', privacy: 'Privacy policy', foot: 'Footer', open: 'Taking on new projects' },
};

export default function Footer({ lang = 'sk', links }) {
  const t = L[lang] || L.sk;
  return (
    <footer id="footer" className="sf">
      <div className="sf-wrap">
        <div className="sf-grid">
          <div className="sf-brand">
            <Link to="/" className="sf-logo">
              <img src={logoImg} alt="WebKlienti logo" width="40" height="40" loading="lazy" />
              <span>Web<b>Klienti</b></span>
            </Link>
            <p className="sf-tag">{t.tagline}</p>
            <p className="sf-note">{t.note}</p>
            <div className="sf-social">
              <a href="https://wa.me/421907890600" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp" className="sf-wa"><FaWhatsapp /></a>
              <a href="https://www.facebook.com/profile.php?id=61588797397714" target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="sf-fb"><FaFacebookF /></a>
              <a href="https://www.instagram.com/webklienti" target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="sf-ig"><FaInstagram /></a>
            </div>
            <p className="sf-open"><i aria-hidden="true" />{t.open}</p>
          </div>

          <div className="sf-col" role="navigation" aria-label={t.foot}>
            <h3>{t.pages}</h3>
            {links.map((l) => <Link key={l.to} to={l.to}>{l.label}</Link>)}
          </div>

          <div className="sf-col" role="navigation" aria-label={t.services}>
            <h3>{t.services}</h3>
            <Link to="/cennik#weby">{t.webs}</Link>
            <Link to="/cennik#eshopy">{t.eshops}</Link>
            <Link to="/web-249">{t.portfolio}</Link>
            <Link to="/kontakt">{t.free}</Link>
          </div>

          <div className="sf-col sf-contact">
            <h3>{t.contact}</h3>
            <a href="tel:+421907890600"><FaPhoneAlt aria-hidden="true" />+421 907 890 600</a>
            <a href="mailto:info@webklienti.com"><FaEnvelope aria-hidden="true" />info@webklienti.com</a>
            <span><FaMapMarkerAlt aria-hidden="true" />Mozartova 12, Trnava</span>
            <Link to="/kontakt" className="btn-primary sf-cta">{t.cta} →</Link>
          </div>
        </div>

        <div className="sf-bottom">
          <p>© {new Date().getFullYear()} WebKlienti · Ing. A. Sheben · IČO: 56360495 · DIČ: 1087134598 · {t.country}</p>
          <Link to="/privacy">{t.privacy}</Link>
        </div>
      </div>
    </footer>
  );
}
