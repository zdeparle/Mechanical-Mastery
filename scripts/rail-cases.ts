import { strict as assert } from 'node:assert'
import { access } from 'node:fs/promises'
import { restricted } from '../src/core/take'
import { survey, bounds } from '../src/rail/stations'
import { stand, startStand, profile } from '../src/rail/contact'
import { checkSolid, choices, fit, conditions, orders } from '../src/rail/bracket'
import { gaugePath, stopPath } from '../src/rail/transfer'

const bench = '/harder/06-03'
/** These are four optional experiments within lesson 06.03. They do
 * not create new skills, new assessment families or new chapter labs. */
export const railCases = [
  {
    route: bench,
    question: 'Can any solid rectangle pass the height restriction?',
    view: 'Bracket',
    model: 'src/core/take.ts',
    test: 'bracket',
  },
  {
    route: bench + '?part=flanges',
    question: 'Which thickness can the shop actually cut?',
    view: 'BracketShop',
    model: 'src/rail/bracket.ts',
    test: 'bracket',
  },
  {
    route: gaugePath,
    question: 'Can the camera clear its mark while another part of the rail rubs?',
    view: 'RailSurvey',
    model: 'src/rail/stations.ts',
    test: 'railTransfer',
  },
  {
    route: stopPath,
    question: 'How much weight can a third support actually take?',
    view: 'RailStand',
    model: 'src/rail/contact.ts',
    test: 'railContact',
  },
].map(({ view, test, ...item }) => ({
  ...item,
  view: 'src/views/' + view + '.tsx',
  test: 'tests/core/' + test + '.test.ts',
}))

export async function checkRailCases() {
  assert.equal(new Set(railCases.map((s) => s.route)).size, 4)
  await Promise.all(railCases.flatMap((s) => [s.view, s.model, s.test]).map((path) => access(path)))
  assert.equal(restricted(24).possible, false)
  assert(checkSolid('none', '543 µm', 24).correct)
  const expected = [[10.6, 10.7], [10.7], [10.6], []]
  let cuts = 0
  for (const order of orders) {
    for (const [i, condition] of conditions.entries()) {
      const list = choices(order, condition)
      assert.deepEqual(
        list.passing.map((r) => r.t),
        order === 'stock' ? [] : expected[i],
      )
      cuts += list.rows.length
    }
  }
  assert.equal(cuts, 464)
  assert(fit(10.62, 'both').passes && !fit(10.64, 'both').passes)
  assert.deepEqual([bounds.scan.last, bounds.camera.last], [52, 112])
  const reading = survey(false, 100, 100)
  assert(!reading.cameraExceeded && reading.spanExceeded && reading.place !== null)
  const trial = stand({ ...startStand, loadAt: 100, stopAt: reading.place! })
  assert(trial.atStop <= 0.5 + 1e-12 && profile(trial).max > 0.5)
  const center = stand(startStand)
  assert(Math.abs(center.C - 84) < 1e-9)
  const quarter = stand({ ...startStand, gap: 0, loadAt: 250 })
  assert.equal(quarter.state, 'liftB')
  assert(quarter.B === 0 && Math.abs(quarter.rightDrop + 1.171875) < 1e-9)
  return { railCases: railCases.length, railCutChecks: cuts }
}
