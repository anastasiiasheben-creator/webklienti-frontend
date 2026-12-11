import { Link } from 'react-router-dom';
import { C } from '../../lib/constants';

export default function ContactSection({ t, lang, form, setForm, formStatus, setFormStatus, consentError, setConsentError, onSubmit }) {
  return (
    <div id="contact" className="contact-sec" style={{ background: C.bg, padding: '96px 40px 140px' }}>
      <div style={{ maxWidth: 600, margin: '0 auto' }}>
        <p className="section-label">{t.formLabel}</p>
        <h2 style={{ fontSize: 'clamp(26px, 3vw, 36px)', fontWeight: 700, letterSpacing: '-0.01em', marginBottom: 12 }}>{t.formTitle}</h2>
        <p style={{ color: C.textSub, marginBottom: 40, fontSize: 16, lineHeight: 1.6 }}>{t.formSub}</p>
        {formStatus === 'success' ? (
          <div style={{ background: C.white, border: `1px solid ${C.border}`, borderRadius: 16, padding: '52px 32px', textAlign: 'center' }}>
            <div style={{ fontSize: 48, marginBottom: 14 }}>🎉</div>
            <h3 style={{ fontSize: 26, fontWeight: 700, marginBottom: 10 }}>{t.successTitle}</h3>
            <p style={{ color: C.textSub, fontSize: 15 }}>{t.successMsg}</p>
            <button onClick={() => setFormStatus('idle')} className="btn-primary" style={{ marginTop: 28 }}>{t.newOrder}</button>
          </div>
        ) : (
          <div style={{ background: C.white, border: `1px solid ${C.border}`, borderRadius: 16, padding: '40px 36px', display: 'flex', flexDirection: 'column', gap: 20 }}>
            {/* Standard fields */}
            {t.fields.map(f => (
              <div key={f.key}>
                <label htmlFor={`field-${f.key}`} style={{ display: 'block', fontSize: 14, fontWeight: 600, marginBottom: 8, color: C.text }}>{f.label}</label>
                <input
                  id={`field-${f.key}`} type={f.type} placeholder={f.placeholder}
                  value={form[f.key]} onChange={e => setForm(p => ({ ...p, [f.key]: e.target.value }))}
                  style={{ width: '100%', padding: '12px 16px', border: `1.5px solid ${C.border}`, borderRadius: 10, fontSize: 15, color: C.text, background: C.white }}
                />
              </div>
            ))}
            {/* Website URL */}
            <div>
              <label htmlFor="field-website" style={{ display: 'block', fontSize: 14, fontWeight: 600, marginBottom: 8, color: C.text }}>
                {lang === 'en' ? 'Do you already have a website?' : 'Máte už web?'}
                <span style={{ fontSize: 12, color: C.textSub, fontWeight: 400, marginLeft: 6 }}>
                  ({lang === 'en' ? 'optional' : 'nepovinné — ak áno, zadajte URL'})
                </span>
              </label>
              <input
                id="field-website" type="url" placeholder="https://vasafirma.sk"
                value={form.website} onChange={e => setForm(p => ({ ...p, website: e.target.value }))}
                style={{ width: '100%', padding: '12px 16px', border: `1.5px solid ${C.border}`, borderRadius: 10, fontSize: 15, color: C.text, background: C.white }}
              />
            </div>
            {/* Package picker — DESIGN-004 */}
            <div>
              <label htmlFor="field-package" className="cf-picker-note">{t.intentNote}</label>

              {/* Mobil: výber služby v rozbaľovacom zozname (2026-12-11) */}
              <select
                id="field-package" className="cf-picker-mobile"
                value={form.package} onChange={e => setForm(p => ({ ...p, package: e.target.value }))}
              >
                <option value="">{lang === 'en' ? '— choose a service —' : '— vyberte službu —'}</option>
                <optgroup label={t.pickerWebGroup}>
                  {t.cards.map((card) => <option key={card.name} value={card.name + ' — ' + card.price}>{card.name} · {card.price}</option>)}
                </optgroup>
                <optgroup label={t.pickerEshopGroup}>
                  {t.eshopCards.map((card) => <option key={card.name} value={card.name + ' — ' + card.price}>{card.name} · {card.price}</option>)}
                </optgroup>
                {t.careCards && (
                  <optgroup label={t.careGroup}>
                    {t.careCards.map((card) => <option key={card.name} value={card.name + ' — ' + card.price}>{card.name} · {card.price}</option>)}
                  </optgroup>
                )}
                <option value={t.pickerAdviseValue}>{t.pickerAdviseLabel}</option>
              </select>

              <div className="cf-picker-desktop">
              <fieldset className="cf-group">
                <legend className="cf-group-label">{t.pickerWebGroup}</legend>
                <div className="cf-cards">
                  {t.cards.map((card) => {
                    const cardValue = card.name + ' — ' + card.price;
                    const isSelected = form.package === cardValue;
                    return (
                      <label
                        key={cardValue}
                        className={`cf-card${isSelected ? ' cf-card--selected' : ''}`}
                      >
                        <input
                          type="radio"
                          name="cf-package"
                          value={cardValue}
                          checked={isSelected}
                          onChange={() => setForm(p => ({ ...p, package: cardValue }))}
                          className="cf-radio-input"
                        />
                        <span className="cf-card-name">{card.name}</span>
                        <span className="cf-card-price">{card.price}</span>
                      </label>
                    );
                  })}
                </div>
              </fieldset>

              <fieldset className="cf-group">
                <legend className="cf-group-label">{t.pickerEshopGroup}</legend>
                <div className="cf-cards">
                  {t.eshopCards.map((card) => {
                    const cardValue = card.name + ' — ' + card.price;
                    const isSelected = form.package === cardValue;
                    return (
                      <label
                        key={cardValue}
                        className={`cf-card${isSelected ? ' cf-card--selected' : ''}`}
                      >
                        <input
                          type="radio"
                          name="cf-package"
                          value={cardValue}
                          checked={isSelected}
                          onChange={() => setForm(p => ({ ...p, package: cardValue }))}
                          className="cf-radio-input"
                        />
                        <span className="cf-card-name">{card.name}</span>
                        <span className="cf-card-price">{card.price}</span>
                      </label>
                    );
                  })}
                </div>
              </fieldset>

              {t.careCards && (
                <fieldset className="cf-group">
                  <legend className="cf-group-label">{t.careGroup}</legend>
                  <div className="cf-cards">
                    {t.careCards.map((card) => {
                      const cardValue = card.name + ' — ' + card.price;
                      const isSelected = form.package === cardValue;
                      return (
                        <label key={cardValue} className={`cf-card${isSelected ? ' cf-card--selected' : ''}`}>
                          <input type="radio" name="cf-package" value={cardValue} checked={isSelected}
                            onChange={() => setForm(p => ({ ...p, package: cardValue }))} className="cf-radio-input" />
                          <span className="cf-card-name">{card.name}</span>
                          <span className="cf-card-price">{card.price}</span>
                        </label>
                      );
                    })}
                  </div>
                </fieldset>
              )}

              <fieldset className="cf-group cf-group--standalone">
                <legend className="cf-sr-only">{t.intentNote}</legend>
                <label
                  className={`cf-card cf-card--full${form.package === t.pickerAdviseValue ? ' cf-card--selected' : ''}`}
                >
                  <input
                    type="radio"
                    name="cf-package"
                    value={t.pickerAdviseValue}
                    checked={form.package === t.pickerAdviseValue}
                    onChange={() => setForm(p => ({ ...p, package: t.pickerAdviseValue }))}
                    className="cf-radio-input"
                  />
                  <span className="cf-card-name">{t.pickerAdviseLabel}</span>
                </label>
              </fieldset>
              </div>
            </div>
            {/* Message */}
            <div>
              <label htmlFor="field-message" style={{ display: 'block', fontSize: 14, fontWeight: 600, marginBottom: 8, color: C.text }}>{t.messageLabel}</label>
              <textarea
                id="field-message" placeholder={t.messagePlaceholder}
                value={form.message} onChange={e => setForm(p => ({ ...p, message: e.target.value }))} rows={4}
                style={{ width: '100%', padding: '12px 16px', border: `1.5px solid ${C.border}`, borderRadius: 10, fontSize: 15, color: C.text, background: C.white, resize: 'vertical' }}
              />
            </div>
            {formStatus === 'error' && <p style={{ color: C.red, fontSize: 14 }} role="alert">{t.errorMsg}</p>}
            {/* Consent */}
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: 10 }}>
              <input
                id="field-consent" type="checkbox" checked={form.consent}
                onChange={e => { setForm(p => ({ ...p, consent: e.target.checked })); setConsentError(false); }}
                style={{ marginTop: 3, width: 18, height: 18, cursor: 'pointer', accentColor: C.blue, flexShrink: 0 }}
              />
              <label htmlFor="field-consent" style={{ fontSize: 13, color: C.textSub, lineHeight: 1.5, cursor: 'pointer' }}>
                {t.consentLabel}{' '}
                <Link to="/privacy" target="_blank" rel="noopener noreferrer" style={{ color: C.blue, fontSize: 13, fontWeight: 600 }}>
                  {t.consentLink}
                </Link>{' *'}
              </label>
            </div>
            {consentError && <p style={{ color: C.red, fontSize: 13 }}>⚠️ {t.consentError}</p>}
            
            {/* Submit Button */}
            <button
              onClick={onSubmit} disabled={formStatus === 'loading'} className="btn-primary"
              style={{ width: '100%', opacity: formStatus === 'loading' ? 0.7 : 1, fontSize: 16 }}
            >
              {formStatus === 'loading' ? t.submitting : t.submitBtn}
            </button>

            {/* Trust bullets presunuté pod odosielacie tlačidlo */}
            <div className="trust-bullets cf-trust" style={{ display: 'flex', gap: 24, justifyContent: 'center', flexWrap: 'wrap', marginTop: '12px' }}>
              {[
                { en: 'First draft free', sk: 'Návrh zdarma', cz: 'Návrh zdarma' },
                { en: 'Reply in 24h', sk: 'Odpovieme do 24h', cz: 'Odpovíme do 24h' },
                { en: 'No commitment', sk: 'Bez záväzku', cz: 'Bez závazku' },
              ].map((b, i) => (
                <span key={i} style={{ fontSize: 14, color: C.textSub, fontWeight: 500, display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <span style={{ color: '#16A34A', fontSize: '16px', fontWeight: 'bold' }}>✓</span>
                  {lang === 'en' ? b.en : lang === 'cz' ? b.cz : b.sk}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
