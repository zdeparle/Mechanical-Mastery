import { at, number, type Case } from './types'
import { cancels, zero } from './exact'

export const structures: Record<string, Case> = {
  '04-01': {
    input: 'force',
    metric: 'M',
    targets: [50, 125],
    basis: (v, t) =>
      `Measure ${number(v.angle)}° from the rightward handle and apply ${number(t * 100)}% of each pull. The separate couple stays at ${number(v.couple)} N·m. Counterclockwise is positive.`,
    exact: (v, t) => {
      const sines: Record<number, number> = { [-90]: -1, [-30]: -0.5, 0: 0, 30: 0.5, 90: 1, 150: 0.5, 180: 0 }
      if (v.angle in sines)
        return zero(
          'The applied couple exactly cancels the pull moment.',
          [v.couple],
          [v.length, v.force, t, sines[v.angle]],
        )
    },
    identity: (v) =>
      v.angle === 180
        ? {
            value: v.couple,
            reason:
              'At 180° the line of pull passes exactly through the pivot. A small nonzero sine in the raw calculation is a numerical residual.',
          }
        : undefined,
    explain: ({ before, outcome, t }) => {
      if (t === 0)
        return 'The pull has yet to start. Only the fixed couple contributes to the applied moment.'
      if (outcome === 'tie')
        return 'A pull along the handle has zero perpendicular arm. Any turning effect here comes from the added couple.'
      return before.values.angle < 0
        ? 'The pull turns the handle clockwise. More force lowers the signed moment, even when an opposing couple keeps the total positive.'
        : 'Only the component across the handle turns it. The upward component grows with pull, adding a positive moment to the fixed couple.'
    },
    limit: 'If the grip shifts along the handle as the force changes, its lever arm also changes.',
    conditions: [
      at('Pull down on the grip', { angle: -30 }),
      at('Pull along the handle', { angle: 180, couple: 5 }),
    ],
  },
  '04-02': {
    input: 'span',
    metric: 'left',
    targets: [2.5, 5.5],
    basis: (v, t) =>
      `Place the lamp ${number(v.position * t)} m from pin A. Move roller B on the same weightless track. A positive reaction pushes up, and the pin is anchored.`,
    explain: ({ before, after, outcome }) => {
      if (outcome === 'tie')
        return 'The lamp is directly over the pin. Its moment about A is zero, so moving the roller cannot transfer any of the load.'
      return Math.min(before.facts.left, after.facts.left) < 0
        ? 'For a lamp beyond B, the roller must push up harder than the lamp weighs. The anchor pulls down at A. A wider span reduces that demand.'
        : 'A farther roller balances the same lamp moment with less upward force. The load left for the pin increases.'
    },
    limit:
      'An unanchored foot would lift where a downward reaction is required. The assumed support system would then be lost.',
    conditions: [
      at('The lamp over A', { position: 0 }),
      at('Move B past the lamp', { position: 4.5, span: 2.5 }),
    ],
  },
  '04-03': {
    input: 'span',
    metric: 'chord',
    targets: [3, 5],
    basis: (v, t) =>
      `Keep the roof rise at ${number(v.height)} m and the current apex load at ${number(v.load * t)} N. Both rafters meet at a central pin. Read tension as positive.`,
    explain: ({ outcome }) =>
      outcome === 'tie'
        ? 'With no applied load or self-weight, the rafters exert no horizontal thrust. The tie is unloaded at either span.'
        : 'Each rafter must still supply half the vertical load. A wider span makes the rafters shallower, increasing the horizontal thrust the tie must balance.',
    limit:
      'Two foundations able to resist horizontal motion could share the thrust with the tie. That split would require stiffness information.',
    conditions: [at('An unloaded frame', {}, 0), at('A low roof under load', { height: 0.5, span: 3 })],
  },
  '04-04': {
    input: 'mu',
    metric: 'force',
    targets: [0.25, 0.65],
    identity: (v, t, to, before) => {
      const mu = Math.min(v.mu, to)
      const atPush = cancels([200, mu], [v.load, mu], [-v.push, t])
      const atLift = cancels(
        [200, mu, v.height],
        [v.load, mu, v.height],
        [-400],
        [-4, v.load],
        [v.load, v.position],
      )
      if (atPush || atLift)
        return {
          value: Math.min(v.push * t, before.facts.tip),
          reason: 'Even the smaller friction limit reaches the requested push or the onset of lift exactly.',
        }
    },
    basis: (v, t) =>
      `The requested push has reached ${number(v.push * t)} N. The stand remains in static equilibrium up to the first slide or lift. Change only the floor’s friction coefficient.`,
    explain: ({ before, after, outcome }) => {
      if (outcome !== 'tie')
        return 'The lower friction limit stops at least one run. More grip can increase the push reached, but only up to the requested force or the onset of lift.'
      if (before.facts.force === before.facts.tip)
        return 'The left foot unloads at the same push on either floor. More grip cannot increase the resisting moment about the right foot.'
      return `Both floors can supply the requested push. Even the lower slip threshold is ${number(Math.min(before.facts.slide, after.facts.slide))} N. Available friction need not all be used.`
    },
    limit:
      'Once a foot lifts or slips, these equilibrium readings no longer predict the motion or the next contact force.',
    conditions: [
      at('High push at the outer edge', { position: 4, height: 3, push: 500, load: 600, mu: 0.25 }),
      at('A centered lamp', { position: 2, height: 2, push: 500, load: 600, mu: 0.25 }),
    ],
  },
  '05-01': {
    input: 'area',
    metric: 'stress',
    targets: [40, 100],
    basis: (v, t) =>
      `Use the same load cell reading of ${number(v.force * t)} kN on both coupons. Compare stress over the original sections in mm². The extension comes from a separate measurement.`,
    explain: ({ outcome }) =>
      outcome === 'tie'
        ? 'The load cell reads zero. Neither cross section carries axial stress from the applied force yet.'
        : 'Each square millimeter carries a smaller share of the same force when the section is larger. One newton per square millimeter is one megapascal.',
    limit: 'The average over the original area misses local stress at a notch or in a necked region.',
    conditions: [
      at('Before the load is applied', {}, 0),
      at('Two sections under 6 kN', { force: 6, area: 40 }),
    ],
  },
  '05-02': {
    input: 'modulus',
    metric: 'plastic',
    targets: [100, 200],
    exact: (v, t) =>
      zero(
        'At first yield all the accumulated strain is still recoverable. The exact plastic strain is zero.',
        [v.peak, Math.min(1, 2 * t), 10, v.modulus],
        [-v.yield],
      ),
    basis: (v) =>
      `Prescribe the same peak strain of ${number(v.peak)}%. The yield stress remains ${number(v.yield)} MPa. The response is elastic up to a flat yield plateau. Read plastic strain accumulated so far.`,
    explain: ({ before, after, outcome }) =>
      outcome === 'tie'
        ? 'Neither specimen has accumulated plastic strain at this point. The strain reached so far fits within both elastic ranges.'
        : `Yield begins at ${number(before.facts.yield)}% and ${number(after.facts.yield)}% strain. The stiffer specimen reaches the same stress at a smaller strain. More of the imposed stretch can then remain after unloading.`,
    limit:
      'With strain hardening, stress keeps climbing beyond yield. The amount recovered on unloading would differ.',
    conditions: [
      at('A small elastic cycle', { peak: 0.04, yield: 250 }),
      at('Unload after yielding', { peak: 0.4, yield: 250, modulus: 100 }),
    ],
  },
  '05-03': {
    input: 'areaA',
    metric: 'B',
    targets: [80, 160],
    basis: (v, t) =>
      `A guided plate pulls both ties without tilting. Tie B starts with ${number(v.slack)} mm of slack. Hold the current total pull at ${number(v.load * t)} kN.`,
    explain: ({ before, after, outcome }) => {
      if (outcome === 'tie')
        return 'Neither setup stretches B beyond its slack. Even at first contact, B carries zero tension.'
      const first = Math.min(before.facts.B, after.facts.B) === 0
      return first
        ? 'A thicker A can take the entire pull before B develops tension. The thinner A stretches enough to bring B into the load path.'
        : 'Both ties are taut. With more area, A is stiffer. At the same total force the plate travels less and B stretches less.'
    },
    limit:
      'If the plate could rotate, the two attachment points could travel different distances. Equal plate motion is essential here.',
    conditions: [
      at('Before B engages', { load: 0.8, slack: 0.05, length: 500, areaA: 80 }),
      at('Both ties taut', { load: 8, slack: 0.05, length: 500, areaA: 80 }),
    ],
  },
  '05-04': {
    input: 'bore',
    metric: 'stress',
    targets: [0, 60],
    basis: (v, t) =>
      `Keep the shaft’s outside diameter at ${number(v.outer)} mm. The bore setting is a percentage of that diameter. Compare outer-surface shear under ${number(v.torque * t)} N·m of torque.`,
    explain: ({ outcome }) =>
      outcome === 'tie'
        ? 'There is no transmitted torque at this instant. Removing material reduces torsional stiffness, but both stress readings are zero.'
        : 'The outer radius stays fixed while the bore removes torsional stiffness. Stress rises as the polar moment falls. The fraction removed from the polar moment is the diameter ratio to the fourth power.',
    limit:
      'A keyway or an off-center bore concentrates stress. The round, concentric formula cannot locate that peak.',
    conditions: [
      at('A free shaft', { torque: 0 }),
      at('A solid shaft under torque', { outer: 24, bore: 0, torque: 80 }),
    ],
  },
  '06-01': {
    input: 'cut',
    metric: 'V',
    targets: [0.3, 0.7],
    basis: (v, t) =>
      `The point load is at ${number(v.position)} m on a 1 m span. Each cut has reached ${number(100 * t)}% of its setting. At the load itself use shear immediately to its right.`,
    explain: ({ before, after, outcome }) => {
      if (!before.values.load)
        return 'The carriage applies no force. Both reactions and the internal shear vanish at every cut.'
      const x = `The cuts are at ${number(before.facts.x)} m and ${number(after.facts.x)} m. `
      return (
        x +
        (outcome === 'tie'
          ? 'Both cuts include the same external forces on the left segment. Moving the cut changes their arms alone.'
          : 'Only one left segment includes the carriage force. The magnitude of the shear change equals the full point load.')
      )
    },
    limit:
      'A load spread over several wheels would change shear at several positions. A continuous contact patch would spread the change over a length.',
    conditions: [
      at('Both cuts left of the wheel', { position: 0.9, cut: 0.7, load: 100 }),
      at('Straddle the wheel', { position: 0.5, cut: 0.7, load: 100 }),
    ],
  },
  '06-02': {
    input: 'web',
    metric: 'y',
    targets: [3, 8],
    basis: (v) =>
      `Use one material throughout. The stem rises ${number(v.depth)} mm to the underside of the cap. The cap is ${number(v.thickness)} mm thick. The reference line can move during replay while the section itself stays fixed.`,
    explain: () =>
      'A wider stem adds area below the old balance line. Its own center stays at half the stem height, so the combined centroid moves toward the foot.',
    limit:
      'If the cap and stem have different elastic moduli, the bending neutral axis must weight stiffness as well as area.',
    conditions: [
      at('A narrow stem and wide cap', { web: 3, flange: 70 }),
      at('A wide stem and narrow cap', { web: 8, flange: 15 }),
    ],
  },
  '06-03': {
    input: 'edge',
    metric: 'stress',
    targets: [0, 1],
    basis: (v, t) =>
      `The 100 N camera is ${number(v.position * t)} m from the pin. Use the same 40 × 10 mm rectangle on a 1 m simple span. Compare bending stress magnitude at the outer fiber.`,
    explain: ({ outcome }) =>
      outcome === 'tie'
        ? 'The load sits on a support. Its reaction closes the force balance at the same point. With rail weight neglected, neither orientation has a bending moment.'
        : 'Turning the rail on edge multiplies its second moment by 16. The outer fiber also moves four times farther from the neutral axis. With the same bending moment, peak stress falls to one quarter.',
    limit:
      'A wheel near a support can still cause local bearing stress. This beam calculation includes bending alone.',
    conditions: [at('Camera on the roller', { position: 1 }), at('Camera at midspan', { position: 0.5 })],
  },
  '06-04': {
    input: 'ends',
    metric: 'critical',
    targets: [0, 1],
    basis: (v) =>
      `Keep a straight ${number(v.length)} m mast with 400 mm² of rectangular area. Neither bending plane has a brace. Compare the ideal threshold, even partway through the loading sweep.`,
    explain: () =>
      'Clamping the base and freeing the tip doubles the effective length compared with two pinned ends. The threshold varies inversely with effective length squared, so it falls to one quarter.',
    limit:
      'Rotational play at a nominally fixed base could lower the threshold. The ideal result also omits crookedness and yielding.',
    conditions: [
      at('Replace two pins on a square mast', { ends: 0, height: 20 }),
      at('Brace the tip and pin the base', { ends: 1, height: 10 }),
    ],
  },
}
