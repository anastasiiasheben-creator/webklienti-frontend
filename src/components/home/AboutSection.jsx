import logoImg from '../../assets/logo.webp';
import { Link } from 'react-router-dom';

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
      'Predtým som 12 rokov pôsobila v obchode a manažmente v sektore B2B aj B2C: viedla som dopravnú firmu na Slovensku, získavala zákazníkov od nuly, budovala obchodné siete a robila marketing vrátane Instagramu. Viem teda, čo zákazník na webe hľadá a čo ho presvedčí, aby vám zavolal.',
      'Pri každom projekte komunikujete priamo so mnou – po slovensky, anglicky alebo rusky. Web dostanete hotový, s mobilnou verziou a základným SEO, a je váš – bez mesačných poplatkov za platformu.',
    ],
    stats: [['12', 'rokov v obchode B2B aj B2C'], ['2021', 'od tohto roku softvérová inžinierka'], ['Ing. + MBA', 'vývoj softvéru a manažment']],
    checks: [['Kód, nie šablóny', 'rýchly a bezpečný web od prvého riadku.'], ['Rozumiem obchodu', 'viem, čo zákazníka presvedčí zavolať.'], ['Priamy kontakt', 'komunikujete so mnou, bez sprostredkovateľov.']],
    points: ['Píšem kód, nie šablóny', 'Rozumiem obchodu', 'Komunikujete priamo so mnou'],
    facts: ['Ing. – vývoj softvéru', 'MBA – Master of Business Administration', 'Softvérová inžinierka od roku 2021', '12 rokov v obchode – B2B aj B2C'],
    alt: 'Ing. Anastasiia Sheben – WebKlienti',
    journey: [
      { title: 'Obchod a manažment B2B/B2C', desc: '12 rokov — vedenie dopravnej firmy, budovanie obchodných sietí, marketing.' },
      { title: 'Softvérová inžinierka', desc: 'Od roku 2021 — vývoj webových aplikácií a databáz.' },
      { title: 'WebKlienti · Trnava', desc: 'Priamy kontakt, vlastný kód. Komunikujeme SK · EN · RU.' },
    ],
    ctaLabel: 'Napíšte mi →',
  },
  cz: {
    label: 'O nás',
    title: 'Programátorka s obchodním myšlením',
    paragraphs: [
      'Jmenuji se Anastasiia Sheben a WebKlienti jsem založila v Trnavě, aby i živnostníci a malé firmy měli web, který jim skutečně přivádí zákazníky – ne jen hezký obrázek na internetu.',
      'Jsem inženýrka v oboru vývoje softwaru a od roku 2021 pracuji jako softwarová inženýrka: vyvíjím webové aplikace a databáze. Každý web proto stavím od prvního řádku kódu – rychlý, bezpečný a bez kupovaných šablon.',
      'Předtím jsem 12 let působila v obchodu a managementu v sektoru B2B i B2C: vedla jsem dopravní firmu na Slovensku, získávala zákazníky od nuly, budovala obchodní sítě a dělala marketing včetně Instagramu. Vím tedy, co zákazník na webu hledá a co ho přesvědčí, aby vám zavolal.',
      'U každého projektu komunikujete přímo se mnou. Web dostanete hotový, s mobilní verzí a základním SEO, a je váš – bez měsíčních poplatků za platformu.',
    ],
    stats: [['12', 'let v obchodu B2B i B2C'], ['2021', 'od tohoto roku softwarová inženýrka'], ['Ing. + MBA', 'vývoj softwaru a management']],
    checks: [['Kód, ne šablony', 'rychlý a bezpečný web od prvního řádku.'], ['Rozumím obchodu', 'vím, co zákazníka přesvědčí zavolat.'], ['Přímý kontakt', 'komunikujete se mnou, bez prostředníků.']],
    points: ['Píšu kód, ne šablony', 'Rozumím obchodu', 'Komunikujete přímo se mnou'],
    facts: ['Ing. – vývoj softwaru', 'MBA – Master of Business Administration', 'Softwarová inženýrka od roku 2021', '12 let v obchodu – B2B i B2C'],
    alt: 'Ing. Anastasiia Sheben – WebKlienti',
    journey: [
      { title: 'Obchod a management B2B/B2C', desc: '12 let — vedení dopravní firmy, budování obchodních sítí, marketing.' },
      { title: 'Softwarová inženýrka', desc: 'Od roku 2021 — vývoj webových aplikací a databází.' },
      { title: 'WebKlienti · Trnava', desc: 'Přímý kontakt, vlastní kód. Komunikujeme SK · EN · RU.' },
    ],
    ctaLabel: 'Napište mi →',
  },
  en: {
    label: 'About',
    title: 'A developer with a business mindset',
    paragraphs: [
      'My name is Anastasiia Sheben. I founded WebKlienti in Trnava, Slovakia, so that sole traders and small businesses get a website that actually brings them customers – not just a nice picture on the internet.',
      'I am a software engineer by degree and have worked as a software engineer since 2021, building web applications and databases. That is why I build every website from the first line of code – fast, secure and without purchased templates.',
      'Before that I spent 12 years in sales and management in B2B and B2C: I managed a transport company in Slovakia, won customers from scratch, built sales networks and did marketing including Instagram. So I know what customers look for on a website and what convinces them to call you.',
      'On every project you talk directly to me – in Slovak, English or Russian. You get a finished website with a mobile version and basic SEO, and it is yours – no monthly platform fees.',
    ],
    stats: [['12', 'years in B2B and B2C sales'], ['2021', 'software engineer since'], ['MSc + MBA', 'software development and management']],
    checks: [['Code, not templates', 'a fast, secure website from the first line.'], ['I understand business', 'I know what makes a customer call you.'], ['Direct contact', 'you talk to me, no middlemen.']],
    points: ['I write code, not templates', 'I understand business', 'You talk directly to me'],
    facts: ['MSc – software development', 'MBA – Master of Business Administration', 'Software engineer since 2021', '12 years in sales – B2B and B2C'],
    alt: 'Ing. Anastasiia Sheben – WebKlienti',
    journey: [
      { title: 'Sales and management B2B/B2C', desc: '12 years — running a transport company, building sales networks, marketing.' },
      { title: 'Software engineer', desc: 'Since 2021 — building web applications and databases.' },
      { title: 'WebKlienti · Trnava', desc: 'Direct contact, custom code. We communicate in SK · EN · RU.' },
    ],
    ctaLabel: 'Write to me →',
  },
};

// Rozloženie: 'cisla' = číslované body (ako Montwell), 'stlpce' = text + čísla (ako iMajstri), 'vlastny' = profil-karta + taймлайн
const LAYOUT = 'vlastny';

function AboutVlastny({ t }) {
  return (
    <div id="about" className="sec-dark about-dark av-section">
      <div className="av-grid">

        {/* LEFT — profile card */}
        <aside className="av-card" aria-label="Profil">
          <div className="av-photo-wrap">
            <div className="av-photo-ring" aria-hidden="true">
              <img
                src={PHOTO || logoImg}
                alt={t.alt}
                width="72"
                height="72"
                loading="lazy"
                className={PHOTO ? 'is-photo av-photo-img' : 'is-logo av-photo-img'}
              />
            </div>
          </div>
          <p className="av-card-name">Ing. Anastasiia Sheben, MBA</p>
          <p className="av-card-role">{t.facts[2].replace(/ od roku 2021| since 2021/, '')} · WebKlienti</p>
          <ul className="av-card-facts">
            {t.facts.slice(0, 2).map((f) => <li key={f}><span aria-hidden="true">✓</span>{f}</li>)}
          </ul>
          <div className="av-langs" aria-label="Jazyky">
            <span className="av-chip">SK</span>
            <span className="av-chip">EN</span>
            <span className="av-chip">RU</span>
          </div>
          <p className="av-card-ico">IČO 56360495 · Mozartova 12, Trnava</p>
        </aside>

        {/* RIGHT — timeline + pitch */}
        <div className="av-content">
          <p className="section-label">{t.label}</p>
          <h2 className="about-h2 av-h2">{t.title}</h2>
          <span className="about-rule" aria-hidden="true" />

          <ol className="av-journey" aria-label="Kariérna cesta">
            {t.journey.map((node, i) => (
              <li key={node.title} className="av-journey-item">
                <span className="av-journey-num" aria-hidden="true">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <div className="av-journey-body">
                  <span className="av-journey-title">{node.title}</span>
                  <span className="av-journey-desc">{node.desc}</span>
                </div>
              </li>
            ))}
          </ol>

          <p className="av-lead">{t.paragraphs[0]}</p>

          <Link to="/kontakt" className="btn-primary av-cta">{t.ctaLabel}</Link>
        </div>

      </div>
    </div>
  );
}

function AboutColumns({ t }) {
  return (
    <div id="about" className="sec-dark about-dark">
      <div className="about-cols">
        <div>
          <p className="section-label">{t.label}</p>
          <h2 className="about-h2">{t.title}</h2>
          <span className="about-rule" aria-hidden="true" />
          {t.paragraphs.slice(0, 3).map((p, i) => <p key={i} className="about-par">{p}</p>)}
          <p className="about-ico">IČO: 56360495 · Mozartova 12, Trnava</p>
        </div>
        <div>
          <div className="about-person">
            <div className="about-photo sm"><img src={PHOTO || logoImg} alt={t.alt} width="96" height="96" loading="lazy" className={PHOTO ? 'is-photo' : 'is-logo'} /></div>
            <div><b>Ing. Anastasiia Sheben, MBA</b><span>WebKlienti · Trnava</span></div>
          </div>
          <div className="about-stats">
            {t.stats.map(([n, l]) => <div key={l}><b>{n}</b><span>{l}</span></div>)}
          </div>
          <ul className="about-checks">
            {t.checks.map(([h, d]) => <li key={h}><span aria-hidden="true">✓</span><p><b>{h}</b> — {d}</p></li>)}
          </ul>
        </div>
      </div>
    </div>
  );
}

export default function AboutSection({ lang }) {
  const t = TEXT[lang] || TEXT.sk;
  if (LAYOUT === 'vlastny') return <AboutVlastny t={t} />;
  if (LAYOUT === 'stlpce') return <AboutColumns t={t} />;
  const [intro, ...rest] = t.paragraphs;
  return (
    <div id="about" className="sec-dark about-dark">
      <div className="about-wrap">
        <div className="about-top">
          <div className="about-photo">
            <img
              src={PHOTO || logoImg}
              alt={t.alt}
              width="220"
              height="220"
              loading="lazy"
              className={PHOTO ? 'is-photo' : 'is-logo'}
            />
          </div>
          <div>
            <p className="section-label">{t.label}</p>
            <h2 className="about-h2">{t.title}</h2>
            <span className="about-rule" aria-hidden="true" />
            <p className="about-intro">{intro}</p>
          </div>
        </div>
        <ol className="about-points">
          {rest.map((p, i) => (
            <li key={i}>
              <span className="about-num" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
              <div>
                <h3>{t.points[i]}</h3>
                <p>{p}</p>
              </div>
            </li>
          ))}
        </ol>
        <ul className="about-facts">
          {t.facts.map((f) => <li key={f}><span aria-hidden="true">✓</span>{f}</li>)}
        </ul>
        <p className="about-ico">IČO: 56360495 · Mozartova 12, Trnava</p>
      </div>
    </div>
  );
}
