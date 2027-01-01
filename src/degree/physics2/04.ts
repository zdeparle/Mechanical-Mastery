import {gap} from '../entry/bridges/physics2'
import figures,{model} from '../figures/physics2/04'
import type { Week } from '../types'

export default {
  figures,model,
  preparation:[gap],
  id: '04',
  title: 'Capacitive sensing, dielectrics and stored energy',

  question:
    'A moving plate makes one sensor capacitance larger and its companion smaller. Can the two nonlinear readings give a linear position measurement, and can the sensing voltage itself move the plate?',
  goals: [
    'Connect parallel-plate geometry and dielectric properties to charge, capacitance and voltage.',
    'Combine capacitors using charge conservation and interpret the energy stored at fixed charge or fixed voltage.',
    'Derive a differential position signal and calculate electrostatic force with the source condition specified.',
  ],
  needs: [
    'Integrate a uniform electric field to find voltage.',
    'Convert square millimeters, gaps and picofarads to SI units.',
    'Distinguish stored energy from external work in a quasistatic change.',
  ],
  sections: [
    {
      title: 'A geometric relation between charge and voltage',
      steps: [
        {
          text: 'Two isolated conductors carrying equal and opposite charges ±Q can sustain a voltage difference V. For linear dielectrics and fixed geometry the capacitance C is the positive ratio of charge magnitude to voltage magnitude. One farad is one coulomb per volt.',
        },
        {
          text: 'For broad parallel plates of area A and separation d, neglect edge fields. In vacuum the field magnitude inside is Q/(ε₀A). A homogeneous linear dielectric filling the gap has permittivity ε = κ ε₀. Integration across the gap gives',
          math: String.raw`E=\frac{Q}{\epsilon A},\qquad V=Ed,\qquad C=\frac{Q}{V}=\frac{\epsilon A}{d}`,
        },
        {
          text: 'Use ε₀ ≈ 8.85 × 10⁻¹² F/m. The relative permittivity κ is dimensionless. A moving plate can change the gap, overlap area or fraction filled by a dielectric. The simple expression assumes a uniform gap and full overlap over A.',
        },
        {
          text: 'If two materials occupy side-by-side patches spanning the full gap, each patch sees the same plate voltage. If instead they form layers stacked across the gap, the individual drops add to the plate voltage. With no free charge on the internal interface and negligible edge effects, each layer has the same εE normal to the plates. The first arrangement acts in parallel, the second in series.',
        },
        {
          text: 'Parallel capacitors share the same voltage, so their charges add. Series capacitors with initially neutral isolated intermediate nodes carry equal charge magnitudes while voltages add.',
          math: String.raw`C_{\parallel}=\sum_i C_i,\qquad \frac{1}{C_{\rm series}}=\sum_i\frac{1}{C_i}`,
        },
      ],
    },
    {
      title: 'State what stays connected',
      steps: [
        {
          text: 'Adding a small charge dq at intermediate voltage q/C requires work (q/C)dq. Integrate from zero to Q for fixed geometry. The resulting field energy has three equivalent forms.',
          math: String.raw`U=\frac{Q^2}{2C}=\frac12 QV=\frac12 CV^2`,
        },
        {
          text: 'Consider two fixed capacitors, each with a marked terminal. Join the marked terminals through a resistor and the two unmarked terminals together, with no external source. At equilibrium both voltages equal V, measured from the marked side relative to the other. Conserve signed charge on the connected marked side.',
          math: String.raw`C_1V_1+C_2V_2=(C_1+C_2)V`,
        },
        {
          text: 'A 9 nF capacitor initially at +4 V sharing with an uncharged 3 nF capacitor gives 36 nC on 12 nF, hence +3 V. The field energy falls from 72 nJ to 54 nJ. The resistor dissipates the missing 18 nJ during the redistribution. Reversing a charged capacitor would change its signed term in the charge balance.',
        },
        {
          text: 'For an isolated charged capacitor, Q stays fixed. Increasing C lowers both the voltage magnitude and the stored energy. The energy released in a lossless change equals the work of electrical attraction on the moving parts. For an ideal voltage source held at fixed V, the same change draws more charge and raises stored energy.',
        },
        {
          text: 'With fixed Q, the field force along x is −dU/dx = [Q²/(2C²)] dC/dx. Thus it points toward increasing C. With fixed V, the source supplies V dQ = V² dC. The field energy increases by V² dC/2, leaving the other half for mechanical work in a lossless quasistatic change.',
          math: String.raw`F_x=\frac12 V^2\frac{dC}{dx}\quad\text{at fixed voltage}`,
        },
        {
          text: 'A closing gap increases capacitance. The attraction for ideal plates has magnitude εAV²/(2d²). Its direction is toward a smaller gap regardless of voltage polarity. A compliant mechanism can move under the measurement itself.',
        },
      ],
    },
    {
      title: 'Turn two gap measurements into one signed position',
      steps: [
        {
          text: 'Center a movable conductive plate between two identical fixed plates. Let nominal gaps be g. Positive displacement x moves toward the plus electrode. Assume equal areas, equal permittivity, separate capacitance measurements and |x| < g.',
        },
        {
          text: 'The two capacitances vary reciprocally with their gaps. In the normalized difference their common factors and denominators cancel.',
          math: String.raw`C_+=\frac{\epsilon A}{g-x},\quad C_-=\frac{\epsilon A}{g+x},\quad \frac{C_+-C_-}{C_++C_-}=\frac{x}{g}`,
        },
        {
          text: 'The ratio gives a signed position independent of common multiplicative changes. Equal additive stray capacitances cancel from the numerator but remain in the denominator. Unequal stray terms can produce an offset even at zero displacement.',
        },
        {
          text: 'Check that the readout actually supplies the two capacitances under the assumed electrical conditions. A floating center node changes the circuit and can require solving a different voltage division problem.',
        },
      ],
    },
  ],
  worked: [
    {
      title: 'A nominal sensing gap',
      prompt:
        'A vacuum gap is 0.25 mm across a 100 mm² plate. Use ε₀ = 8.85 × 10⁻¹² F/m. At 5 V, find the capacitance, charge magnitude and stored energy.',
      steps: [
        { text: 'Assume two parallel plates with equal overlap area. Neglect fringing. The area is 10⁻⁴ m² and the separation is 2.5 × 10⁻⁴ m. Their ratio is 0.4 m, giving C = ε₀A/d = 3.54 pF.' },
        { text: 'At 5 V the charge is 17.7 pC. The energy is half the charge times the voltage, 44.25 pJ.' },
      ],
      check:
        'A field of 20 kV/m across 0.25 mm reproduces 5 V. Multiplying ε₀E by the plate area reproduces the charge.',
    },
    {
      title: 'Insert a dielectric under two different conditions',
      prompt:
        'A 10 pF vacuum capacitor starts at 6 V. A linear material with κ = 3 completely fills the gap without changing geometry. Compare the final states for an isolated pair and an ideal 6 V supply.',
      steps: [
        { text: 'The final capacitance is 30 pF in either experiment. Initially Q = 60 pC and U = 180 pJ.' },
        {
          text: 'Disconnected, charge stays 60 pC. The new potential is 2 V and the field stores 60 pJ. The field has released 120 pJ.',
        },
        {
          text: 'Connected, charge rises to 180 pC and energy to 540 pJ. The source supplies 6 V times the added 120 pC, or 720 pJ. Half increases the field energy and half is available for mechanical work under the stated idealization.',
        },
      ],
      check:
        'The energy ratio at fixed Q is one third. At fixed V it is three. Both follow from the same energy expression with different constraints.',
    },
    {
      title: 'Resolve voltage across unequal series elements',
      prompt:
        'Connect ideal 4 nF and 12 nF capacitors in series across a total 8 V. The intermediate node starts neutral. Find the voltage magnitude across each.',
      steps: [
        {
          text: 'Their equivalent capacitance is (4·12)/(4 + 12) = 3 nF. Charge magnitude is 3 nF times 8 V = 24 nC on each element.',
        },
        {
          text: 'Voltage magnitudes are 24/4 = 6 V and 24/12 = 2 V. The smaller capacitor carries the larger voltage.',
        },
      ],
      check:
        'The individual stored energies 72 and 24 nJ sum to 96 nJ, equal to one half of 3 nF times 8² V².',
    },
  ],
  practice: [
    {
      kind: 'number',
      label: 'Capacitance',
      unit: 'pF',
      value: 17.7,
      abs: 0.005,
      slips: [{ value: 8.85, feedback: 'The relative permittivity doubles the vacuum capacitance.' }],
      prompt:
        'A fully filled ideal plate capacitor has κ = 2, area 500 mm² and gap 0.5 mm. Use ε₀ = 8.85 × 10⁻¹² F/m. Find the capacitance in pF.',
      hint: 'Convert area and gap separately. Their ratio should have dimensions of length.',
      solution: [{ text: 'A/d = 0.0005 m²/0.0005 m = 1 m. Multiplying by 2ε₀ gives 17.7 pF.' }],
      check: 'Doubling the gap at fixed area would reduce this value to 8.85 pF.',
    },
    {
      kind: 'choice',
      prompt:
        'An isolated charged parallel-plate capacitor has its gap doubled slowly with vacuum maintained. Ignore fringing. What happens to stored energy?',
      hint: 'Identify the quantity preserved when the capacitor is disconnected.',
      options: [
        {
          text: 'It halves because C halves.',
          feedback: 'That reasoning uses a fixed voltage. The insulated plates retain their charge.',
        },
        {
          text: 'It stays constant because Q is fixed.',
          feedback: 'Work is required to separate the attracting plates.',
        },
        {
          text: 'It doubles because energy varies as 1/C at fixed Q.',
          feedback: 'The energy Q²/(2C) increases as the gap opens.',
        },
      ],
      correct: 2,
      solution: [
        {
          text: 'With fixed area and permittivity, doubling separation halves C. The same charge then requires twice the voltage, giving twice the stored energy.',
        },
      ],
      check:
        'In this ideal case the field magnitude stays unchanged while the volume containing that field doubles.',
    },
    {
      kind: 'number',
      label: 'Stored energy',
      unit: 'pJ',
      value: 90,
      abs: 0.005,
      slips: [
        {
          value: 180,
          feedback:
            'At fixed capacitance, voltage grows linearly with accumulated charge. Its average over charge from zero to the final value is half the final voltage, even if the current varies in time.',
        },
      ],
      prompt:
        'An ideal 5 pF capacitor reaches 6 V from an initially uncharged state. Find final stored energy in pJ.',
      hint: 'Use half the capacitance times voltage squared.',
      solution: [{ text: 'U = 0.5·5·36 = 90 pJ using pF and V.' }],
      check: 'The final charge is 30 pC. Multiplying by the voltage averaged over charge, 3 V, gives 90 pJ.',
    },
    {
      kind: 'number',
      label: 'Signed displacement',
      unit: 'μm',
      value: 25,
      abs: 0.005,
      slips: [
        { value: -25, feedback: 'The larger plus-side capacitance indicates a smaller plus-side gap.' },
      ],
      prompt:
        'An ideal differential gap sensor has g = 100 μm. The measured capacitances are C+ = 15 pF and C− = 9 pF. Positive motion closes the plus gap. Find displacement in μm.',
      hint: 'Divide the signed difference by the sum, then multiply by g.',
      solution: [{ text: 'The ideal equal-area gaps share one dielectric and have no fringing. Their capacitances vary as 1/(g − x) and 1/(g + x). The normalized difference is x/g = (15 − 9)/(15 + 9) = 1/4, so x = +25 μm.' }],
      check: 'The inferred gaps 75 and 125 μm give a capacitance ratio 125/75 = 15/9.',
    },
    {
      kind: 'choice',
      prompt:
        'A voltage source holds a lossless capacitor at a fixed positive voltage while a mechanical displacement increases its capacitance. How does the energy balance close?',
      hint: 'Compare V dQ with d(CV²/2) at fixed V.',
      options: [
        {
          text: 'Half of the source work increases stored field energy.',
          feedback: 'The source supplies V² dC and the field gains V² dC/2.',
        },
        {
          text: 'The field supplies the change without source work.',
          feedback: 'At fixed voltage an increasing capacitance stores more energy.',
        },
        {
          text: 'All source work increases the stored field energy.',
          feedback: 'This would leave no work available to the force in the moving coordinate.',
        },
      ],
      correct: 0,
      solution: [
        {
          text: 'The extra charge is V dC. Multiplying by source voltage gives V² dC. Subtract the field-energy increase to obtain the available mechanical work in the ideal change.',
        },
      ],
      check:
        'A voltage polarity reversal leaves the force and energy expressions unchanged because both contain V².',
    },
  ],
  assignment: {
    title: 'Audit common stray capacitance in a position probe',
    brief:
      'A centered movable plate has a 200 μm nominal gap on each side and matched plate areas of 200 mm². Assume vacuum with ε₀ = 8.85 × 10⁻¹² F/m and no edge fields. True displacement is +40 μm toward the plus plate. Each independent measurement includes an extra fixed 2 pF in parallel. A readout uses nominal gap times measured difference divided by measured sum.',
    deliverables: [
      'Find the ideal capacitances and show what the ideal readout returns.',
      'Recompute the indicated displacement with the two stray terms. Report the signed bias and the correction if both terms are known.',
      'Explain whether a zero-position check would expose this error. Propose a second calibration point.',
    ],
    review: [
      {
        text: 'The gaps are 160 and 240 μm. Capacitances are 11.0625 and 7.375 pF. The difference divided by the sum is 0.2 and the ideal readout returns +40 μm.',
      },
      {
        text: 'For a common stray capacitance Cₛ the signed numerator is unchanged, while the denominator grows by 2Cₛ. The indicated position is the true position times (C₊ + C₋)/(C₊ + C₋ + 2Cₛ). Measured difference 3.6875 pF divided by 22.4375 pF gives an indicated displacement about +32.87 μm and a bias about −7.13 μm. Subtract 2 pF from each raw reading before normalization.',
      },
      {
        text: 'Equal additive terms leave the zero-position numerator at zero. Test at a known finite displacement such as +40 μm, and reverse the position to check whether the error reverses as expected.',
      },
    ],
  },
  readings: [
    {
      title: 'OpenStax University Physics 2 · 8.1 Capacitors and Capacitance',
      url: 'https://pressbooks.online.ucf.edu/osuniversityphysics2/chapter/capacitors-and-capacitance/',
      lookFor: 'Follow the derivation from surface charge through field to voltage and capacitance.',
    },
    {
      title: 'OpenStax University Physics 2 · 8.3 Energy Stored in a Capacitor',
      url: 'https://pressbooks.online.ucf.edu/osuniversityphysics2/chapter/energy-stored-in-a-capacitor/',
      lookFor: 'Compare the integrated work and stored field energy of an ideal capacitor.',
    },
    {
      title: 'MIT 6.007 · Energy method for finding forces',
      url: 'https://ocw.mit.edu/courses/6-007-electromagnetic-energy-from-motors-to-lasers-spring-2011/bb0b652d60dca5e0aa6da65e8428b81c_MIT6_007S11_forces.pdf#page=5',
      lookFor:
        'Trace where the external electrical source enters the work balance during a mechanical change.',
    },
  ],
} satisfies Week
