import { ArrowRight } from 'lucide-react'
import { digits, Link } from '../core/route'
import { useJourney } from '../core/shelf'
import { useSaved } from '../core/vault'
import { Back, Fold, Journal, Mark, Slider, Tag } from '../ui/base'
import { Select } from '../ui/controls'
import { Equation } from '../ui/math'
import {
  checkOrder,
  choices,
  clearance,
  fit,
  maxSag,
  thicknessMax,
  thicknessMin,
  type Fit,
} from '../rail/bracket'
import {
  defaultShop,
  type Instruction,
  type Shot,
  type ShopDraft,
  type SizeList,
} from '../rail/bracketSchema'

const settingNames = {
  plain: 'Original shot',
  liners: 'Two liners',
  cable: 'Cable pull',
  both: 'Both changes',
} as const
const thickness = (t: number) => digits(t, 1) + ' mm'
function trialText(r: Fit) {
  const width = r.fits
    ? 'Total side clearance is ' + clearance(r.gap)
    : 'The flanges exceed the opening by ' + clearance(-r.gap)
  const movement = r.steady
    ? 'The shot has ' + digits(r.margin * 1000, 1) + ' µm of sag allowance left'
    : 'Sag exceeds the limit by ' + digits(-r.margin * 1000, 1) + ' µm'
  return width + '. ' + movement + '.'
}

function returnToSelector() {
  const node = document.getElementById('size-title')
  if (!node) return
  node.focus({ preventScroll: true })
  node.scrollIntoView({ block: 'start', behavior: 'instant' })
}

export function Shop() {
  const [d, save] = useSaved<ShopDraft>('bracket-shop', defaultShop)
  const { order, condition } = d
  const trial = d[order],
    { t, verdict, checked } = trial
  const { rows, passing, lastSteady, firstNarrow } = choices(order, condition)
  const row = fit(t, condition)
  const current = rows.findIndex((s) => s.t === t)
  const start = Math.min(rows.length - 3, Math.max(0, current - 1))
  const near = rows.slice(start, start + 3)
  const answer = checked ? checkOrder(t, order, condition, verdict) : null
  const setSize = (next: number) =>
    save((prev) =>
      next === prev[prev.order].t
        ? prev
        : { ...prev, [prev.order]: { t: next, verdict: '', checked: false } },
    )
  const setMode = (next: SizeList) => save((prev) => ({ ...prev, order: next }))
  const vote = (v: Instruction) =>
    save((prev) => ({ ...prev, [prev.order]: { ...prev[prev.order], verdict: v, checked: false } }))
  const setConditions = (next: Shot) =>
    save((prev) =>
      next === prev.condition
        ? prev
        : {
            ...prev,
            condition: next,
            stock: { t: prev.stock.t, verdict: '', checked: false },
            custom: { t: prev.custom.t, verdict: '', checked: false },
          },
    )
  const confirm = () =>
    save((prev) => {
      const target = prev[prev.order]
      return target.verdict ? { ...prev, [prev.order]: { ...target, checked: true } } : prev
    })
  const step = order === 'stock' ? 0.5 : 0.1
  const name = order === 'stock' ? 'Stock' : 'Custom'
  useJourney({
    id: '06-03',
    route: '/harder/06-03?part=flanges',
    name: 'A narrower rail',
    detail: name + ' cuts · ' + thickness(t) + ' flanges · ' + settingNames[condition],
    minutes: 6,
  })
  return (
    <div className="page flow">
      <div className="between">
        <Back href="/harder/06-03">Under the bracket</Back>
        <div className="row">
          <Mark id="bracket-flanges" title="A narrower rail" />
          <Journal id="bracket-flanges" title="A narrower rail" />
        </div>
      </div>
      <div className="stack">
        <Tag>Shop order / 06.03</Tag>
        <h1>A narrower rail</h1>
        <p className="lead">
          The rail fits under the bracket, but the flanges catch on its sides. Can you fit an I-section into
          the 18.40 mm slot and hold the shot within 0.50 mm?
        </p>
      </div>
      <div className="split head-rule">
        <section className="stack" aria-labelledby="size-title">
          <h2 className="subhead" id="size-title" tabIndex={-1}>
            Choose a cut
          </h2>
          <p>
            Keep 400 mm² of steel and a depth of 24 mm. A 4 mm web joins two equal flanges. Thicken both
            flanges and their width shrinks to keep the area fixed.
          </p>
          <Select
            label="Available cuts"
            value={order}
            options={[
              ['stock', 'Stock · 0.5 mm'],
              ['custom', 'Custom · 0.1 mm'],
            ]}
            set={setMode}
          />
          <Slider
            label="Flange thickness"
            min={thicknessMin}
            max={thicknessMax}
            step={step}
            value={t}
            unit="mm"
            format={thickness}
            set={setSize}
          />
          <label className="field">
            Choose from {rows.length} sizes
            <select value={t} onChange={(e) => setSize(Number(e.target.value))}>
              {rows.map((s) => (
                <option key={s.t} value={s.t}>
                  {thickness(s.t)}
                </option>
              ))}
            </select>
          </label>
          <dl className="ledger">
            <div>
              <dt>Flange width</dt>
              <dd>{digits(row.b, 4)} mm</dd>
            </div>
            <div>
              <dt>Center sag</dt>
              <dd>{digits(row.sag, 6)} mm</dd>
            </div>
            <div>
              <dt>Second moment</dt>
              <dd>{digits(row.I, 1)} mm⁴</dd>
            </div>
          </dl>
          <p className="inkline" role="status" aria-atomic="true">
            <b>{row.passes ? 'Meets both limits.' : 'Revise the cut.'}</b> {trialText(row)}
          </p>
          <div className="scroll">
            <table>
              <caption>Neighboring cuts · all dimensions in mm</caption>
              <thead>
                <tr>
                  <th scope="col">Thickness</th>
                  <th scope="col">Width</th>
                  <th scope="col">Sag</th>
                </tr>
              </thead>
              <tbody>
                {near.map((s) => (
                  <tr key={s.t}>
                    <th scope="row">
                      {digits(s.t, 1)}
                      {s.t === t ? ' · set' : ''}
                    </th>
                    <td>{digits(s.b, 4)}</td>
                    <td>{digits(s.sag, 6)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
        <section className="stack" aria-labelledby="shot-title">
          <h2 className="subhead" id="shot-title">
            Hold the shot
          </h2>
          <p>
            Keep the pin and roller 1 m apart. Use 200 GPa steel. A 100 N camera sits at midspan. The empty
            slot is 18.40 mm wide. Each optional side liner takes 0.04 mm of that width. A taut cable adds 1 N
            downward at the camera.
          </p>
          <Select
            label="Shooting conditions"
            value={condition}
            options={[
              ['plain', settingNames.plain],
              ['liners', settingNames.liners],
              ['cable', settingNames.cable],
              ['both', settingNames.both],
            ]}
            set={setConditions}
          />
          <p>
            <b>{digits(row.width)} mm</b> clear width · <b>{row.load} N</b> load · <b>{digits(maxSag)} mm</b>{' '}
            maximum sag
          </p>
          <fieldset className="choices">
            <legend>What should the shop do?</legend>
            <label>
              <input type="radio" name="order" checked={verdict === 'build'} onChange={() => vote('build')} />
              Cut this size
            </label>
            <label>
              <input type="radio" name="order" checked={verdict === 'none'} onChange={() => vote('none')} />
              Reject every size on this list
            </label>
          </fieldset>
          <p>
            If you reject the list, leave the selector on the thickest available flange that still meets the
            sag limit. Compare its width with the slot.
          </p>
          <div className="actions">
            <button type="button" className="primary" disabled={!verdict} onClick={confirm}>
              Check the order <ArrowRight size={17} />
            </button>
          </div>
          <div role="status" aria-atomic="true">
            {answer && (
              <div className="stack inkline">
                <p>{answer.message}</p>
                {answer.correct && (
                  <Next
                    d={d}
                    select={(value) => {
                      setMode(value)
                      returnToSelector()
                    }}
                    change={(value) => {
                      setConditions(value)
                      returnToSelector()
                    }}
                  />
                )}
              </div>
            )}
          </div>
          <Fold title="Check the full list">
            <p>
              {name} cuts, {settingNames[condition].toLowerCase()}. The first size that clears the bracket is{' '}
              {thickness(firstNarrow.t)}. The last size stiff enough for this shot is{' '}
              {thickness(lastSteady.t)}.
            </p>
            <p>
              {passing.length
                ? 'Flange thicknesses within both limits include ' +
                  passing.map((s) => thickness(s.t)).join(' and ') +
                  '.'
                : 'The two ranges do not overlap on this list.'}{' '}
              Each decision uses unrounded values.
            </p>
          </Fold>
          <Fold title="Why do thicker flanges sag more here?">
            <p>
              Imagine a 4 mm wide strip of steel running through the full 24 mm height. That strip uses 96 mm²
              of area. Each flange has another 152 mm² to distribute on either side of it.
            </p>
            <Equation value={String.raw`b = 4 + \frac{152}{t}`} />
            <p>
              Here b and t are in millimeters. As t grows, b falls. The extra steel extends farther toward the
              neutral axis, where it contributes less to the second moment of area. Thickening a flange while
              keeping its width fixed would be a different problem.
            </p>
            <Equation value={String.raw`I=\frac{b\,(24)^3-(b-4)(24-2t)^3}{12}`} />
            <p>
              Subtract the two open spaces from the outer rectangle. With I in mm⁴ and E in N/mm², the
              centered point load P gives this sag in millimeters.
            </p>
            <Equation value={String.raw`\delta=\frac{P L^3}{48 E I}`} />
          </Fold>
        </section>
      </div>
      <section className="split head-rule">
        <div className="stack">
          <h2 className="subhead">Would the part still fit?</h2>
          <p>
            The model uses exact dimensions and pure elastic bending. Real stock varies. A slight bow, a thick
            coating or a change in the load could use the last few micrometers of margin.
          </p>
          <p>
            These simulated values omit rail weight, shear, local bending, attachment stiffness and
            instability. They describe the exercise only.
          </p>
        </div>
        <div className="stack">
          <Fold title="Try a cut between the marks">
            <Between />
          </Fold>
          <Link className="link" href="/lesson/12-02">
            Check a tolerance stack
          </Link>
          <Link className="link" href="/lesson/06-02">
            Work out the second moment of area
          </Link>
          <Link className="link" href="/projects/rover">
            Include the weight of the rail
          </Link>
        </div>
      </section>
    </div>
  )
}

function Next({
  d,
  select,
  change,
}: {
  d: ShopDraft
  select: (value: SizeList) => void
  change: (value: Shot) => void
}) {
  if (d.order === 'stock')
    return (
      <div className="stack-tight">
        <p>
          A custom cut in 0.1 mm steps may fit between the stock sizes. Keep the present shot conditions and
          try the finer list.
        </p>
        <button className="secondary" onClick={() => select('custom')}>
          Try custom cuts
        </button>
      </div>
    )
  if (d.condition === 'plain')
    return (
      <div className="stack-tight">
        <p>Test the same cut with two liners in the slot. The load stays fixed. Which margin can change?</p>
        <button className="secondary" onClick={() => change('liners')}>
          Add the liners
        </button>
      </div>
    )
  if (d.condition === 'liners' || d.condition === 'cable')
    return (
      <div className="stack-tight">
        <p>Now use both liners and the cable. Which size is left?</p>
        <button className="secondary" onClick={() => change('both')}>
          Test both changes
        </button>
      </div>
    )
  return (
    <p>
      That conclusion applies to the listed cuts. Try a thickness between the marks below before ruling out
      the entire geometry.
    </p>
  )
}

function Between() {
  const examples = [fit(10.62, 'both'), fit(10.64, 'both')]
  return (
    <div className="stack">
      <p>
        Fit both liners and the cable. Suppose another shop could make a flange in 0.01 mm steps. Its dial
        displays 0.50 mm of sag for both trials below. Would you accept both?
      </p>
      <div className="scroll">
        <table>
          <caption>Off-list cuts · 18.32 mm slot and 101 N load</caption>
          <thead>
            <tr>
              <th scope="col">Cut, mm</th>
              <th scope="col">Width, mm</th>
              <th scope="col">Sag, mm</th>
            </tr>
          </thead>
          <tbody>
            {examples.map((s) => (
              <tr key={s.t}>
                <th scope="row">{digits(s.t)}</th>
                <td>{digits(s.b, 4)}</td>
                <td>{digits(s.sag, 6)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p>
        The thinner flange clears the slot and keeps {digits(examples[0].margin * 1000, 3)} µm of sag
        allowance. The thicker one misses the limit by just {digits(-examples[1].margin * 1000, 3)} µm. A more
        precise calculation can resolve this ideal example. The dial alone cannot settle the question on a
        real machine.
      </p>
    </div>
  )
}
