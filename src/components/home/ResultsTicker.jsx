import montwellImg from '../../assets/montwell-preview-sm.webp';
import imajstriImg from '../../assets/imajstri-preview-sm.webp';

// Iba overené čísla: Montwell – Google Search Console 27. 6. – 28. 11. 2026 (records/SC-MONTWELL).
const ITEMS = {
  sk: [
    { img: montwellImg, name: 'Montwell · montáž nábytku', before: <>Pred: <b>iba Instagram</b>, 0 kliknutí z Google</>, after: <>Po 5 mesiacoch: <b>822 zobrazení</b> · <b>93 kliknutí</b> · bez reklamy</> },
    { img: imajstriImg, name: 'iMajstri · nábytok na mieru', before: <>Nový web: <b>8 stránok služieb</b> + galéria</>, after: <>výsledky z Google <b>čoskoro</b></> },
    { img: null, name: 'Váš web', before: <>Návrh zdarma do 24 hodín</>, after: <><b>od 249 €</b></> },
  ],
  cz: [
    { img: montwellImg, name: 'Montwell · montáž nábytku', before: <>Před: <b>jen Instagram</b>, 0 kliknutí z Googlu</>, after: <>Po 5 měsících: <b>822 zobrazení</b> · <b>93 kliknutí</b> · bez reklamy</> },
    { img: imajstriImg, name: 'iMajstri · nábytek na míru', before: <>Nový web: <b>8 stránek služeb</b> + galerie</>, after: <>výsledky z Googlu <b>brzy</b></> },
    { img: null, name: 'Váš web', before: <>Návrh zdarma do 24 hodin</>, after: <><b>od 6 225 Kč</b></> },
  ],
  en: [
    { img: montwellImg, name: 'Montwell · furniture assembly', before: <>Before: <b>Instagram only</b>, 0 clicks from Google</>, after: <>After 5 months: <b>822 impressions</b> · <b>93 clicks</b> · no ads</> },
    { img: imajstriImg, name: 'iMajstri · custom furniture', before: <>New website: <b>8 service pages</b> + gallery</>, after: <>Google results <b>coming soon</b></> },
    { img: null, name: 'Your website', before: <>Free draft within 24 hours</>, after: <><b>from 249 €</b></> },
  ],
};

function Card({ item, hidden }) {
  return (
    <div className={`rt-card${item.img ? '' : ' rt-you'}`} aria-hidden={hidden || undefined}>
      {item.img ? <img src={item.img} alt="" width="96" height="64" loading="lazy" /> : <div className="rt-plus">+</div>}
      <div>
        <div className="rt-name">{item.name}</div>
        <div className="rt-ba"><span className="rt-before">{item.before}</span><span className="rt-arrow">→</span><span className="rt-after">{item.after}</span></div>
      </div>
    </div>
  );
}

export default function ResultsTicker({ lang }) {
  const items = ITEMS[lang] || ITEMS.sk;
  return (
    <div className="rt" aria-label={lang === 'en' ? 'Client results' : 'Výsledky klientov'}>
      <div className="rt-track">
        {items.map((it, i) => <Card key={`a${i}`} item={it} />)}
        {items.map((it, i) => <Card key={`b${i}`} item={it} hidden />)}
      </div>
    </div>
  );
}
