import { at, number, type Case } from './types'
import { cancels, sameMountIndex, zero } from './exact'

export const machines: Record<string, Case> = {
  '07-01': {
    input: 'radius',
    metric: 'speed',
    targets: [8, 16],
    basis: (v, t) =>
      `The motor starts at ${number(v.speed)} rpm and changes speed at ${number(v.rate)} rpm/s. Read signed belt velocity at ${number(v.duration * t)} s. The belt grips the pulley without slip.`,
    explain: ({ before, outcome }) =>
      outcome === 'tie'
        ? 'The motor is stationary at this instant. Changing the pitch radius cannot give a stationary pulley a belt speed.'
        : before.facts.omega < 0
          ? 'The motor has reversed. A larger radius feeds more belt backward per turn, making the velocity more negative.'
          : 'Each radian of motor rotation feeds one pitch radius of belt. At this positive rotation rate, a larger pulley delivers more belt per second.',
    limit:
      'These comparisons prescribe motor speed. Under a torque limit the larger radius can also change the rate the motor reaches.',
    conditions: [
      at('Before reversal', { speed: 300, rate: -1200, duration: 0.5 }, 0.25),
      at('After reversal', { speed: 300, rate: -1200, duration: 0.5 }),
    ],
  },
  '07-02': {
    input: 'radius',
    metric: 'force',
    targets: [8, 12.5],
    basis: (v) =>
      `A ${number(v.mass)} kg head shares the drive torque with a rotor of ${number(v.rotor)} kg·mm² inertia. Keep the drive and drag torques fixed. Read the belt force on the head.`,
    identity: (v, _t, to, before) =>
      cancels([v.rotor], [-v.mass, v.radius, to]) && v.torque !== v.drag
        ? {
            value: before.facts.force,
            reason:
              'The two radii multiply to rotor inertia divided by head mass. Their force denominators match exactly.',
          }
        : undefined,
    explain: ({ before, outcome, control }) => {
      const v = before.values
      if (v.torque === v.drag)
        return 'The drive torque just balances drag. There is no net torque left to accelerate either the rotor or the head.'
      if (outcome === 'tie')
        return `The product of these radii is ${number(v.rotor / v.mass)} mm², equal to rotor inertia divided by head mass. The smaller pulley gains leverage but spends more torque accelerating the rotor. The effects balance.`
      const peak = Math.sqrt(v.rotor / v.mass)
      if (peak < control.min)
        return `The ideal peak is at ${number(peak)} mm, below the ${control.min} mm minimum. Over the available range, a larger pulley always sacrifices more leverage than it gains by slowing the rotor.`
      if (peak > control.max)
        return `The ideal peak is at ${number(peak)} mm, beyond the ${control.max} mm maximum. The heavy rotor takes less torque with each increase in radius. Belt force rises throughout the available range.`
      return `The strongest pull occurs at ${number(peak)} mm. Below that radius the rotor takes too much torque. Above it the pulley gives less force per unit of torque.`
    },
    limit:
      'A heavier replacement pulley would add rotational inertia and shift the radius that gives the strongest pull.',
    conditions: [
      at('A radius pair with matched leverage', {
        mass: 0.2,
        rotor: 20,
        radius: 8,
        torque: 0.08,
        drag: 0.02,
      }),
      at('A heavier rotor', { mass: 0.2, rotor: 50, radius: 8, torque: 0.08, drag: 0.02 }),
    ],
  },
  '07-03': {
    input: 'damping',
    metric: 'offset',
    targets: [0, 0.1],
    basis: (v, t) =>
      `Release the head from ${number(v.amplitude)} mm with zero velocity. Sample the signed error ${number(120 * t)} ms later. Change the damping ratio of this single vibration mode.`,
    explain: ({ t, before, after }) => {
      if (!t)
        return 'At release, the displacement is prescribed and velocity is zero. Damping has had no time to change the motion.'
      if (before.facts.offset * after.facts.offset < 0)
        return 'The two releases are on opposite sides of zero. Damping changes the timing of each crossing as well as the decay of the peaks.'
      return 'Damping makes the envelope decay faster and shifts the phase. Even a smaller excursion can give a higher signed reading when the head is on the negative side.'
    },
    limit:
      'One sample cannot establish a decay rate. A second vibration mode could also shift the zero crossings.',
    conditions: [
      at('At release', {}, 0),
      at('Near the first negative peak', { mass: 0.2, stiffness: 80, damping: 0 }, 0.04),
    ],
  },
  '07-04': {
    input: 'delay',
    metric: 'steady',
    targets: [4, 8],
    basis: (v) =>
      `Use the ${number(v.frequency)} Hz periodic drive at its steady response. The delay separates the two copies in a split command. The replay cursor belongs to the separate corner test.`,
    exact: (v) => {
      const halfCycles = Math.round((v.frequency * v.delay) / 500)
      if (v.profile === 1 && halfCycles % 2)
        return zero(
          'Two equal waves exactly half a cycle apart cancel. A numerical sine residual can remain.',
          [v.frequency, v.delay],
          [-500, halfCycles],
        )
    },
    identity: (v, _t, to, before) => {
      if (v.profile !== 1) return
      const matched = [to, -to].some((d) =>
        cancels(
          [v.frequency, v.delay],
          [v.frequency, d],
          [-1000, Math.round((v.frequency * (v.delay + d)) / 1000)],
        ),
      )
      if (matched)
        return {
          value: before.exact?.value ?? before.facts.steady,
          reason:
            'For equal command weights these phases have the same cosine. The resultant amplitudes match.',
        }
    },
    explain: ({ before, outcome }) => {
      const v = before.values
      if (!v.profile)
        return 'A single command has no delayed copy. The spacing control cannot affect this response until a split command is selected.'
      if (outcome === 'tie')
        return 'The two spacings give the same size of combined periodic drive. The individual waves can still arrive at different phases.'
      return v.profile === 1
        ? `One cycle lasts ${number(1000 / v.frequency)} ms. The two equal drives reinforce one another a whole cycle apart and cancel half a cycle apart.`
        : 'Spacing changes both the phase and the weight of the second command. Compensation matches a decaying free oscillation. A steady sinusoid keeps its amplitude.'
    },
    limit:
      'A force applied directly to the frame would bypass the command timing. A low response here would give no guarantee against that disturbance.',
    conditions: [
      at('Two equal drives at 50 Hz', { profile: 1, frequency: 50, delay: 4 }),
      at('Two equal drives at 100 Hz', { profile: 1, frequency: 100, delay: 4 }),
    ],
  },
  '08-01': {
    input: 'idler',
    metric: 'power',
    targets: [0, 1],
    basis: (v, t) =>
      `Drive the same external gear pair at ${number(v.speed)} rpm and ${number(v.torque * t)} N·m. Each mesh transmits ${number(v.efficiency * 100)}% of the incident power. Compare delivered power magnitudes.`,
    explain: ({ before, t }) => {
      if (!t)
        return 'The shafts are turning without applied torque. Power is zero through either train under this loss model.'
      if (before.values.efficiency === 1)
        return 'Each mesh is ideal. Adding a gear reverses the output direction once more while preserving the power magnitude.'
      return 'An idler adds one mesh. Its tooth count cancels from the speed ratio, but power passes through a second imperfect contact.'
    },
    limit:
      'Bearing drag can consume power even when transmitted torque is very small. A constant efficiency per mesh omits that loss.',
    conditions: [
      at('Ideal teeth', { efficiency: 1 }),
      at('A second lossy mesh', { idler: 0, efficiency: 0.9 }),
    ],
  },
  '08-02': {
    input: 'scatter',
    metric: 'highStretch',
    targets: [5, 25],
    basis: (v, t) =>
      `Apply ${number(v.torque * t)} N·m to a 10 mm bolt. The nominal nut factor stays at ${number(v.factor)}. Treat the spread as a bound on that factor. Use elastic stretch over ${number(v.length)} mm.`,
    explain: ({ outcome }) =>
      outcome === 'tie'
        ? 'Before torque is applied, every nut factor gives zero tension. No spread in elastic stretch can appear yet.'
        : 'The smallest nut factor produces the highest tension for a given torque. Widening the interval lowers that factor, increasing the longest possible stretch.',
    limit:
      'Yield or thread damage would invalidate the elastic stretch estimate. The interval gives no probability for either extreme.',
    conditions: [
      at('Before tightening', {}, 0),
      at('A long elastic grip', { length: 90, torque: 16, factor: 0.2 }),
    ],
  },
  '08-03': {
    input: 'preload',
    metric: 'bolt',
    targets: [6, 14],
    basis: (v, t) =>
      `Keep the axial pull at ${number(v.load * t)} kN. While the faces touch, the bolt takes ${number(100 * v.fraction)}% of each extra increment of pull. Compare its total tension.`,
    explain: ({ before, after, outcome }) => {
      if (outcome === 'tie')
        return 'The faces carry no compression at either preload. With contact lost, the bolt carries the entire pull and the two tensions coincide.'
      return Math.min(before.facts.clamp, after.facts.clamp) === 0
        ? 'One setup retains clamp. The bolt in that setup must balance the pull plus the force still exerted by the compressed faces. The other bolt carries only the pull.'
        : 'Both joints retain clamp. The same added bolt force sits on top of different initial tensions, so the preload difference remains in the bolt reading.'
    },
    limit:
      'Prying or local opening can bend the bolt before the whole interface separates. This model resolves axial force alone.',
    conditions: [
      at('Both interfaces open', { load: 32, fraction: 0.25 }),
      at('Both interfaces compressed', { load: 4, fraction: 0.25, preload: 6 }),
    ],
  },
  '08-04': {
    input: 'fraction',
    metric: 'index',
    targets: [0.15, 0.4],
    identity: (v, _t, to, before) =>
      sameMountIndex(v, to)
        ? {
            value: before.facts.index,
            reason:
              'The larger of the two endpoint indices is exactly equal in both designs. At either preload, the index is proportional to nine times peak bolt tension minus seven times minimum tension.',
          }
        : undefined,
    basis: (v) =>
      `Keep the pull cycle at ${number(v.minimum)}–${number(v.maximum)} kN. Recheck the entire preload range for each bolt load fraction. The fatigue index combines stress amplitude and mean stress over a full cycle.`,
    explain: ({ before, after, outcome, from, to }) => {
      if (outcome === 'tie')
        return before.values.minimum === 0
          ? 'At zero pull the bolt returns to its initial tension. When opening also fixes the peak at the full pull, neither end of that stress range depends on the closed-joint fraction.'
          : 'The same maximum index can hide different load sharing. Check the preload that sets each maximum and whether clamp remains at peak pull.'
      if ((outcome === 'rise') === to > from)
        return 'While the faces stay compressed, a larger fraction sends more of each load swing into the bolt. Here the worst combination of amplitude and mean stress grows.'
      const low = before.facts.critical,
        high = after.facts.critical
      const critical =
        low === high
          ? `Both maxima occur at ${number(low)} kN preload.`
          : `The governing preload moves from ${number(low)} to ${number(high)} kN.`
      return `When the faces open at peak pull, the bolt carries the full load. A larger fraction can raise the low tension and narrow the stress swing. ${critical}`
    },
    limit:
      'This index screens one ideal axial cycle. A load spectrum, local thread stress or loss of preload requires a different fatigue assessment.',
    conditions: [
      at('Closed contact throughout', { torque: 24, scatter: 0, minimum: 2, maximum: 12 }),
      at('Contact lost at peak pull', { torque: 10, scatter: 0, minimum: 2, maximum: 12 }),
    ],
  },
  '09-01': {
    input: 'volume',
    metric: 'n',
    targets: [0.9, 2.1],
    basis: (v, t) =>
      `Start with 0.050 mol in 1.20 L. The ${v.valve ? 'regulator holds absolute pressure' : 'charge is sealed'}. Keep the current gas temperature at ${number(300 + (v.temperature - 300) * t)} K. Both runs start at the same piston position.`,
    explain: ({ before, t }) =>
      !t
        ? 'The piston has yet to move. Both charges still have the starting inventory.'
        : before.values.valve
          ? 'To maintain pressure at the same temperature, a larger volume needs proportionally more molecules. The regulator supplies or removes gas.'
          : 'The piston moves without passing molecules through the boundary. A larger volume lowers absolute pressure while the amount of gas stays fixed.',
    limit:
      'A leak changes a sealed inventory. A slow regulator can also miss its pressure target during the stroke.',
    conditions: [at('Close the valve', { valve: 0 }), at('Open the pressure regulator', { valve: 1 })],
  },
  '09-02': {
    input: 'ratio',
    metric: 'stored',
    targets: [0.8, 2.2],
    basis: (v) =>
      `Keep the ideal gas sealed and start at 300 K. Use ${['an isothermal', 'a constant-pressure', 'a reversible adiabatic'][v.process]} path. Compare the signed internal energy changes at the current fraction of each stroke.`,
    explain: ({ before, t }) =>
      !t
        ? 'Both strokes are still at the initial volume and temperature. There has been no change in stored energy.'
        : [
            'Internal energy of this ideal gas depends on temperature alone. With temperature fixed, heat transfer exactly balances the work done by the gas.',
            'At fixed pressure a larger volume needs a higher absolute temperature. The gas therefore stores more energy.',
            'There is no heat transfer. The gas does more work at the larger volume, leaving less internal energy. Compression supplies work to the gas.',
          ][before.values.process],
    limit:
      'A real gas can store energy in molecular interactions that depend on density. The ideal temperature-only relation then needs revision.',
    conditions: [at('Constant pressure', { process: 1 }), at('Insulated reversible stroke', { process: 2 })],
  },
  '09-03': {
    input: 'order',
    metric: 'work',
    targets: [0, 1],
    basis: (v) =>
      `Start both paths at 300 K. One leg changes temperature at fixed volume and one changes volume at fixed temperature. Each leg takes half the replay. Compare work by the gas so far, positive for expansion. The target temperature is ${number(v.temperature)} K.`,
    explain: ({ before, t }) => {
      if (!t || before.values.ratio === 1)
        return 'The piston has swept no volume along either path. A temperature change at a stationary piston contributes no boundary work.'
      if (t <= 0.5)
        return 'Only the volume-first path has moved the piston so far. Its work is positive during expansion and negative during compression.'
      if (t < 1)
        return 'The volume-first stroke is complete. The other piston is still moving at its target temperature. Compare both the volume swept and the temperature of each stroke.'
      if (before.values.temperature === 300)
        return 'Both moving strokes occur at the same temperature. Reordering a leg with no temperature change leaves the boundary work unchanged.'
      return before.values.ratio > 1
        ? 'The endpoints now match. On the hotter expansion, pressure is higher at every volume and the gas delivers more work.'
        : 'The endpoints now match. The hotter compression requires more work from the piston. Work done by the gas is therefore more negative.'
    },
    limit:
      'This assumes a slow piston with gas pressure balancing the external load. A rapid stroke would require the actual boundary pressure history.',
    conditions: [
      at('Finish with an expansion', { ratio: 1.5, temperature: 450 }),
      at('Finish with a compression', { ratio: 0.75, temperature: 450 }),
    ],
  },
  '09-04': {
    input: 'recovery',
    metric: 'entropy',
    targets: [20, 80],
    basis: (v) =>
      `Count entropy generated over one complete ideal engine cycle between ${number(v.hot)} K and ${number(v.cold)} K. The regenerator stores and returns a fraction of the heat exchanged at constant volume.`,
    explain: () =>
      'Whatever the store fails to recover must come from the hot reservoir and return to the cold one. More recovery reduces that irreversible transfer. The gas still completes the same pressure–volume loop.',
    limit:
      'Pressure loss through a real heat store would add entropy and reduce the useful work. Perfect heat recovery alone would then be insufficient.',
    conditions: [
      at('A weak heat store', { recovery: 10, hot: 550 }),
      at('A nearly complete recovery', { recovery: 95, hot: 650 }),
    ],
  },
}
