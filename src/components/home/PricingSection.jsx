export default function PricingSection({ t, onSelectPackage }) {
  return (
    <div id="pricing" className="sec-dark" style={{ padding: '104px 24px' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        <p className="section-label">{t.pricingLabel}</p>
        <h2 style={{ fontSize: 'clamp(30px, 4vw, 48px)', fontWeight: 800, letterSpacing: '-0.03em', lineHeight: 1.1, marginBottom: 14 }}>{t.pricingTitle}</h2>
        <p className="sec-sub" style={{ fontSize: 17, marginBottom: 56, maxWidth: 640 }}>{t.pricingNote}</p>
        <div className="pricing-grid" style={{ display: 'grid', gridTemplateColumns: `repeat(${t.cards.length}, 1fr)`, gap: 24, alignItems: 'stretch' }}>
          {t.cards.map((card, i) => (
            <div key={i} className={`pack${card.featured ? ' hot' : ''}`}>
              {card.badge && <div className="pack-badge">{card.badge}</div>}
              <p className="pack-tag">{card.tag}</p>
              <h3 style={{ fontSize: 22, fontWeight: 800 }}>{card.name}</h3>
              <p className="pack-for">{card.forWhom}</p>
              <div className="pack-price">{card.price}</div>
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
          ))}
        </div>
      </div>
    </div>
  );
}
