import React, { useState } from 'react'

function fmt(n, pricingStatus) {
  return pricingStatus === '비급여' ? '비급여' : n.toLocaleString('ko-KR') + '원'
}

// 선택 가능한 본인부담률 (기본 30%)
const COPAY_RATES = [0.3, 0.4, 0.5]
const DOSE_OPTIONS = [1, 2, 3]

function PrescriptionCost({ insurancePrice, rate, pricingStatus, doseCount }) {
  const days = [30, 90, 120, 365]
  return (
    <div style={{ display: 'flex', gap: 5 }}>
      {days.map(d => {
        const total = insurancePrice * d * doseCount
        const copay = Math.round(total * rate)
        return (
          <div key={d} style={{
            display: 'flex',
            flexDirection: 'column',
            gap: 2,
            padding: '4px 7px',
            background: 'var(--surface-2)',
            borderRadius: 5,
            border: '1px solid var(--border)',
            minWidth: 76,
          }}>
            <span style={{
              fontSize: 9,
              fontWeight: 700,
              color: 'var(--text-muted)',
              letterSpacing: '0.02em',
            }}>{d}일 처방</span>
            <span style={{ fontSize: 11, fontWeight: 700, color: 'var(--text-primary)' }}>
              {fmt(total, pricingStatus)}
            </span>
            <span style={{ fontSize: 10, color: '#059669' }}>
              본인부담 {fmt(copay, pricingStatus)}
            </span>
          </div>
        )
      })}
    </div>
  )
}

function Th({ children, style }) {
  return (
    <th style={{
      padding: '10px 16px',
      textAlign: 'left',
      fontSize: 12,
      fontWeight: 600,
      color: 'var(--text-secondary)',
      whiteSpace: 'nowrap',
      ...style,
    }}>{children}</th>
  )
}

function Td({ children, style }) {
  return (
    <td style={{
      padding: '12px 16px',
      fontSize: 13,
      color: 'var(--text-primary)',
      whiteSpace: 'nowrap',
      ...style,
    }}>{children}</td>
  )
}

function MiniPriceBar({ value, max, color }) {
  const pct = Math.round((value / max) * 100)
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 4, marginTop: 4 }}>
      <div style={{ width: 64, height: 4, background: '#f1f5f9', borderRadius: 2, overflow: 'hidden' }}>
        <div style={{ width: `${pct}%`, height: '100%', background: color, borderRadius: 2 }} />
      </div>
      <span style={{ fontSize: 10, color: 'var(--text-muted)' }}>{pct}%</span>
    </div>
  )
}

export default function PriceSection({ drug, copayRate, setCopayRate, compareItems = [], onToggleCompare }) {
  const [doseCount, setDoseCount] = useState(1)
  const maxPrice = Math.max(...drug.prices.map(p => p.insurancePrice), 1)
  const copayPct = Math.round(copayRate * 100)
  return (
    <div style={{
      background: 'var(--surface)',
      borderRadius: 'var(--radius)',
      border: '1px solid var(--border)',
      boxShadow: 'var(--shadow-sm)',
      overflow: 'hidden',
      flexShrink: 0,
    }}>
      <div style={{
        display: 'flex',
        alignItems: 'center',
        gap: 8,
        padding: '14px 20px',
        borderBottom: '1px solid var(--border)',
        background: 'var(--surface-2)',
      }}>
        <span style={{ fontSize: 16 }}>💰</span>
        <span style={{ fontWeight: 700, fontSize: 14 }}>약가 정보</span>
        <span style={{
          marginLeft: 8,
          fontSize: 11,
          color: 'var(--text-muted)',
          padding: '2px 8px',
          background: '#f1f5f9',
          borderRadius: 10,
        }}>{doseCount}정/일 기준</span>
        <div style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: 6 }}>
          <span style={{ fontSize: 11, color: 'var(--text-muted)' }}>복용량</span>
          <div style={{ display: 'flex', border: '1px solid var(--border)', borderRadius: 8, overflow: 'hidden' }}>
            {DOSE_OPTIONS.map(dose => {
              const active = dose === doseCount
              return (
                <button
                  key={dose}
                  onClick={() => setDoseCount(dose)}
                  aria-pressed={active}
                  style={{
                    padding: '4px 10px',
                    border: 'none',
                    borderLeft: dose === DOSE_OPTIONS[0] ? 'none' : '1px solid var(--border)',
                    background: active ? drug.color : 'var(--surface)',
                    color: active ? '#fff' : 'var(--text-secondary)',
                    fontWeight: active ? 700 : 500,
                    fontSize: 12,
                    cursor: 'pointer',
                    fontFamily: 'inherit',
                  }}
                >{dose}정</button>
              )
            })}
          </div>
          <span style={{ fontSize: 11, color: 'var(--text-muted)' }}>본인부담률</span>
          <div style={{ display: 'flex', border: '1px solid var(--border)', borderRadius: 8, overflow: 'hidden' }}>
            {COPAY_RATES.map(r => {
              const pct = Math.round(r * 100)
              const active = r === copayRate
              return (
                <button
                  key={r}
                  onClick={() => setCopayRate(r)}
                  style={{
                    padding: '4px 12px',
                    border: 'none',
                    borderLeft: r === COPAY_RATES[0] ? 'none' : '1px solid var(--border)',
                    background: active ? drug.color : 'var(--surface)',
                    color: active ? '#fff' : 'var(--text-secondary)',
                    fontWeight: active ? 700 : 500,
                    fontSize: 12,
                    cursor: 'pointer',
                    fontFamily: 'inherit',
                  }}
                >{pct}%</button>
              )
            })}
          </div>
        </div>
      </div>

      <div style={{ overflowX: 'auto' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr style={{ background: drug.lightColor }}>
              <Th style={{ width: 48 }}>선택</Th>
              <Th>규격</Th>
              <Th>보험급여가</Th>
              <Th>1일 본인부담</Th>
              <Th>급여율</Th>
              <Th style={{ minWidth: 260 }}>처방기간별 비용</Th>
            </tr>
          </thead>
          <tbody>
            {drug.prices.map((p, i) => {
              const copay = Math.round(p.insurancePrice * doseCount * copayRate)
              return (
                <tr key={i} style={{
                  borderBottom: '1px solid var(--border)',
                  transition: 'background 0.1s',
                }}>
                  <Td>
                    <input
                      type="checkbox"
                      aria-label={`${drug.name} ${p.spec} 비교 선택`}
                      checked={compareItems.some(item => item.compareKey === `own-${drug.id}-${p.spec}`)}
                      onChange={() => onToggleCompare?.({
                        compareKey: `own-${drug.id}-${p.spec}`,
                        name: drug.name,
                        manufacturer: drug.manufacturer,
                        spec: p.spec,
                        insurancePrice: p.insurancePrice,
                        pricingStatus: p.pricingStatus,
                        type: '우리 약물',
                        color: drug.color,
                      })}
                      style={{ accentColor: drug.color, width: 16, height: 16, cursor: 'pointer' }}
                    />
                  </Td>
                  <Td>
                    <span style={{
                      display: 'inline-block',
                      padding: '3px 10px',
                      background: drug.lightColor,
                      color: drug.color,
                      borderRadius: 20,
                      fontWeight: 700,
                      fontSize: 12,
                    }}>{p.spec}</span>
                  </Td>
                  <Td>
                    <div>
                      <span style={{ fontWeight: 700, color: drug.color, fontSize: 15 }}>
                        {fmt(p.insurancePrice, p.pricingStatus)}
                      </span>
                      <span style={{ fontSize: 11, color: 'var(--text-muted)', marginLeft: 4 }}>/{p.unit}</span>
                    </div>
                    <MiniPriceBar value={p.insurancePrice} max={maxPrice} color={drug.color} />
                  </Td>
                  <Td>
                    <span style={{ color: '#059669', fontWeight: 600 }}>{fmt(copay, p.pricingStatus)}</span>
                    {p.pricingStatus !== '비급여' && <span style={{ fontSize: 11, color: 'var(--text-muted)', marginLeft: 4 }}>({copayPct}%)</span>}
                  </Td>
                  <Td>
                    <span style={{
                      padding: '2px 8px',
                      background: '#dcfce7',
                      color: '#16a34a',
                      borderRadius: 10,
                      fontSize: 12,
                      fontWeight: 600,
                    }}>{p.pricingStatus === '비급여' ? '비급여' : `${100 - copayPct}%`}</span>
                  </Td>
                  <Td style={{ minWidth: 260 }}>
                    <PrescriptionCost insurancePrice={p.insurancePrice} rate={copayRate} pricingStatus={p.pricingStatus} doseCount={doseCount} />
                  </Td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>

      <div style={{
        display: 'flex',
        gap: 16,
        padding: '12px 20px',
        background: '#fffbeb',
        borderTop: '1px solid #fde68a',
        flexWrap: 'wrap',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
          <span style={{ fontSize: 13 }}>ℹ️</span>
          <span style={{ fontSize: 12, color: '#92400e' }}>
            처방기간별 비용은 <strong>1일 {doseCount}정</strong> 기준 참고값입니다. 환자 본인부담금은 선택한 본인부담률(현재 <strong>{copayPct}%</strong>) 기준이며, 기본값은 일반 외래 의원급 30%입니다. 의료기관 종별(병원 40%·종합병원 50% 등)·질환에 따라 달라질 수 있습니다.
          </span>
        </div>
      </div>
    </div>
  )
}
