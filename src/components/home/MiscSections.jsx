import { useState, useEffect } from 'react';
import { C } from '../../lib/constants';

export function RiskSection({ t }) {
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);

  useEffect(() => {
    const handler = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener('resize', handler);
    return () => window.removeEventListener('resize', handler);
  }, []);

  return (
    <div style={{ 
      background: C.bg, 
      padding: '96px 40px',
      borderBottom: `1px solid ${C.border}`,
    }}>
      <div style={{ maxWidth: 780, margin: '0 auto', textAlign: 'center' }}>
        <div style={{ fontSize: 40, marginBottom: 16 }}>🛡️</div>
        <h2 style={{ 
          fontSize: 'clamp(22px, 4vw, 36px)', 
          fontWeight: 700, 
          letterSpacing: '-0.01em', 
          marginBottom: 16 
        }}>
          {t.riskTitle}
        </h2>
        <p style={{ 
          fontSize: 'clamp(15px, 2vw, 18px)', 
          color: C.textSub, 
          lineHeight: 1.7, 
          marginBottom: 32 
        }}>
          {t.riskText}
        </p>
        <div style={{ width: 'fit-content', margin: '0 auto', textAlign: 'left' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {t.riskPoints.map(p => {
              const text = p.replace(/^✓\s*/, '');
              return (
                <div key={p} style={{ 
                  display: 'flex', 
                  alignItems: isMobile ? 'flex-start' : 'center', 
                  gap: 10, 
                  fontSize: 'clamp(15px, 2vw, 17px)',
                  color: C.text, 
                  lineHeight: 1.6,
                  whiteSpace: isMobile ? 'normal' : 'nowrap',
                  maxWidth: isMobile ? '85vw' : 'none',
                }}>
                  <span style={{ 
                    color: '#16A34A', 
                    fontWeight: 700, 
                    flexShrink: 0, 
                    width: 20,
                    marginTop: isMobile ? 2 : 0,
                  }}>✓</span>
                  <span>{text}</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

export function FAQSection({ t, openFaq, setOpenFaq }) {
  return (
    <div id="faq" style={{ background: C.white, padding: '96px 40px', borderBottom: `1px solid ${C.border}` }}>
      <div style={{ maxWidth: 720, margin: '0 auto' }}>
        <p className="section-label">{t.faqLabel}</p>
        <h2 style={{ fontSize: 'clamp(28px, 3vw, 36px)', fontWeight: 700, letterSpacing: '-0.01em', marginBottom: 40 }}>{t.faqTitle}</h2>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
          {t.faqItems.map((item, i) => (
            <div key={i} style={{
              background: C.bg,
              borderRadius: i === 0 ? '12px 12px 0 0' : i === t.faqItems.length - 1 ? '0 0 12px 12px' : 0,
              overflow: 'hidden',
              border: `1px solid ${C.border}`,
              borderTop: i > 0 ? 'none' : `1px solid ${C.border}`,
            }}>
              <button
                onClick={() => setOpenFaq(openFaq === i ? null : i)}
                className="faq-btn"
                style={{ width: '100%', display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '18px 24px', borderBottom: openFaq === i ? `1px solid ${C.border}` : 'none', textAlign: 'left', gap: 16 }}
              >
                <span style={{ fontSize: 15, fontWeight: 600, color: C.text }}>{item.q}</span>
                <span style={{ fontSize: 20, color: C.blue, fontWeight: 700, flexShrink: 0, transition: 'transform .2s', transform: openFaq === i ? 'rotate(45deg)' : 'none', display: 'inline-block' }}>+</span>
              </button>
              {openFaq === i && (
                <div style={{ padding: '16px 24px 20px', fontSize: 15, color: C.textSub, lineHeight: 1.7 }}>{item.a}</div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function FinalCtaSection({ t, onCta }) {
  return (
    <div className="sec-dark final-dark" style={{ padding: '110px 24px', borderTop: '1px solid rgba(255,255,255,0.10)' }}>
      <div style={{ maxWidth: 780, margin: '0 auto', textAlign: 'center' }}>
        <h2 style={{ fontSize: 'clamp(30px, 4.2vw, 50px)', fontWeight: 800, letterSpacing: '-0.03em', lineHeight: 1.1, marginBottom: 18 }}>{t.finalCtaTitle}</h2>
        <p className="sec-sub" style={{ fontSize: 18, marginBottom: 36, lineHeight: 1.6 }}>{t.finalCtaSub}</p>
        <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
          <button onClick={onCta} className="btn-primary btn-lg">{t.finalCtaBtn}</button>
          <a href="tel:+421907890600" className="btn-ghost btn-lg">📞 +421 907 890 600</a>
        </div>
        <p className="sec-sub" style={{ fontSize: 14, marginTop: 18 }}>{t.heroMicro}</p>
      </div>
    </div>
  );
}
