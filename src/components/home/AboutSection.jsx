import { C } from '../../lib/constants';
import logoImg from '../../assets/logo.webp';

// Fotka: keď bude pripravená, vložte súbor do src/assets/ (napr. foto-o-nas.webp),
// odkomentujte import nižšie a nastavte PHOTO = photoImg. Dovtedy sa zobrazí logo.
// import photoImg from '../../assets/foto-o-nas.webp';
const PHOTO = null;

const TEXT = {
  sk: {
    label: 'O nás',
    title: 'Kto stojí za WebKlienti',
    paragraphs: [
      'Za WebKlienti stojí Ing. A. Sheben z Trnavy. Robím weby pre živnostníkov a malé firmy na Slovensku – rýchlo, za jasnú cenu a tak, aby vás zákazníci našli na Google.',
      'Pri každom projekte komunikujete priamo so mnou, nie s obchodníkom. Web dostanete hotový, s mobilnou verziou a základným SEO, a je váš – bez mesačných poplatkov za platformu.',
    ],
    alt: 'Ing. A. Sheben – WebKlienti',
  },
  cz: {
    label: 'O nás',
    title: 'Kdo stojí za WebKlienti',
    paragraphs: [
      'Za WebKlienti stojí Ing. A. Sheben z Trnavy. Dělám weby pro živnostníky a malé firmy – rychle, za jasnou cenu a tak, aby vás zákazníci našli na Googlu.',
      'U každého projektu komunikujete přímo se mnou, ne s obchodníkem. Web dostanete hotový, s mobilní verzí a základním SEO, a je váš – bez měsíčních poplatků za platformu.',
    ],
    alt: 'Ing. A. Sheben – WebKlienti',
  },
  en: {
    label: 'About',
    title: 'Who is behind WebKlienti',
    paragraphs: [
      'WebKlienti is run by Ing. A. Sheben from Trnava, Slovakia. I build websites for sole traders and small businesses – fast, for a clear price, and so that customers can find you on Google.',
      'On every project you talk directly to me, not to a salesperson. You get a finished website with a mobile version and basic SEO, and it is yours – no monthly platform fees.',
    ],
    alt: 'Ing. A. Sheben – WebKlienti',
  },
};

export default function AboutSection({ lang }) {
  const t = TEXT[lang] || TEXT.sk;
  return (
    <div id="about" style={{ background: C.white, padding: '96px 40px', borderBottom: `1px solid ${C.border}` }}>
      <div className="about-grid" style={{ maxWidth: 960, margin: '0 auto', display: 'grid', gridTemplateColumns: '220px 1fr', gap: 48, alignItems: 'center' }}>
        <div style={{ width: 220, height: 220, borderRadius: '50%', overflow: 'hidden', background: C.bg, border: `1px solid ${C.border}`, display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto' }}>
          <img
            src={PHOTO || logoImg}
            alt={t.alt}
            width="220"
            height="220"
            loading="lazy"
            style={PHOTO ? { width: '100%', height: '100%', objectFit: 'cover' } : { width: 120, height: 120, objectFit: 'contain', borderRadius: '50%' }}
          />
        </div>
        <div>
          <p className="section-label">{t.label}</p>
          <h2 style={{ fontSize: 'clamp(22px, 4vw, 36px)', fontWeight: 700, letterSpacing: '-0.01em', marginBottom: 16 }}>{t.title}</h2>
          {t.paragraphs.map((p, i) => (
            <p key={i} style={{ fontSize: 'clamp(15px, 2vw, 17px)', lineHeight: 1.7, color: C.textSub, marginBottom: 12 }}>{p}</p>
          ))}
          <p style={{ fontSize: 14, color: C.textSub, marginTop: 16 }}>IČO: 56360495 · Mozartova 12, Trnava</p>
        </div>
      </div>
    </div>
  );
}
