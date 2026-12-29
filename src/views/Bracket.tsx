import { ArrowRight, ChevronRight } from 'lucide-react'
import { Link, digits, readable, useRoute } from '../core/route'
import { restricted } from '../core/take'
import { useSaved } from '../core/vault'
import { Action, Back, Fold, Journal, Mark, Slider, Tag } from '../ui/base'
import { Select } from '../ui/controls'
import { useJourney } from '../core/shelf'
import { Equation } from '../ui/math'
import { checkSolid, type Verdict } from '../rail/bracket'
import { Shop } from './BracketShop'

const challenge = '/harder/06-03'
const changed = challenge + '?part=flanges'
type Recorded = { height: number; verdict: Verdict; proof: string } | null

function Solid({ scene }: { scene: number | null }) {
  const [h, setHeight] = useSaved('bracket-depth', 18)
  const [verdict, vote] = useSaved<Verdict>('bracket-decision', '')
  const [proof, write] = useSaved('bracket-proof', '')
  const [last, save] = useSaved<Recorded>('bracket-checked', null)
  const [limit, select] = useSaved('bracket-limit', 0.5)
  const r = restricted(h, limit)
  const solid =
    last && last.height === h && last.verdict === verdict && last.proof === proof
      ? checkSolid(verdict, proof, h)
      : null
  const minTenth = Math.ceil((r.minH - 1e-10) * 10) / 10
  useJourney({
    id: '06-03',
    route: scene === null ? challenge : challenge + '?from=scene&depth=' + scene,
    name: 'Under the bracket',
    detail: solid?.correct
      ? 'The solid misses the target. Can a different section fit?'
      : 'Can a solid rail fit the space and hold the shot steady?',
    minutes: solid?.correct ? 6 : 8,
  })

  return (
    <div className="page flow">
      <div className="between">
        <Back href="/lesson/06-03">Night shoot</Back>
        <div className="row">
          <Mark id="bracket-solid" title="Under the bracket" />
          <Journal id="bracket-solid" title="Under the bracket" />
        </div>
      </div>
      <div className="stack">
        <Tag>Design change / 06.03</Tag>
        <h1>Under the bracket</h1>
        <p className="lead">
          The rail on edge blocks a new bracket. You have 24 mm of vertical space and the same 400 mm² of
          steel. Can a solid rectangle keep the camera within 0.50 mm of its mark?
        </p>
      </div>
      <div className="split head-rule">
        <section className="stack">
          <h2 className="subhead">Choose a section</h2>
          <p>
            The supports are 1 m apart. The camera applies 100 N at the center. Keep the pin, roller and 200
            GPa steel. Ignore rail weight, shear, local contact and vibration.
          </p>
          {scene !== null && (
            <div className="inkline stack-tight">
              <p>
                The scene used a depth of {readable(scene, 5)} mm.{' '}
                {scene === h ? 'Your trial matches it.' : 'You have a separate trial here.'}
              </p>
              <div className="actions">
                {scene !== h && (
                  <button className="secondary" onClick={() => setHeight(scene)}>
                    Use the scene depth
                  </button>
                )}
                <Link className="link" href="/watch/06-03?chapter=10&mode=read">
                  Return to the scene
                </Link>
              </div>
            </div>
          )}
          <Slider
            label="Vertical height"
            min={6}
            max={24}
            step={0.1}
            value={h}
            set={setHeight}
            unit="mm"
            edit
          />
          <dl className="ledger" aria-live="polite" aria-atomic="true">
            <div>
              <dt>Width</dt>
              <dd>{digits(r.b, 3)} mm</dd>
            </div>
            <div>
              <dt>Center sag</dt>
              <dd>{digits(r.model.sag, 4)} mm</dd>
            </div>
            <div>
              <dt>Second moment</dt>
              <dd>{digits(r.model.I)} mm⁴</dd>
            </div>
          </dl>
          <p>
            The slider tests heights from 6 to 24 mm. Your conclusion must cover every positive height up to
            24 mm. Width follows from area divided by height.
          </p>
          <Equation value={String.raw`b=\frac{A}{h},\qquad I=\frac{Ah^2}{12}`} />
          <Fold title="Calculate the sag by hand">
            <p>
              For a point load P at the middle of a simply supported beam, use L = 1,000 mm, E = 200,000 N/mm²
              and I in mm⁴. A larger I reduces the sag.
            </p>
            <Equation value={String.raw`\delta=\frac{PL^3}{48EI}`} />
            <Link className="link" href="/math/06-03">
              Check the units of I
            </Link>
          </Fold>
        </section>
        <section className="stack">
          <h2 className="subhead">Defend your decision</h2>
          <form
            className="stack"
            onSubmit={(e) => {
              e.preventDefault()
              if (verdict && proof.trim()) save({ height: h, verdict, proof })
            }}
          >
            <fieldset className="choices">
              <legend>Which order should the shop receive?</legend>
              <label>
                <input
                  type="radio"
                  name="decision"
                  checked={verdict === 'build'}
                  onChange={() => vote('build')}
                />
                Cut the rectangle I selected
              </label>
              <label>
                <input
                  type="radio"
                  name="decision"
                  checked={verdict === 'none'}
                  onChange={() => vote('none')}
                />
                No feasible solid rectangle
              </label>
            </fieldset>
            <label className="field">
              Smallest achievable sag in mm, to three decimals
              <input
                inputMode="decimal"
                maxLength={100}
                value={proof}
                onChange={(e) => write(e.target.value)}
                aria-describedby="solid-rule"
              />
            </label>
            <small id="solid-rule">
              Round to the nearest 0.001 mm. An equivalent length with units also works.
            </small>
            <div className="actions">
              <button className="primary" type="submit" disabled={!verdict || !proof.trim()}>
                Check decision <ArrowRight size={17} />
              </button>
            </div>
            <div role="status">{solid && <p className="inkline">{solid.message}</p>}</div>
          </form>
          <Fold title="Show the proof">
            <p>
              At fixed area, I grows with h² over the entire range of positive heights. Use all 24 mm. The
              width is 400/24 ≈ {digits(400 / 24, 4)} mm, so I = {digits(r.best.I, 0)} mm⁴. That leaves{' '}
              {digits(r.best.sag, 6)} mm of sag.
            </p>
            <p>
              A passing solid needs {digits(restricted(24).minH, 2)} mm of height. Even a 1 mm increase in
              clearance would change the decision.
            </p>
          </Fold>
          {solid?.correct && <Action href={changed}>Try a rail with flanges</Action>}
        </section>
      </div>
      <section className="split head-rule">
        <div className="stack">
          <h2 className="subhead">Change one constraint</h2>
          <p>
            Suppose the director accepts a little more movement. Choose a new limit, then test it with the
            same rectangle. The original brief above still uses 0.50 mm.
          </p>
          <Select
            label="Alternative sag limit"
            value={limit}
            set={select}
            options={[
              [0.5, '0.50 mm'],
              [0.55, '0.55 mm'],
              [0.75, '0.75 mm'],
            ]}
          />
          <p role="status">
            At {digits(limit)} mm,{' '}
            {r.possible ? 'a solid section can fit.' : 'the bracket still rules out a solid section.'} In 0.1
            mm steps, the first height that meets this limit is {digits(minTenth, 1)} mm. Your{' '}
            {readable(h, 5)} mm section {r.passes ? 'passes.' : 'misses that target.'}
          </p>
          {r.possible && minTenth !== h && (
            <button className="secondary" onClick={() => setHeight(minTenth)}>
              Test {digits(minTenth, 1)} mm of depth
            </button>
          )}
        </div>
        <div className="stack">
          <h2 className="subhead">Keep the shot. Change the cut.</h2>
          <p>
            The shop can move material into two wide flanges joined by a narrow web. A 4 mm web and two 4 mm
            flanges give {digits(r.flange.sag, 3)} mm of sag at 24 mm overall depth. The flanges would be{' '}
            {readable(r.flange.b)} mm wide.
          </p>
          <p>The space between the bracket cheeks is just 18.40 mm. Which cut would you order?</p>
          {!solid?.correct && <Action href={changed}>Try a rail with flanges</Action>}
        </div>
      </section>
      <Link className="link" href="/projects/rover">
        Try the rover lift <ChevronRight size={18} />
      </Link>
    </div>
  )
}

export function Bracket() {
  const { query } = useRoute()
  if (query.get('part') === 'flanges') return <Shop />
  const raw = query.get('depth') ?? ''
  const depth = query.get('from') === 'scene' && /^\d{1,2}(?:\.\d{1,13})?$/.test(raw) ? Number(raw) : NaN
  return <Solid scene={depth >= 6 && depth <= 24 ? depth : null} />
}
