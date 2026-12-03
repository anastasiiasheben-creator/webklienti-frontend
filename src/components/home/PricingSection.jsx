import { Link } from 'react-router-dom';

// Cenník: dve časti – Weby (#weby) a E-shopy (#eshopy). Na úvodnej stránke len weby + odkaz na e-shopy (DESIGN-002).
function Pack({ card, t, onSelectPackage }) {
  return (
    <div className={`pack${card.featured ? ' hot' : ''}`}>
      {card.badge && <div className="pack-badge">{card.badge}</div>}
      <p className="pack-tag">{card.tag}</p>
      <h3 style={{ fontSize: 22, fontWeight: 800 }}>{card.name}</h3>
      <p className="pack-for">{card.forWhom}</p>
      <div className={`pack-price${/\d/.test(card.price) ? '' : ' pack-price-text'}`}>{card.price}</div>
      <ul>
        {card.features.map((f) => <li key={f}>{f}</li>)}
      </ul>
      <button
        onClick={() => onSelectPackage(card.name + ' — ' + card.price)}
        className={card.featured ? 'btn-primary' : 'btn-ghost'}
        style={{ width: '100%' }}
      >
        {t.orderBtn}
      </button>
    </div>
  );
}

export default function PricingSection({ t, onSelectPackage, home = false }) {
  return (
    <div id="pricing" className={home ? 'sec-dark' : 'sec-dark sec-divider'} style={{ padding: '104px 24px' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        <div className="pricing-head">
        <p className="section-label">{t.pricingLabel}</p>
        <h2 style={{ fontSize: 'clamp(30px, 4vw, 48px)', fontWeight: 800, letterSpacing: '-0.03em', lineHeight: 1.1, marginBottom: 14 }}>{t.pricingTitle}</h2>
        <p className="sec-sub" style={{ fontSize: 17, marginBottom: 48, maxWidth: 640 }}>{t.pricingNote}</p>
        </div>

        <section id="weby" className="price-group">
          <h3 className="price-group-h">{t.webGroup}</h3>
          <div className="pack-grid pack-grid--2">
            {t.cards.map((card) => <Pack key={card.name} card={card} t={t} onSelectPackage={onSelectPackage} />)}
          </div>
        </section>

        {home ? (
          <div className="eshop-teaser">
            <p><span className="pack-tag" style={{ display: 'block', marginBottom: 4 }}>{t.eshopGroup}</span>{t.eshopTeaser}</p>
            <Link to="/cennik#eshopy" className="btn-ghost">{t.eshopTeaserLink}</Link>
          </div>
        ) : (
          <section id="eshopy" className="price-group" style={{ borderTop: '1px solid var(--line)', marginTop: 72, paddingTop: 72 }}>
            <h3 className="price-group-h">{t.eshopGroup}</h3>
            <p className="sec-sub" style={{ fontSize: 16, margin: '-24px 0 40px', maxWidth: 680 }}>{t.eshopNote}</p>
            <div className="pack-grid pack-grid--3">
              {t.eshopCards.map((card) => <Pack key={card.name} card={card} t={t} onSelectPackage={onSelectPackage} />)}
            </div>
          </section>
        )}

        {!home && t.careTitle && (
          <section id="sprava-webu" className="price-group care-box">
            <div>
              <p className="pack-tag">{t.careGroup}</p>
              <h3 style={{ fontSize: 24, fontWeight: 800, color: '#fff', margin: '4px 0 10px' }}>{t.careTitle}</h3>
              <p className="sec-sub" style={{ fontSize: 15, marginBottom: 16 }}>{t.careNote}</p>
              <ul className="care-list">{t.careFeatures.map((f) => <li key={f}>{f}</li>)}</ul>
              <p className="sec-sub" style={{ fontSize: 14, marginTop: 12 }}>{t.careExtra}</p>
            </div>
            <button onClick={() => onSelectPackage(t.careTitle)} className="btn-ghost">{t.careBtn}</button>
          </section>
        )}
      </div>
    </div>
  );
}
