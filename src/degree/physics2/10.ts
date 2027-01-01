import {components} from '../entry/bridges/physics2'
import figures,{model} from '../figures/physics2/10'
import type { Week } from '../types'

export default {
  figures,model,
  preparation:[components],
  id: '10',
  title: 'Inductance, oscillation and AC response',

  question:
    'A coil with a small winding resistance draws less alternating current than a DC calculation predicts. Could placing a capacitor in series increase the current and magnify the voltage across the coil?',
  goals: [
    'Relate flux linkage to self-inductance and mutual inductance and calculate magnetic energy.',
    'Predict an RL current transient and the frequency of energy exchange in an ideal LC circuit.',
    'Use RMS phasors to compare current, phase and real power in a driven series RLC circuit.',
  ],
  needs: [
    'Track the polarity of induced emf from Faraday’s law.',
    'Use the elementary exponential response of a first-order system.',
    'Read a sinusoid’s amplitude and phase, and resolve a vector along two perpendicular axes.',
  ],
  onPaper: {
    after: 'Compute the steady sinusoidal response',
    title: 'Voltage limits inside a resonant circuit',
    ask: 'What is the largest RMS source voltage that meets a 9 V RMS limit on each reactive element? A sinusoidal source initially set to 3 V RMS drives an ideal series RLC circuit at resonance. Resistance is 6 Ω. The inductor and capacitor each have reactance magnitude 24 Ω. Keep frequency fixed.',
    steps: [
      {
        text: 'Take current as the phase reference. At resonance the reactances cancel in the series impedance, leaving a real resistance.',
        math: '\\tilde I=\\frac{3}{6+i(24-24)}=0.50\\ \\mathrm A',
      },
      {
        text: 'Each element sees the full series current. Both voltage magnitudes exceed the limit even though their phasor sum is zero.',
        math: '\\tilde V_L=12i\\ \\mathrm V,\\qquad \\tilde V_C=-12i\\ \\mathrm V',
      },
      {
        text: 'Limit the current first. At resonance the source supplies precisely the resistive drop.',
        math: '\\begin{aligned}I_{\\max}&=\\frac9{24}\\ \\mathrm A=0.375\\ \\mathrm A\\\\V_{s,\\max}&=6I_{\\max}=2.25\\ \\mathrm V\\end{aligned}',
      },
    ],
    verify:
      'At this setting the source supplies 2.25 × 0.375 = 0.84375 W. The resistor dissipates exactly that power. The ideal reactive elements exchange energy with no net absorption over a cycle.',
  },
  sections: [
    {
      title: 'Recover the current history from flux linkage',
      steps: [
        {
          text: 'For a fixed geometry in a linear magnetic regime, a winding’s flux linkage can be proportional to its own current, NΦ = Li. The coefficient L is inductance in henries. With current entering the terminal marked positive, the required voltage across an ideal inductor is L di/dt.',
        },
        {
          text: 'The induced emf around the winding opposes the current change. The passive terminal voltage has the opposite sign because it is the drop required to sustain that change. Finite terminal voltage gives continuous current through a fixed positive inductance.',
        },
        {
          text: 'Power into the ideal inductor is Li di/dt. Integrating from zero current gives the stored magnetic energy. Let a second winding link flux from the first through a mutual inductance of magnitude M. Mark one end of each coil so rising current entering the marked end of coil 1 makes the marked end of open coil 2 positive. In those references v₂ = M di₁/dt. Reversing one reference reverses this sign. For M = 4 mH, a rise of 30 A/s produces +0.120 V.',
          math: String.raw`U_B=\frac12 Li^2,\qquad v_L=L\frac{di}{dt}`,
        },
        {
          text: 'For a constant source V applied to series R and L, loop balance gives L di/dt + Ri = V. With positive R, subtract the steady solution V/R. The remaining current obeys a decay law with rate R/L, so the time constant is L/R.',
          math: String.raw`i(t)=\frac VR+\left(i(0)-\frac VR\right)e^{-Rt/L}`,
        },
      ],
    },
    {
      title: 'Allow the field energy to move between two stores',
      steps: [
        {
          text: 'Connect an ideal charged capacitor to an ideal inductor with no source or resistance. Choose the capacitor charge q so its signed derivative is the loop current. The loop equation takes the same form as the undamped spring equation.',
          math: String.raw`Lq''+q/C=0,\qquad \omega_0=\frac1{\sqrt{LC}}`,
        },
        {
          text: 'Magnetic energy Li²/2 and electric energy q²/(2C) exchange while their sum stays constant. At maximum charge the current vanishes. At zero charge the magnitude of current is largest.',
        },
        {
          text: 'Adding a positive series resistance gives a term Rq′ in the free equation. Its instantaneous dissipation is Ri². A source sustaining sinusoidal motion must replace the energy lost on average.',
        },
      ],
    },
    {
      title: 'Compute the steady sinusoidal response',
      steps: [
        {
          text: 'Write i for the imaginary unit in a phasor calculation, with i² = −1. A complex number a + ib is a point with horizontal component a and vertical component b. Its length is √(a² + b²). Its angle φ is measured counterclockwise from the positive real axis, keeping the quadrant of both components.',
          math: String.raw`a+ib=r(\cos\phi+i\sin\phi)=re^{i\phi},\qquad r>0`,
        },
        {
          text: 'Multiplying two such numbers multiplies their lengths and adds their angles, by the sine and cosine addition rules. Division by a nonzero number divides the lengths and subtracts its angle. Taking the real part after a rotation through ωt gives r cos(ωt + φ).',
        },
        {
          text: 'A phasor stores amplitude and phase in a complex number. Here the phasor magnitude is the root-mean-square or RMS value. For a voltage phasor Ṽ, recover the waveform as √2 times the real part of Ṽ exp(iωt). The factor √2 follows because the cycle average of cos² is one half. Multiplication by iω represents a derivative, so an inductor has impedance iωL and a capacitor has impedance 1/(iωC).',
        },
        {
          text: 'In series, the current phasor is common. Add complex voltage drops before taking magnitudes.',
          math: String.raw`Z=R+i\left(\omega L-\frac1{\omega C}\right),\qquad \widetilde I=\frac{\widetilde V}{Z}`,
        },
        {
          text: 'Take a 10 V RMS reference at zero phase and Z = 4 + 3i Ω. Multiply the numerator and denominator by the conjugate, which reverses the imaginary component. The denominator becomes 4² + 3². The current has magnitude 2 A and angle −36.87°. Multiplying it back by Z gives 10 + 0i V.',
          math: String.raw`\widetilde I=\frac{10}{4+3i}=\frac{10(4-3i)}{(4+3i)(4-3i)}=(1.6-1.2i)\ \mathrm A`,
        },
        {
          text: 'When the imaginary part is positive, current lags source voltage. When negative, current leads. At ω₀ the reactances cancel in this series model. For fixed voltage amplitude and constant positive R the current magnitude peaks there.',
        },
        {
          text: 'Real power is the cycle average of instantaneous power. It depends on the phase difference φ. An ideal reactive element returns its stored energy each cycle.',
          math: String.raw`P=V_{\rm rms}I_{\rm rms}\cos\phi=I_{\rm rms}^2R,\qquad \cos\phi=\frac{R}{|Z|}`,
        },
        {
          text: 'An ideal transformer with both windings linking the same changing flux has an RMS voltage ratio equal to the turns ratio. Conservation of real power in the lossless model gives the inverse current magnitude ratio for a resistive load. DC steady current produces no sustained secondary emf.',
        },
      ],
    },
  ],
  worked: [
    {
      title: 'A coil responds to a voltage step',
      prompt:
        'An ideal 40 mH inductance in series with 8 Ω starts with zero current. A 4 V step is applied. Find the current and stored energy at 5 ms.',
      steps: [
        { text: 'The final current is 4/8 = 0.5 A. The time constant is 0.040/8 = 0.005 s.' },
        {
          text: 'At one time constant the current is 0.5(1 − 1/e) ≈ 0.3161 A. The stored energy is 0.5·0.040·0.3161² ≈ 0.00200 J.',
        },
      ],
      check:
        'At switch-on the slope is V/L = 100 A/s. Current itself starts at zero despite the voltage step.',
    },
    {
      title: 'An ideal exchange of stored energy',
      prompt:
        'A 100 μF capacitor initially at 4 V transfers energy into a 10 mH inductor. The initial current is zero. Find the peak current magnitude and when it first occurs in a lossless model.',
      steps: [
        {
          text: 'Initial energy is 0.5·100 × 10⁻⁶·4² = 0.0008 J. Equate it to LI²/2 at zero capacitor charge to obtain 0.4 A.',
        },
        {
          text: 'The natural angular frequency is 1/√(0.010·0.0001) = 1000 rad/s. The first transfer completes after a quarter period π/(2·1000) s ≈ 1.571 ms.',
        },
      ],
      check:
        'The initial charge is 0.0004 C. Differentiating q₀ cos(1000t) gives a current amplitude of 0.4 A.',
    },
    {
      title: 'Power and phase below resonance',
      prompt:
        'At a given frequency a series branch has R = 12 Ω, inductive reactance 8 Ω and capacitive reactance magnitude 17 Ω. The source is 6 V RMS. Find RMS current, its phase relative to voltage and average power.',
      steps: [
        {
          text: 'The impedance is 12 − 9i Ω, magnitude 15 Ω. The current magnitude is 0.4 A. The impedance angle is about −36.87°, so current leads voltage by 36.87°.',
        },
        { text: 'Average power is 0.4²·12 = 1.92 W. Power factor is 12/15 = 0.8.' },
      ],
      check:
        'The product 6·0.4 = 2.4 volt-amperes exceeds the average power. Multiplying it by the power factor recovers 1.92 W.',
    },
  ],
  practice: [
    {
      kind: 'number',
      label: 'Time constant',
      unit: 'ms',
      value: 3,
      abs: 0.0005,
      slips: [
        {
          value: 333.3333,
          feedback: 'R/L is a rate in inverse seconds. The requested time is its reciprocal.',
        },
      ],
      prompt:
        'A modeled winding has L = 60 mH and total series resistance 20 Ω. Find its RL time constant in ms.',
      hint: 'Convert inductance to henries and divide it by resistance.',
      solution: [{ text: 'τ = 0.060/20 s = 0.003 s = 3 ms.' }],
      check: 'H/Ω equals seconds because a henry is a volt-second per ampere.',
    },
    {
      kind: 'choice',
      prompt:
        'A fixed positive ideal inductance is carrying nonzero current when its terminal voltage changes by a finite step. Which statement applies immediately?',
      hint: 'Integrate v = L di/dt over a vanishing interval.',
      options: [
        {
          text: 'Current drops discontinuously to zero.',
          feedback: 'An instantaneous current change would require an impulse of voltage.',
        },
        {
          text: 'Current stays continuous and its slope jumps.',
          feedback:
            'A finite voltage sets a finite slope. It cannot supply a finite voltage-time area in zero time.',
        },
        {
          text: 'Both current and slope remain unchanged.',
          feedback: 'A sustained nonzero terminal voltage changes the current.',
        },
      ],
      correct: 1,
      solution: [
        {
          text: 'The change in current is the voltage integral divided by L. The integral across an ordinary finite step tends to zero with the integration interval.',
        },
      ],
      check: 'Continuity of current also keeps the magnetic energy continuous at the switch.',
    },
    {
      kind: 'number',
      label: 'Angular frequency',
      unit: 'rad/s',
      value: 2000,
      abs: 0.005,
      slips: [
        {
          value: 2000 / (2 * Math.PI),
          feedback: 'That is the frequency in cycles per second. This field requests the angular frequency.',
        },
      ],
      prompt:
        'A series branch contains L = 5 mH and C = 50 μF. Find the angular frequency where its reactances cancel.',
      hint: 'Set ωL equal to 1/(ωC) and choose the positive root.',
      solution: [
        { text: 'The product LC is 2.5 × 10⁻⁷ s². Its square root is 0.0005 s, so ω₀ = 2000 rad/s.' },
      ],
      check: 'At that frequency both reactance magnitudes are 10 Ω.',
    },
    {
      kind: 'number',
      label: 'Average power',
      unit: 'W',
      value: 1.5,
      abs: 0.0005,
      slips: [
        { value: 3, feedback: 'For a sinusoid the mean squared current is half the peak current squared.' },
      ],
      prompt:
        'A series branch carries sinusoidal current of peak 0.50 A through its only loss, a resistance of 12 Ω. Find cycle-average dissipated power.',
      hint: 'Convert peak current to RMS before squaring.',
      solution: [
        { text: 'The mean squared current is 0.50²/2 = 0.125 A². Multiplying by 12 Ω gives 1.5 W.' },
      ],
      check: 'Instantaneous peak power is 3 W. The cycle average is half that peak.',
    },
    {
      kind: 'choice',
      prompt:
        'An ideal transformer has twice as many turns on its secondary as on its primary. A sinusoidal source drives it with a resistive load attached. How do the secondary RMS voltage and current compare with the primary magnitudes?',
      hint: 'Use the turns ratio for voltage and preserve real power.',
      options: [
        { text: 'Both double.', feedback: 'That would multiply power by four in an ideal lossless device.' },
        {
          text: 'Voltage halves and current doubles.',
          feedback: 'That corresponds to half as many secondary turns.',
        },
        {
          text: 'Voltage doubles and current halves.',
          feedback:
            'The secondary has twice the total flux linkage at the same flux per turn. The inverse current ratio preserves power.',
        },
      ],
      correct: 2,
      solution: [
        {
          text: 'Each turn links the same time-varying flux. Doubling the turn count doubles induced voltage. For the resistive load, conservation of average power halves the corresponding current.',
        },
      ],
      check: 'The load impedance reflected to the primary is one quarter of the actual secondary resistance.',
    },
  ],
  assignment: {
    title: 'Audit voltage magnification in a resonant pickup model',
    brief:
      'An ideal sinusoidal source of 2 V RMS drives series elements R = 5 Ω, L = 50 mH and C = 20 μF. Assume all loss is in R. A paper-model criterion limits each reactive element to 15 V RMS. Compare angular frequencies 500 and 1000 rad/s after transients have died out.',
    deliverables: [
      'Compute the impedance, current and average power at each frequency.',
      'Determine the individual RMS voltage magnitudes across L and C. Explain how either can exceed the source voltage.',
      'At the resonant setting, find the greatest RMS source voltage meeting the reactive-element criterion.',
    ],
    review: [
      {
        text: 'At 500 rad/s, ωL = 25 Ω and 1/(ωC) = 100 Ω. Thus Z = 5 − 75i Ω. The RMS current is 2/√(5² + 75²) ≈ 0.02661 A. Squaring it and multiplying by 5 Ω gives about 0.00354 W. At 1000 rad/s, the reactances cancel, Z = 5 Ω, current is 0.4 A and power is 0.8 W.',
      },
      {
        text: 'At 500 rad/s the coil and capacitor magnitudes are about 0.665 and 2.661 V. At resonance each is 20 V. Those two voltages are 180° apart and cancel in the phasor sum. Both exceed the individual 15 V limit.',
      },
      {
        text: 'Resonant reactance is 50 Ω per element, so the allowed current magnitude is 15/50 = 0.30 A. The source voltage must then be at most 0.30·5 = 1.50 V RMS under these ideal assumptions.',
      },
    ],
  },
  readings: [
    {
      title: 'OpenStax University Physics 2 · 14.4 RL Circuits',
      url: 'https://pressbooks.online.ucf.edu/osuniversityphysics2/chapter/rl-circuits/',
      lookFor: 'Compare the initial and final current in a resistive-inductive branch.',
    },
    {
      title: 'OpenStax University Physics 2 · 14.5 Oscillations in an LC Circuit',
      url: 'https://pressbooks.online.ucf.edu/osuniversityphysics2/chapter/oscillations-in-an-lc-circuit/',
      lookFor: 'Write the exchange between electric and magnetic energy at a quarter of a natural period.',
    },
    {
      title: 'OpenStax University Physics 2 · 15.3 RLC Series Circuits with AC',
      url: 'https://pressbooks.online.ucf.edu/osuniversityphysics2/chapter/rlc-series-circuits-with-ac/',
      lookFor: 'Account for the signs of inductive and capacitive impedances in a series branch.',
    },
    {
      title: 'OpenStax University Physics 2 · 15.6 Transformers',
      url: 'https://pressbooks.online.ucf.edu/osuniversityphysics2/chapter/transformers/',
      lookFor: 'Use the shared core flux to relate the two winding voltages.',
    },
  ],
} satisfies Week
