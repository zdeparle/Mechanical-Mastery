import { memo } from 'react'
import { digits } from '../core/route'
import { residualText } from './ghost'
import type { Case, Metric, Table, Values } from './types'

const reading = (m: Metric) =>
  m.key === 'rms' || m.key === 'residual' ? residualText(m.value, m.digits) : digits(m.value, m.digits)

export function settings(c: Case, v: Values) {
  return c.controls
    .filter((a) => !(c.id === 'ghost' && a.key === 'delay' && v.profile === 0))
    .map((a) => a.label + ' ' + (a.options?.[v[a.key]] ?? String(v[a.key]).replace(/^-/, '−') + ' ' + a.unit))
    .join(' · ')
}

export const Metrics = memo(function Metrics({ now, base }: { now: Metric[]; base?: Metric[] }) {
  return (
    <dl className="ledger">
      {now.map((m) => {
        const old = base?.find((b) => b.key === m.key && b.unit === m.unit)
        return (
          <div key={m.key}>
            <dt>{m.label}</dt>
            <dd>
              {reading(m)} <span className="mini">{m.unit}</span>
            </dd>
            {old && (
              <dd style={{ font: 'inherit', letterSpacing: 'inherit' }}>
                <small>
                  Baseline {reading(old)} {m.unit}
                </small>
              </dd>
            )}
          </div>
        )
      })}
    </dl>
  )
})

export const Data = memo(function Data({ table }: { table: Table }) {
  return (
    <div className="stack-tight">
      <div
        className={'scroll' + (table.rows.length > 12 ? ' table-series' : '')}
        role="region"
        aria-label={table.title}
        tabIndex={0}
      >
        <table>
          <caption>{table.title}</caption>
          <thead>
            <tr>
              {table.headers.map((s) => (
                <th scope="col" key={s}>
                  {s}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {table.rows.map((row, i) => (
              <tr key={i}>
                {row.map((v, j) =>
                  j ? (
                    <td key={j}>{v}</td>
                  ) : (
                    <th key={j} scope="row">
                      {v}
                    </th>
                  ),
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {table.note && <p className="caption">{table.note}</p>}
    </div>
  )
})
