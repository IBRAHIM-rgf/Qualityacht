'use client';

// Carte « Availability Period » (client 2026-11-22), admin seulement :
// periodes des tarifs Ankor + periodes citees dans les descriptions Ankor.
// Client 2026-12-01 :
//  - chaque date est cliquable et ouvre la rate correspondante ;
//  - date deja saisie dans le Sub-title d'une rate : texte couleur champagne ;
//  - colonne de droite : zones precises (Med W / Med E...) et fetes (Christmas, NY).
import { useState } from 'react';
import { CHARTER_TYPES } from '@/lib/charterPrices';

const CHAMPAGNE = '#F2DFB4';

/** Rate du formulaire qui correspond a une ligne du tableau : { type, index, entered }. */
function findRate(prices, row) {
  if (!prices) return null;
  for (const t of CHARTER_TYPES) {
    const rates = prices[t.key]?.rates || [];
    const i = rates.findIndex((r) => String(r.subtitle || '').includes(row.period));
    if (i >= 0) return { type: t.key, index: i, entered: true };
  }
  for (const t of CHARTER_TYPES) {
    const rates = prices[t.key]?.rates || [];
    const i = rates.findIndex((r) => row.name && (r.legacyTitle === row.name));
    if (i >= 0) return { type: t.key, index: i, entered: false };
  }
  return null;
}

export default function AvailabilityCard({ data, prices, onOpenRate }) {
  const [open, setOpen] = useState(true);
  const rates = data?.rates || [];
  const desc = data?.descriptions || [];
  return (
    <div className={`acc ${open ? 'open' : ''}`} style={{ marginBottom: 16 }}>
      <div className="ah" onClick={() => setOpen((o) => !o)}
        style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', cursor: 'pointer', padding: '12px 14px', border: '1px solid #FF8C1A', borderRadius: 8 }}>
        <span>📅 Availability Period</span>
        <span style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
          <span className="tagcount">{rates.length + desc.length} période(s)</span><span className="fl">▼</span>
        </span>
      </div>
      {open && (
        <div className="ab" style={{ padding: '12px 14px', fontSize: 13 }}>
          {!data && <div style={{ opacity: 0.6 }}>Chargement…</div>}
          {data && !rates.length && !desc.length && <div style={{ opacity: 0.6 }}>Aucune période sur Ankor pour ce bateau.</div>}
          {rates.length > 0 && (
            <>
              <div style={{ fontWeight: 600, marginBottom: 6 }}>Dates des tarifs Ankor</div>
              <table style={{ width: '100%', borderCollapse: 'collapse', marginBottom: 12 }}>
                <tbody>
                  {rates.map((r, i) => {
                    const hit = findRate(prices, r);
                    const tags = [...(r.holiday || []), ...(r.zones || [])];
                    return (
                      <tr key={i} style={{ borderTop: '1px solid rgba(255,255,255,0.08)' }}>
                        <td style={{ padding: '6px 8px', opacity: 0.75 }}>{r.name || '—'}</td>
                        <td style={{ padding: '6px 8px', whiteSpace: 'nowrap' }}>
                          {hit && onOpenRate ? (
                            <button type="button" onClick={() => onOpenRate(hit.type, hit.index)}
                              title={hit.entered ? 'Date déjà saisie — ouvrir la rate' : 'Ouvrir la rate'}
                              style={{ background: 'none', border: 0, padding: 0, cursor: 'pointer', font: 'inherit', textDecoration: 'underline', textUnderlineOffset: 3, color: hit.entered ? CHAMPAGNE : 'inherit', fontWeight: hit.entered ? 600 : 400 }}>
                              {r.period}
                            </button>
                          ) : r.period}
                        </td>
                        <td style={{ padding: '6px 8px', textAlign: 'right' }}>
                          {tags.map((t) => (
                            <span key={t} style={{ display: 'inline-block', marginLeft: 6, marginBottom: 2, padding: '1px 8px', borderRadius: 10, fontSize: 11, border: '1px solid rgba(255,255,255,0.18)', color: t === 'Christmas' || t === 'NY' ? CHAMPAGNE : 'inherit', whiteSpace: 'nowrap' }}>{t}</span>
                          ))}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </>
          )}
          {desc.length > 0 && (
            <>
              <div style={{ fontWeight: 600, marginBottom: 6 }}>Périodes dans les descriptions Ankor</div>
              <ul style={{ margin: 0, paddingLeft: 18 }}>
                {desc.map((d, i) => (
                  <li key={i} style={{ marginBottom: 6 }}><span style={{ opacity: 0.6 }}>{d.from} : </span>{d.text}</li>
                ))}
              </ul>
            </>
          )}
        </div>
      )}
    </div>
  );
}
