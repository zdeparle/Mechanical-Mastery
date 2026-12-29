import { digits } from '../format'
import type { TestCard } from './model'
import { PairTable, signed } from './readings'

const limits = {
  'no-step':
    'Both runs use the same power. Dividing by a change caused by measurement error would give a spurious result.',
  inconsistent:
    'No positive one-node model fits these differences. Check signs, starting temperatures and air conditions.',
  small: 'The first difference could be zero within the reading errors. Increase the size of the power change.',
  unresolved:
    'The error bands allow almost no further change or almost twice the first difference. Increase the size of the power change.',
  early:
    'Within the errors, the second difference could be twice the first. The trend could look straight, leaving too little curvature to identify G. Try a longer interval.',
  plateau:
    'Within the errors, both differences could be equal. The readings may miss the early response that reveals C. Try a stronger step or an earlier pair of readings.',
}
function span(lo: number, hi: number, n: number) {
  const scale = 10 ** n
  return digits(Math.floor(lo * scale) / scale, n) + '–' + digits(Math.ceil(hi * scale) / scale, n)
}
export function Estimate({ trial }: { trial: TestCard }) {
  const q = trial.inverse
  return (
    <details className="fold">
      <summary>
        <span className="link">Estimate both properties without the labels</span>
      </summary>
      <div className="stack-tight">
        <p>
          Set the supplier figures aside. Let d₁ and d₂ be the two signed differences. After another{' '}
          {trial.first.seconds} s the response adds a fraction r of its first change. For a positive capacity and
          conductance with a nonzero step, r = (d₂ − d₁)/d₁ must lie strictly between 0 and 1.
        </p>
        {q.kind !== 'bounded' ? (
          <p className="inkline">{limits[q.kind]}</p>
        ) : (
          <>
            <p>
              The printed readings give r ≈ {digits(q.center.ratio, 4)}. With ΔP = {signed(trial.change, 0)} W,
              recover conductance G = ΔP(1 − r)/d₁ and capacity C = −G × {trial.first.seconds} s / ln(r).
            </p>
            <PairTable
              label="Estimates and separate error ranges"
              headings={['Estimate', 'Range']}
              rows={[
                ['G (W/K)', digits(q.center.conductance, 2), span(q.lowG.conductance, q.highG.conductance, 2)],
                ['C (J/K)', digits(q.center.capacity, 1), span(q.highG.capacity, q.lowG.capacity, 1)],
              ]}
            />
            <p>
              The ranges use ±0.20 K per difference. Keep d₁ in both formulas as you vary it. A smaller first
              magnitude and larger second magnitude give the smallest G and largest C. The opposite limits use the
              largest first magnitude and smallest second magnitude. Endpoints are rounded outward.
            </p>
          </>
        )}
        <p>
          This method assumes exact timing and heater power. A second thermal mass, a slow probe or changing
          airflow would require a different model.
        </p>
      </div>
    </details>
  )
}
