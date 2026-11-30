import { Link } from 'react-router-dom';
import montwellImg from '../../assets/montwell-preview.webp';
import montwellImgSm from '../../assets/montwell-preview-sm.webp';
import imajstriImg from '../../assets/imajstri-preview.webp';
import imajstriImgSm from '../../assets/imajstri-preview-sm.webp';

const HERO = {
  sk: {
    pill: 'Web-vizitka od 249 € · návrh do 24 hodín', pillTag: 'NOVÉ',
    h1a: 'Weby, ktoré vám ', h1b: 'privedú zákazníkov.',
    sub: 'Pre živnostníkov a malé firmy na Slovensku a v Česku. Vlastný kód, rýchly web, pevná cena – a komunikujete priamo s tvorcom webu.',
    second: 'Pozrieť naše weby',
    proof: [['od 249 €', 'pevná cena'], ['24 h', 'prvý návrh'], ['od 3 dní', 'hotový web'], ['0 €', 'mesačne za platformu']],
    tag1: ['Prvá strana Google', 'Montwell · 822 zobrazení bez reklamy'], tag2: ['Dizajn na mieru', 'žiadne kupované šablóny'],
  },
  cz: {
    pill: 'Web-vizitka od 6 225 Kč · návrh do 24 hodin', pillTag: 'NOVÉ',
    h1a: 'Weby, které vám ', h1b: 'přivedou zákazníky.',
    sub: 'Pro živnostníky a malé firmy v Česku a na Slovensku. Vlastní kód, rychlý web, pevná cena – a komunikujete přímo s tvůrcem webu.',
    second: 'Prohlédnout naše weby',
    proof: [['od 6 225 Kč', 'pevná cena'], ['24 h', 'první návrh'], ['od 3 dnů', 'hotový web'], ['0 Kč', 'měsíčně za platformu']],
    tag1: ['První strana Googlu', 'Montwell · 822 zobrazení bez reklamy'], tag2: ['Design na míru', 'žádné kupované šablony'],
  },
  en: {
    pill: 'Business card website from 249 € · draft in 24 hours', pillTag: 'NEW',
    h1a: 'Websites that ', h1b: 'bring you customers.',
    sub: 'For sole traders and small businesses in Slovakia and Czechia. Custom code, a fast website, a fixed price – and you talk directly to the developer.',
    second: 'See our websites',
    proof: [['from 249 €', 'fixed price'], ['24 h', 'first draft'], ['from 3 days', 'finished site'], ['0 €', 'monthly platform fee']],
    tag1: ['Google page one', 'Montwell · 822 impressions, no ads'], tag2: ['Custom design', 'no purchased templates'],
  },
};

function Browser({ url, img, imgSm, className, eager }) {
  return (
    <div className={`hero-browser ${className}`}>
      <div className="hero-browser-bar"><i /><i /><i /><span>{url}</span></div>
      <img src={img} srcSet={`${imgSm} 640w, ${img} 1200w`} sizes="(max-width: 960px) 90vw, 560px" alt="" width="1200" height="800"
        loading={eager ? 'eager' : 'lazy'} fetchPriority={eager ? 'high' : 'auto'} />
    </div>
  );
}

export default function HeroSection({ t, lang, onCta }) {
  const h = HERO[lang] || HERO.sk;
  return (
    <div className="hero-dark">
      <div className="hero-dark-grid">
        <div>
          <div className="hero-pill"><span>{h.pillTag}</span>{h.pill}</div>
          <h1 className="hero-h1">{h.h1a}<em>{h.h1b}</em></h1>
          <p className="hero-sub">{h.sub}</p>
          <div className="hero-ctas">
            <button onClick={onCta} className="btn-primary btn-lg">{t.heroCta} →</button>
            <Link to="/referencie" className="btn-ghost btn-lg">{h.second}</Link>
          </div>
          <div className="hero-proof">
            {h.proof.map(([b, s]) => <div key={s}><b>{b}</b>{s}</div>)}
          </div>
        </div>
        <div className="hero-stack" aria-hidden="true">
          <Browser url="montwell.sk" img={montwellImg} imgSm={montwellImgSm} className="hb1" eager />
          <Browser url="imajstri.sk" img={imajstriImg} imgSm={imajstriImgSm} className="hb2" />
          <div className="hero-tag ht1">{h.tag1[0]}<small>{h.tag1[1]}</small></div>
          <div className="hero-tag ht2">{h.tag2[0]}<small>{h.tag2[1]}</small></div>
        </div>
      </div>
    </div>
  );
}
