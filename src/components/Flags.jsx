// Vlajky pre prepínač jazyka (vlastné SVG – Windows nezobrazuje emoji vlajky).
const SK = (
  <svg viewBox="0 0 30 20" aria-hidden="true">
    <rect width="30" height="20" fill="#EE1C25" />
    <rect width="30" height="13.33" fill="#0B4EA2" />
    <rect width="30" height="6.67" fill="#fff" />
    <path d="M6.2 4.6h7.6v6.2c0 2.6-1.9 4.1-3.8 5-1.9-.9-3.8-2.4-3.8-5z" fill="#fff" />
    <path d="M6.9 5.3h6.2v5.5c0 2.1-1.5 3.3-3.1 4.1-1.6-.8-3.1-2-3.1-4.1z" fill="#EE1C25" />
    <path d="M9.6 6.3h.8v1.2h1.4v.8h-1.4v.9h1.8v.8h-1.8v1.6h-.8v-1.6H7.8v-.8h1.8v-.9H8.2v-.8h1.4z" fill="#fff" />
    <path d="M6.9 13.2c.6-.9 1.4-1 2-.5.5-.6 1.7-.6 2.2 0 .6-.5 1.4-.4 2 .5-.8 1-1.9 1.7-3.1 2.2-1.2-.5-2.3-1.2-3.1-2.2z" fill="#0B4EA2" />
  </svg>
);
const CZ = (
  <svg viewBox="0 0 30 20" aria-hidden="true">
    <rect width="30" height="20" fill="#D7141A" />
    <rect width="30" height="10" fill="#fff" />
    <path d="M0 0l15 10L0 20z" fill="#11457E" />
  </svg>
);
const EN = (
  <svg viewBox="0 0 60 40" aria-hidden="true">
    <clipPath id="flag-gb"><rect width="60" height="40" /></clipPath>
    <g clipPath="url(#flag-gb)">
      <rect width="60" height="40" fill="#012169" />
      <path d="M0 0l60 40M60 0L0 40" stroke="#fff" strokeWidth="8" />
      <path d="M0 0l60 40M60 0L0 40" stroke="#C8102E" strokeWidth="3" />
      <path d="M30 0v40M0 20h60" stroke="#fff" strokeWidth="12" />
      <path d="M30 0v40M0 20h60" stroke="#C8102E" strokeWidth="7" />
    </g>
  </svg>
);

export const FLAGS = { sk: SK, cz: CZ, en: EN };
export const LANG_NAMES = { sk: 'Slovenčina', cz: 'Čeština', en: 'English' };

export function LangFlags({ lang, setLang, gap = 6 }) {
  return (
    <div className="lang-flags" style={{ display: 'flex', gap }} role="group" aria-label="Jazyk / Language">
      {['sk', 'cz', 'en'].map((code) => (
        <button
          key={code}
          type="button"
          onClick={() => setLang(code)}
          className={`lang-flag${lang === code ? ' is-active' : ''}`}
          aria-label={LANG_NAMES[code]}
          aria-pressed={lang === code}
          title={LANG_NAMES[code]}
        >
          {FLAGS[code]}
        </button>
      ))}
    </div>
  );
}
