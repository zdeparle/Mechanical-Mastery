import { at, number, type Case } from './types'
import { exactContact, zero } from './exact'

export const service: Record<string, Case> = {
  '10-01': {
    input: 'density',
    metric: 'head',
    targets: [800, 1100],
    basis: (v, t) =>
      `Hold the tap ${number(v.depth * t)} m below the surface of a still liquid. Keep surface gauge pressure at ${number(v.cover)} kPa. Express the tap pressure as head in meters of each liquid.`,
    identity: (v, t) =>
      v.cover === 0
        ? {
            value: v.depth * t,
            reason:
              'With a vented surface, density and gravity cancel when the pressure is expressed as head.',
          }
        : undefined,
    explain: ({ before }) =>
      before.values.cover === 0
        ? 'A denser liquid creates more pressure per meter of depth. Converting back to meters of that same liquid cancels the density. Both heads equal the tap depth.'
        : before.values.cover > 0
          ? 'The surface pressure adds a positive head to the depth. It takes fewer meters of a denser liquid to supply that extra pressure.'
          : 'The partial vacuum subtracts from the depth contribution. The same pressure deficit takes fewer meters of a denser liquid, so the head rises with density.',
    limit:
      'With layers of different density, calculate the pressure contribution of each layer before choosing a reference liquid for the head.',
    conditions: [at('A pressurized lid', { cover: 15 }), at('A partial vacuum', { cover: -8 })],
  },
  '10-02': {
    input: 'boreA',
    metric: 'a',
    targets: [8, 16],
    basis: (v, t) =>
      `A meter sends ${number(v.share)}% of the current ${number(v.flow * t)} L/min to hose A. Its circular bore runs full. Keep the delivered volume per minute fixed.`,
    explain: ({ outcome }) =>
      outcome === 'tie'
        ? 'No water passes through A at this instant. Both bores give zero mean speed, even if the other branch is flowing.'
        : 'The same volume crosses a larger area in each second. Area grows with diameter squared, so doubling a bore quarters the mean speed.',
    limit:
      'With a passive tee the split depends on path losses. A wider hose could also draw more of the supply.',
    conditions: [
      at('Send all flow to B', { flow: 12, share: 0 }),
      at('Meter 6 L/min into A', { flow: 12, share: 50, boreA: 8 }),
    ],
  },
  '10-03': {
    input: 'flow',
    metric: 'f',
    targets: [2, 6],
    missing: { label: 'Darcy factor', unit: '', when: (v, t) => (v.flow * t) / 60000 === 0 },
    basis: (v, t) =>
      `The pipe bore is ${number(v.bore)} mm. Use water at ${number(t * 100)}% of each flow setting. The pipe length, roughness and fluid properties stay fixed. Compare the dimensionless Darcy factor.`,
    explain: ({ before, after, outcome }) => {
      if (outcome === 'unavailable')
        return 'At zero flow the friction factor is undefined. The pipe loss is still zero. Only the static lift remains in the required head.'
      const a = before.facts.Re,
        b = after.facts.Re
      const why =
        Math.max(a, b) <= 2300
          ? 'In laminar flow, the factor is 64 divided by the Reynolds number. A smaller factor can accompany a larger pressure loss.'
          : Math.min(a, b) >= 4000
            ? 'In this turbulent range a faster flow lowers the factor at fixed roughness. The velocity squared in the loss equation can still make the loss larger.'
            : before.warning || after.warning
              ? 'At least one reading uses interpolation between laminar and turbulent rules. The apparent trend depends on that choice.'
              : 'The two settings lie in different regimes. A single inverse rule for friction factor cannot span both.'
      return `The Reynolds numbers are ${number(a)} and ${number(b)}. ${why}`
    },
    limit:
      'Disturbances near transition can change when turbulence begins. A reading in that band is a model estimate.',
    conditions: [
      at('Two turbulent flows', { flow: 2, bore: 8, roughness: 15 }),
      at('Inside the transition band', { flow: 3.5, bore: 16, roughness: 15 }, 0.5),
    ],
  },
  '10-04': {
    input: 'lossB',
    metric: 'A',
    targets: [0.18, 0.45],
    basis: (v, t) =>
      `Hold the pump at ${number(v.speed * t)}% of rated speed in the closed loop. Both coolers share a pressure drop. Change the resistance of B and watch the flow through A.`,
    explain: ({ outcome }) =>
      outcome === 'tie'
        ? 'At zero pump speed this loop has no driving head. Neither branch carries flow, whatever resistance B presents.'
        : 'Restricting B cuts total flow. The pump then delivers more head and the common line loses less of it. That leaves a larger pressure difference across A.',
    limit:
      'A regulator holding the branch pressure difference constant would keep A’s flow fixed as B clogged.',
    conditions: [
      at('Pump stopped', {}, 0),
      at('Restrict B with the bypass shut', { lossB: 0.18, bypass: 0, speed: 100 }),
    ],
  },
  '11-01': {
    input: 'contact',
    metric: 'joint',
    targets: [0.2, 0.8],
    basis: (v, t) =>
      `The pad and joint conduct the same ${number(v.power * t)} W in steady state. Compare the temperature drop across the joint alone. A drop of 1 K is a drop of one Celsius degree.`,
    explain: ({ outcome }) =>
      outcome === 'tie'
        ? 'No heat crosses the joint. Its resistance cannot produce a temperature drop without a heat current.'
        : 'The joint drop is the heat rate times the contact resistance. A better contact reduces that drop while the same heat still crosses the unchanged pad.',
    limit:
      'If the source temperature were fixed instead of the heat rate, changing the joint would also change how many watts cross the pad.',
    conditions: [
      at('Module switched off', { power: 0 }),
      at('A warmer joint under load', { contact: 0.2, power: 24 }),
    ],
  },
  '11-02': {
    input: 'efficiency',
    metric: 'rise',
    targets: [0.4, 0.9],
    basis: (v, t) =>
      `Hold dissipation at ${number(v.power * t)} W. The exposed base contributes 200 cm². Keep ${number(v.fins)} cm² of added fin area and the same air-side coefficient. Compare the temperature rise over air in kelvins.`,
    explain: ({ before, t }) =>
      !t || !before.values.power
        ? 'With no dissipation the steady base temperature equals the air temperature. Neither fin efficiency produces a temperature rise.'
        : !before.values.fins
          ? 'There are no fins to improve. The exposed base alone carries the heat away.'
          : 'A higher efficiency lets more of the fin area work as if it were at base temperature. The same watts can then leave at a smaller temperature rise.',
    limit:
      'A fin redesign may obstruct the air path. A lower convection coefficient could offset the improvement in efficiency.',
    conditions: [at('A bare base', { power: 20, fins: 0 }), at('An array of fins', { power: 20, fins: 500 })],
  },
  '11-03': {
    input: 'emissivity',
    metric: 'net',
    targets: [0.2, 0.9],
    basis: (v, t) =>
      `Hold the case at ${number(v.surroundings + (v.surface - v.surroundings) * t)} °C in a large black enclosure at ${number(v.surroundings)} °C. Treat the case as gray. Outward radiation is positive.`,
    explain: ({ outcome, before }) =>
      outcome === 'tie'
        ? 'The case and enclosure have the same temperature. The change in emission is balanced by the change in absorption.'
        : before.facts.Ts < before.facts.Tw
          ? 'The wall is hotter. Raising emissivity also raises absorptivity. The case gains more radiant heat, so the outward reading becomes more negative.'
          : 'The case is hotter than the wall. Increasing emissivity increases both exchanges, with the larger gain on the outgoing side.',
    limit:
      'A selective coating under sunlight can absorb short wavelengths differently from the long wavelengths it emits. One gray coefficient would miss that distinction.',
    conditions: [
      at('A cold receiver', { surface: 20, surroundings: 80 }),
      at('A hot emitter', { surface: 80, surroundings: 20 }),
    ],
  },
  '11-04': {
    input: 'h',
    metric: 'T',
    targets: [10, 40],
    basis: (v, t) =>
      `Read the uniform case temperature after ${number(v.duration * t)} s. Keep the air and radiating surroundings at ${number(v.ambient)} °C. The case stores 60 J per kelvin, with ${number(v.power)} W of internal heating.`,
    explain: ({ before, t, outcome, from, to }) => {
      const v = before.values
      if (!t) return 'The initial temperature is prescribed. The air has had no time to change it.'
      if (v.start === v.ambient && v.power === 0)
        return 'The unpowered case starts in equilibrium. With no temperature difference there is no heat flow, so this test cannot identify the air-side coefficient.'
      if (outcome === 'tie')
        return 'The two computed temperatures coincide at this instant. Try sampling earlier. Late in a cooldown, a residual difference can fall below numerical resolution.'
      if (v.start < v.ambient && v.power > 0)
        return 'At first the air heats the cold case. Once internal dissipation drives it above ambient, the air cools it. The ordering of the readings can switch during the run.'
      return to > from === (outcome === 'rise')
        ? 'The case is colder than its surroundings. More convection brings heat in faster, raising the temperature at the same elapsed time.'
        : 'The case is on the warm side of ambient. Stronger convection removes more heat at any given temperature above ambient, lowering the temperature reached here.'
    },
    limit:
      'A hot core and a cool skin respond on different time scales. A single uniform temperature can then conceal the highest temperature.',
    conditions: [
      at('Warm a cold case', { start: 10, ambient: 40, power: 0, duration: 60 }),
      at('Cool a hot case', { start: 80, ambient: 20, power: 0, duration: 60 }),
    ],
  },
  '12-01': {
    input: 'temperature',
    metric: 'min',
    targets: [10, 60],
    exact: (v, t) => exactContact(v.slot, v.slotTol, [v.width], v.tolerance, 80, v.temperature, t),
    basis: (v, t) =>
      `Start both parts at 20 °C and move ${number(t * 100)}% toward each temperature setting. The tongue expands at 80 µm/(m·K) and the slot at 23 µm/(m·K). Pair the widest tongue with the narrowest opening.`,
    explain: ({ outcome }) =>
      outcome === 'tie'
        ? 'The parts are still at their reference sizes. Choosing different final temperatures has yet to change the current gap.'
        : 'The two parts have similar widths. Each kelvin of heating adds more width to the tongue than to the opening. The tight gap therefore shrinks and can become negative.',
    limit:
      'These are free dimensions. Once the parts touch, deformation and contact forces determine the actual fit.',
    conditions: [
      at('At the reference temperature', {}, 0),
      at('A warm-up from the shop floor', { temperature: 20 }),
    ],
  },
  '12-02': {
    input: 'strip',
    metric: 'min',
    targets: [0.01, 0.05],
    exact: (v) =>
      zero(
        'The frame, strips and carriage use all the available width at this corner of the tolerance range.',
        [40],
        [-v.width],
        [-v.tolerance],
        [-2, v.strip],
        [-v.frame],
      ),
    basis: () =>
      'Two 6 mm strips narrow a 52 mm frame. Apply the selected size bound to each strip. Compare the tightest gap the drawing allows across the lot. The gauge still measures one assembly.',
    explain: ({ from, to }) =>
      `Both strips can reach their thick limit together. Changing the bound on each strip by ${number(Math.abs(to - from))} mm changes the minimum opening by twice that amount. The individual gauge reading stays fixed.`,
    limit:
      'Selective pairing could exclude the two thickest strips from the same assembly. That requires an enforced pairing rule.',
    conditions: [
      at('Two tightly controlled strips', { strip: 0.01, frame: 0.02 }),
      at('A wider strip allowance', { strip: 0.05, frame: 0.07 }),
    ],
  },
  '12-03': {
    input: 'paths',
    metric: 'margin',
    targets: [3, 5],
    exact: (v, t) =>
      zero(
        'The thinnest wall exactly fits the specified number of paths with no spare width.',
        [v.cad],
        [-v.cad, 0.01, v.shrink, t],
        [-v.tolerance],
        [-v.pocket],
        [-2, v.paths, v.bead],
      ),
    basis: (v) =>
      `Keep the centered pocket and the thinnest allowed wall at the current shrinkage. Each perimeter path needs ${number(v.bead)} mm of width on each side. Compare the spare width per wall.`,
    explain: ({ before }) =>
      `Each extra path uses ${number(before.values.bead)} mm on one wall and the same amount on the other. Subtract just one pitch per added path when reporting margin on one side.`,
    limit:
      'This budget assumes fixed path width. A slicer using variable line widths could generate a different arrangement. Check the actual toolpath.',
    conditions: [
      at('Add paths at a fine pitch', { paths: 3, bead: 0.36 }),
      at('Remove paths at a coarse pitch', { paths: 5, bead: 0.56 }),
    ],
  },
  '12-04': {
    input: 'hot',
    metric: 'now',
    targets: [50, 75],
    basis: (v, t) =>
      `Read the tight pair ${number(t * 100)}% of the way from 20 °C to each service limit. Use ${v.model ? 'separate expansion coefficients with ±3 µm/(m·K) variation in the print' : 'the frame coefficient for both parts'}. The fixture data stay fixed.`,
    exact: (v, t) =>
      exactContact(40, 0.02, [v.cad, 0.995], v.tolerance, v.model ? v.alpha + 3 : 23, v.hot, t),
    explain: ({ before, after, outcome, t }) => {
      if (!t)
        return 'Both readings are at 20 °C. At that reference point a different upper temperature cannot reveal an expansion mismatch.'
      if (before.values.model)
        return 'For the tight pair, the fastest permitted print expansion acts on the widest tongue. It outgrows the frame. A hotter test therefore leaves less room.'
      if (outcome === 'tie')
        return 'The two cold sizes coincide. Multiplying each by the same expansion factor preserves their match.'
      return Math.min(before.facts.now, after.facts.now) < 0
        ? 'Giving both parts the frame coefficient scales the existing interference with temperature. A negative gap becomes more negative as both sizes expand.'
        : 'With one coefficient, both sizes grow by the same fraction and a positive gap grows with them. The supplied fixture shows why that assumption needs testing.'
    },
    limit:
      'The fixture stops at 60 °C. Any prediction above that temperature needs a hotter trial on independent parts.',
    conditions: [
      at('Use the frame coefficient twice', { model: 0, cad: 39.95, tolerance: 0.08 }),
      at('Use the print coefficient', { model: 1, alpha: 80 }),
    ],
  },
}
