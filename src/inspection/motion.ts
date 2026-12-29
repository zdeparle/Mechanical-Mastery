import { at, number, type Case } from './types'
import { zero } from './exact'

export const motion: Record<string, Case> = {
  '01-01': {
    input: 'seconds',
    metric: 'raw',
    targets: [1.5, 4.5],
    basis: (v, t) =>
      `The belt runs steadily at ${number(v.speed)} m/s. Compare the encoder in millimeters at ${number(100 * t)}% of each run, before the panel labels the count.`,
    explain: ({ outcome, before }) =>
      outcome === 'tie'
        ? 'Both clocks still read zero. The run length can only matter once some time has elapsed.'
        : `Each extra second adds ${number(before.values.speed * 1000)} mm. The same fraction of a longer run gives the belt more time to move.`,
    limit: 'If the roller slips under the belt, its count can change faster than the parcel moves.',
    conditions: [at('At the starting line', {}, 0), at('Halfway through a timed run', { seconds: 2 }, 0.5)],
  },
  '01-02': {
    input: 'speed',
    metric: 'vx',
    targets: [0.6, 1.8],
    basis: (v) =>
      `Both runs follow a straight belt at ${number(v.angle)}° from east. The east sensor reports a signed velocity. West is negative.`,
    identity: (v) =>
      Math.abs(v.angle) === 90
        ? {
            value: 0,
            reason:
              'At exactly 90° to the sensor axis, the eastward projection is zero. The small residual in the raw calculation comes from evaluating cosine.',
          }
        : undefined,
    explain: ({ outcome, before }) =>
      outcome === 'tie'
        ? 'The parcel moves along the north–south aisle. More belt speed changes its north–south velocity alone.'
        : Math.abs(before.values.angle) > 90
          ? 'There is a westward component. A faster belt makes the east reading more negative, even as the parcel covers more ground each second.'
          : 'The belt points partly or wholly east. Its eastward speed is the belt speed multiplied by the cosine of the fixed heading.',
    limit:
      'A turning conveyor changes the heading during the run. One projection cannot describe the whole trip.',
    conditions: [at('A westbound parcel', { angle: 150 }), at('An eastbound parcel', { angle: 30 })],
  },
  '01-03': {
    input: 'back',
    metric: 'x',
    targets: [0.25, 0.85],
    basis: (v, t) =>
      `Read position ${number(v.seconds * t)} s after launch. The tray reverses at ${number(v.reverse)} s. Right is positive, and the return speed is a magnitude.`,
    explain: ({ before, t, outcome }) =>
      outcome === 'tie'
        ? 'There has been no time to travel back. Even at the switch, the two positions still agree.'
        : `The tray has spent ${number(t * before.values.seconds - before.values.reverse)} s returning. A faster return subtracts more from its position, even after it passes the starting mark.`,
    limit:
      'A real drive takes time to reverse. The time spent braking would change the position at the switch.',
    conditions: [
      at('During the outbound leg', { reverse: 3, seconds: 5 }, 0.4),
      at('After the switch', { reverse: 2, seconds: 6 }),
    ],
  },
  '01-04': {
    input: 'height',
    metric: 'miss',
    targets: [0.49, 1.96],
    basis: (v) =>
      `Release from rest at ${number(v.release)} s with gravity 9.81 m/s². Compare the two arrivals, even during replay. Error is positive to the right of the chute. The tray turns at ${number(v.reverse)} s.`,
    explain: ({ before, after }) => {
      const a = before.facts.arrival
      const b = after.facts.arrival
      const turn = before.values.reverse
      const why =
        Math.max(a, b) <= turn
          ? 'Both drops arrive on the way out. More flight time puts the tray farther right.'
          : Math.min(a, b) >= turn
            ? 'Both arrivals are on the return. More flight time lets the tray move farther left.'
            : 'The arrivals straddle the turn. Compare the outward and return distances from the turning point.'
      return `Contact occurs at ${number(a)} s and ${number(b)} s. ${why}`
    },
    limit:
      'A launch velocity or air resistance changes flight time. Close to reversal that can even switch which leg receives the parcel.',
    conditions: [
      at('An early release', { release: 1, reverse: 3 }),
      at('Release at reversal', { release: 3, reverse: 3 }),
    ],
  },
  '02-01': {
    input: 'v3',
    metric: 'average',
    targets: [-0.4, 0.8],
    basis: (v) =>
      `The move lasts ${number(v.duration)} s. Average over the selected window. The controller joins velocity commands with straight ramps. The cursor only locates a mark inside the window.`,
    explain: ({ before }) =>
      [
        'This marker changes the last two ramps. Over the full move, one quarter of its velocity change appears in the average.',
        'The first quarter ends before either affected ramp starts. Its endpoints and elapsed time stay fixed.',
        'Only the second half of this window uses the changed ramp. The new triangle of signed area gives one quarter of the marker change in the average.',
        'The last ramp runs from the revised velocity to rest. Its average is half the velocity at the start of that ramp.',
      ][before.values.window],
    limit:
      'A controller that smooths commands in advance could also change motion before the affected ramps.',
    conditions: [at('Measure the first quarter', { window: 1 }), at('Measure the final ramp', { window: 3 })],
  },
  '02-02': {
    input: 'v2',
    metric: 'aRight',
    targets: [-0.4, 1.2],
    basis: (v, t) =>
      `The shutter is now at ${number(10 + (v.shutter - 10) * t)}% of the move. Read the acceleration immediately after that instant. Each straight velocity ramp lasts ${number(v.duration / 4)} s.`,
    explain: ({ from, to, outcome }) => {
      if (outcome === 'tie')
        return 'The outgoing slope here belongs to the first or last ramp. Moving the halfway marker leaves both of those ramps intact.'
      return to > from === (outcome === 'rise')
        ? 'The next ramp endpoint is the halfway marker. Raising it increases the outgoing acceleration because the time interval stays fixed.'
        : 'The ramp starts at the halfway marker. Raising its starting value lowers the signed slope to the fixed three-quarter command.'
    },
    limit:
      'At a corner the incoming slope can differ. A sensor averaging across the corner would blend both accelerations.',
    conditions: [
      at('Just after the quarter mark', { shutter: 25 }),
      at('Just after halfway', { shutter: 50 }),
    ],
  },
  '02-03': {
    input: 'v3',
    metric: 'distance',
    targets: [-0.8, 0.4],
    basis: (v, t) =>
      `The wheel counter adds motion in either direction. The move lasts ${number(v.duration)} s with straight velocity ramps. Read the counter at ${number(v.duration * t)} s.`,
    explain: ({ t, outcome, from, to }) => {
      if (t <= 0.5)
        return 'The changed marker first affects the ramp out of halfway. The wheels have followed the same commands so far.'
      if (outcome === 'tie')
        return 'The areas under the two speed traces match. Equal wheel travel alone cannot tell you whether the lens finished farther right or left.'
      if (from === -to)
        return 'The two commands have equal speed at the marker. The ramp that reverses direction passes through zero first, so its wheels cover less ground.'
      return 'Count the area on each side of a zero crossing separately. A more negative command can add wheel travel while taking distance off the signed tape.'
    },
    limit: 'A reversal between measured samples could add distance that a straight interpolation misses.',
    conditions: [
      at('Before the last two ramps', {}, 0.4),
      at('A second departure from rest', { v2: 0, v3: 0.4 }),
    ],
  },
  '02-04': {
    input: 'limit',
    metric: 'capacity',
    targets: [0.5, 0.9],
    basis: (v) =>
      `Find the farthest possible stop from rest in ${number(v.duration)} s. Four equal ramps are allowed, with acceleration bounded by ${number(v.accel)} m/s². The recorded command stays fixed.`,
    explain: ({ before, outcome }) => {
      const step = (before.values.accel * before.values.duration) / 4
      return outcome === 'tie'
        ? `The motor can reach only ${number(2 * step)} m/s by halfway. Both speed ceilings leave enough room for that peak.`
        : `Acceleration alone would allow ${number(step)} m/s at the outer markers and twice that at the center. The lower speed ceiling clips at least one marker and reduces the available travel.`
    },
    limit:
      'A drive that limits how fast acceleration can change would need smoother ramps and could lose more travel.',
    conditions: [
      at('A motor slow to accelerate', { duration: 2, accel: 0.2 }),
      at('Enough time to reach speed', { duration: 6, accel: 1 }),
    ],
  },
  '03-01': {
    input: 'boundary',
    metric: 'sumX',
    targets: [0, 1],
    exact: (v, t) =>
      v.angle === 0 || v.angle === 60
        ? zero(
            'The horizontal pull balances drag exactly. At 60° the horizontal component is half the cable force.',
            [v.pull, t],
            [-v.drag, v.angle === 60 ? 2 : 1],
          )
        : undefined,
    basis: (v) =>
      `The loaded sled has a mass of ${number(v.mass)} kg including the rigidly attached 2 kg instrument. Keep the pull and drag fixed at this instant. Sum horizontal forces on the selected body, positive to the right.`,
    explain: ({ outcome, before }) =>
      outcome === 'tie'
        ? 'The net horizontal force vanishes here. Both bodies have zero acceleration, even if the sled is already moving.'
        : `Both bodies accelerate ${before.facts.sumX < 0 ? 'left' : 'right'}. A smaller isolated mass needs a smaller net force in that direction. ${before.values.boundary === 2 ? 'The two pieces exert opposite forces at the mount.' : 'The mount force is internal only when the two pieces are counted together.'}`,
    limit:
      'A compliant mount can let the instrument accelerate differently from the sled, especially during a short pulse.',
    conditions: [
      at('Pull exceeds drag', { pull: 30, angle: 0, drag: 8 }),
      at('Drag exceeds pull', { pull: 5, angle: 0, drag: 8 }),
    ],
  },
  '03-02': {
    input: 'brake',
    metric: 'a',
    targets: [24, 72],
    basis: (v, t) =>
      `Compare signed acceleration at ${number(v.record * t)} s after contact. A constant brake opposes rightward travel and releases as soon as the sled stops.`,
    explain: ({ before, after }) => {
      if (before.reading!.value === 0 && after.reading!.value === 0)
        return 'Both sleds have stopped. The release rule removes the braking force, so a later reading cannot identify which brake acted harder.'
      if (before.reading!.value === 0 || after.reading!.value === 0)
        return 'The stronger brake has already released. Its acceleration is now zero, greater than the negative acceleration on the sled still moving.'
      return 'Both brakes are still engaged. Divide the opposing force by the same mass. More brake force makes the acceleration more negative.'
    },
    limit:
      'If the brake stayed engaged as an active reverse drive, acceleration could remain negative after the first stop.',
    conditions: [
      at('Both sleds moving', { mass: 12, speed: 2, record: 1, brake: 24 }, 0.2),
      at('Between the two stops', { mass: 12, speed: 2, record: 1, brake: 24 }, 0.5),
    ],
  },
  '03-03': {
    input: 'stroke',
    metric: 'power',
    targets: [0.4, 1.2],
    basis: (v) =>
      `Brake from ${number(v.speed)} m/s with a constant force sized for each stroke. Compare the same fraction of each stopping time. The power on the moving sled is negative.`,
    explain: ({ outcome }) =>
      outcome === 'tie'
        ? 'Both sleds are at rest. Power is force times velocity, so a zero end reading can hide very different peak demands.'
        : 'The speeds match at equal fractions of the stop. The longer stroke spreads the same work over more distance, reducing force and bringing signed power closer to zero.',
    limit: 'At equal clock times the speeds need not match. The shorter stop may already be over.',
    conditions: [at('At rest', {}), at('Halfway through both stops', {}, 0.5)],
  },
  '03-04': {
    input: 'profile',
    metric: 'stroke',
    targets: [0, 3],
    basis: (v) =>
      `Compare the complete stops from ${number(v.speed)} m/s. Each force pulse removes all forward momentum in ${number(v.duration)} s. Read the required track length.`,
    explain: ({ outcome }) =>
      outcome === 'tie'
        ? 'Both pulses are symmetric in time. They leave the same average speed, half the entry speed, even though the force peaks differ.'
        : 'The front-loaded ramp removes more speed early. Its mean speed is one third of entry speed. The symmetric pulse averages half, so it needs more track.',
    limit:
      'These distances assume the commanded force reaches the sled immediately. Compliance can shift the impulse later and extend the stroke.',
    conditions: [at('Two symmetric pulses', { profile: 2 }), at('An early force peak', { profile: 1 })],
  },
}
