import { Link } from 'react-router-dom';
import montwellImg from '../../assets/montwell-preview-sm.webp';
import photoImg from '../../assets/foto-o-nas.webp';

// Krátke upútavky na úvodnej stránke (DESIGN-005): plný obsah je na /portfolio a /o-nas.
// Čísla Montwell: Google Search Console 27. 6. – 28. 11. 2026 (records/SC-MONTWELL).
const TXT = {
  sk: {
    caseLabel: 'Portfólio', caseH: 'Reálny výsledok: Montwell.sk',
    caseP: 'Za 5 mesiacov bez reklamy: 822 zobrazení a 93 kliknutí z Google.', caseCta: 'Pozrieť celý príbeh →',
    aboutLabel: 'O nás', aboutH: 'Programátorka s obchodným myslením',
    aboutP: 'Ing. Anastasiia Sheben, MBA – 12 rokov v obchode B2B aj B2C, od roku 2021 softvérová inžinierka. Komunikujete priamo so mnou po slovensky, anglicky alebo rusky.', aboutCta: 'Viac o nás →',
  },
  cz: {
    caseLabel: 'Portfolio', caseH: 'Skutečný výsledek: Montwell.sk',
    caseP: 'Za 5 měsíců bez reklamy: 822 zobrazení a 93 kliknutí z Googlu.', caseCta: 'Zobrazit celý příběh →',
    aboutLabel: 'O nás', aboutH: 'Programátorka s obchodním myšlením',
    aboutP: 'Ing. Anastasiia Sheben, MBA – 12 let v obchodu B2B i B2C, od roku 2021 softwarová inženýrka. Komunikujete přímo se mnou.', aboutCta: 'Více o nás →',
  },
  en: {
    caseLabel: 'Portfolio', caseH: 'A real result: Montwell.sk',
    caseP: 'In 5 months without ads: 822 impressions and 93 clicks from Google.', caseCta: 'See the full story →',
    aboutLabel: 'About us', aboutH: 'A developer with a business mindset',
    aboutP: 'Ing. Anastasiia Sheben, MBA – 12 years in B2B and B2C sales, software engineer since 2021. You talk directly to me in Slovak, English or Russian.', aboutCta: 'More about us →',
  },
};

export function CaseTeaser({ lang }) {
  const t = TXT[lang] || TXT.sk;
  return (
    <div className="ht-sec ht-light">
      <div className="ht-sec-inner">
      <Link to="/portfolio" className="ht-case">
        <img src={montwellImg} alt="Montwell.sk – webstránka" width="320" height="200" loading="lazy" />
        <div>
          <p className="section-label">{t.caseLabel}</p>
          <h2>{t.caseH}</h2>
          <p className="ht-p">{t.caseP}</p>
          <span className="ht-link">{t.caseCta}</span>
        </div>
      </Link>
      </div>
    </div>
  );
}

export function AboutTeaser({ lang }) {
  const t = TXT[lang] || TXT.sk;
  return (
    <div className="ht-sec sec-dark ht-sec--about sec-divider">
      <div className="ht-sec-inner">
      <div className="ht-about ht-about--card">
        <div className="ht-avatar"><img src={photoImg} alt="Ing. Anastasiia Sheben – WebKlienti" width="96" height="96" loading="lazy" /></div>
        <div style={{ flex: 1 }}>
          <p className="section-label">{t.aboutLabel}</p>
          <h2>{t.aboutH}</h2>
          <p className="ht-p">{t.aboutP}</p>
        </div>
        <Link to="/o-nas" className="btn-ghost">{t.aboutCta}</Link>
      </div>
      </div>
    </div>
  );
}
