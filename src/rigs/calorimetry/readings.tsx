import { digits, readable } from '../format'

export function signed(v: number, places = 1) {
  if (!v) return digits(0, places)
  if (Math.abs(v) < 10 ** -places / 2)
    return (v < 0 ? '−' : '+') + Math.abs(v).toExponential(1).replace('e-', 'e−')
  return (v > 0 ? '+' : '') + digits(v, places)
}

export function PairTable({
  label,
  headings,
  rows,
}: {
  label: string
  headings: [string, string]
  rows: [string, string, string][]
}) {
  return (
    <table>
      <caption className="sr">{label}</caption>
      <thead>
        <tr>
          <th scope="col">Reading</th>
          {headings.map((text, i) => (
            <th key={i} scope="col">
              {text}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.map(([name, a, b]) => (
          <tr key={name}>
            <th scope="row">{name}</th>
            <td>{a}</td>
            <td>{b}</td>
          </tr>
        ))}
      </tbody>
    </table>
  )
}

type Reading = { seconds: number; before: number; repeat: number; difference: number }
export function Samples({ first, second, live = false }: { first: Reading; second: Reading; live?: boolean }) {
  const n = live ? 4 : 1
  return (
    <PairTable
      label={live ? 'Current lab and repeat' : 'Simulated thermometer readings'}
      headings={[readable(first.seconds, 5) + ' s', readable(second.seconds, 5) + ' s']}
      rows={[
        [live ? 'Lab (°C)' : 'First run (°C)', digits(first.before, n), digits(second.before, n)],
        ['Repeat (°C)', digits(first.repeat, n), digits(second.repeat, n)],
        ['Difference (K)', signed(first.difference, n), signed(second.difference, n)],
      ]}
    />
  )
}
