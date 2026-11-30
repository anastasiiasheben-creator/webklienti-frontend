import { C } from '../../lib/constants';
import logoImg from '../../assets/logo.webp';

// Fotka: keď bude pripravená, vložte súbor do src/assets/ (napr. foto-o-nas.webp),
// odkomentujte import nižšie a nastavte PHOTO = photoImg. Dovtedy sa zobrazí logo.
// import photoImg from '../../assets/foto-o-nas.webp';
const PHOTO = null;

const TEXT = {
  sk: {
    label: 'O nás',
    title: 'Programátorka s obchodným myslením',
    paragraphs: [
      'Volám sa Anastasiia Sheben a WebKlienti som založila v Trnave, aby aj živnostníci a malé firmy mali web, ktorý im reálne prináša zákazníkov – nie len pekný obrázok na internete.',
      'Som inžinierka v odbore vývoj softvéru a od roku 2021 pracujem ako softvérová inžinierka: vyvíjam webové aplikácie a databázy. Každý web preto staviam od prvého riadku kódu – rýchly, bezpečný a bez kupovaných šablón.',
      'Predtým som 12 rokov pôsobila v obchode a manažmente: 9 rokov som podnikala vo vlastnej s.r.o. v zahraničí (najmä B2B, čiastočne B2C), viedla som dopravnú firmu na Slovensku, získavala zákazníkov od nuly, budovala obchodné siete a robila marketing vrátane Instagramu. Viem teda, čo zákazník na webe hľadá a čo ho presvedčí, aby vám zavolal.',
      'Pri každom projekte komunikujete priamo so mnou – po slovensky, anglicky alebo rusky. Web dostanete hotový, s mobilnou verziou a základným SEO, a je váš – bez mesačných poplatkov za platformu.',
    ],
    facts: ['Ing. – vývoj softvéru', 'MBA – Master of Business Administration', 'Softvérová inžinierka od roku 2021', '12 rokov v obchode, z toho 9 rokov vlastná firma'],
    alt: 'Ing. Anastasiia Sheben – WebKlienti',
  },
  cz: {
    label: 'O nás',
    title: 'Programátorka s obchodním myšlením',
    paragraphs: [
      'Jmenuji se Anastasiia Sheben a WebKlienti jsem založila v Trnavě, aby i živnostníci a malé firmy měli web, který jim skutečně přivádí zákazníky – ne jen hezký obrázek na internetu.',
      'Jsem inženýrka v oboru vývoje softwaru a od roku 2021 pracuji jako softwarová inženýrka: vyvíjím webové aplikace a databáze. Každý web proto stavím od prvního řádku kódu – rychlý, bezpečný a bez kupovaných šablon.',
      'Předtím jsem 12 let působila v obchodu a managementu: 9 let jsem podnikala ve vlastní s.r.o. v zahraničí (hlavně B2B, částečně B2C), vedla jsem dopravní firmu na Slovensku, získávala zákazníky od nuly, budovala obchodní sítě a dělala marketing včetně Instagramu. Vím tedy, co zákazník na webu hledá a co ho přesvědčí, aby vám zavolal.',
      'U každého projektu komunikujete přímo se mnou. Web dostanete hotový, s mobilní verzí a základním SEO, a je váš – bez měsíčních poplatků za platformu.',
    ],
    facts: ['Ing. – vývoj softwaru', 'MBA – Master of Business Administration', 'Softwarová inženýrka od roku 2021', '12 let v obchodu, z toho 9 let vlastní firma'],
    alt: 'Ing. Anastasiia Sheben – WebKlienti',
  },
  en: {
    label: 'About',
    title: 'A developer with a business mindset',
    paragraphs: [
      'My name is Anastasiia Sheben. I founded WebKlienti in Trnava, Slovakia, so that sole traders and small businesses get a website that actually brings them customers – not just a nice picture on the internet.',
      'I am a software engineer by degree and have worked as a software engineer since 2021, building web applications and databases. That is why I build every website from the first line of code – fast, secure and without purchased templates.',
      'Before that I spent 12 years in sales and management: for 9 years I ran my own company abroad (mainly B2B, partly B2C), I managed a transport company in Slovakia, won customers from scratch, built sales networks and did marketing including Instagram. So I know what customers look for on a website and what convinces them to call you.',
      'On every project you talk directly to me – in Slovak, English or Russian. You get a finished website with a mobile version and basic SEO, and it is yours – no monthly platform fees.',
    ],
    facts: ['MSc – software development', 'MBA – Master of Business Administration', 'Software engineer since 2021', '12 years in business, 9 with my own company'],
    alt: 'Ing. Anastasiia Sheben – WebKlienti',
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
          <ul style={{ listStyle: 'none', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 10, margin: '20px 0 16px', textAlign: 'left' }}>
            {t.facts.map((f) => (
              <li key={f} style={{ fontSize: 14, fontWeight: 600, color: C.text, background: C.bg, border: `1px solid ${C.border}`, borderRadius: 10, padding: '10px 14px', display: 'flex', gap: 8 }}>
                <span style={{ color: C.greenText }}>✓</span>{f}
              </li>
            ))}
          </ul>
          <p style={{ fontSize: 14, color: C.textSub, marginTop: 16 }}>IČO: 56360495 · Mozartova 12, Trnava</p>
        </div>
      </div>
    </div>
  );
}
