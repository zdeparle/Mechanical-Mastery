import {signedRate} from '../entry/bridges/physics2'
import figures,{model} from '../figures/physics2/05'
import type { Week } from '../types'

export default {
  figures,model,
  preparation:[signedRate],
  id: '05',
  title: 'Current, resistance and Joule heating',

  question:
    'A resistance thermometer gives a warmer reading when the measurement current increases. How can an electrical model predict how much of that warming the measurement caused?',
  goals: [
    'Connect signed current and charge conservation to current density and carrier drift.',
    'Derive conductor resistance from material and geometric properties, including a varying cross section.',
    'Relate electrical power to heat generation and quantify a sensor’s self-heating error.',
  ],
  needs: [
    'Integrate a signed rate over time and a flux over a cross section.',
    'Use potential difference and charge to calculate work.',
    'Distinguish a temperature rise from an absolute temperature.',
  ],
  sections: [
    {
      title: 'Follow the charge through a specified surface',
      steps: [
        {
          text: 'Choose a positive direction through a cross section. Current is the rate at which signed charge crosses in that direction. Conventional positive current can arise from positive carriers moving forward or negative carriers moving backward.',
        },
        {
          text: 'For one mobile species with number density n, signed charge q and mean drift velocity v, the current density is nqv. For several species, add their vector contributions. The density n counts carriers per volume and the bold normal in the flux integral sets the direction of positive crossing. Integrate its normal component to find the current.',
          math: String.raw`\mathbf J=nq\mathbf v,\qquad I=\int_A\mathbf J\cdot\mathbf n\,dA,\qquad \Delta Q=\int_{t_1}^{t_2}I(t)\,dt`,
        },
        {
          text: 'In steady flow through a single unbranched conductor, charge does not accumulate in any slice. The current is the same through every section. A narrower part must carry higher average current density.',
        },
        {
          text: 'Carrier drift is an average motion superimposed on microscopic random motion. Its speed alone cannot predict how quickly a change in the electromagnetic field propagates through the circuit.',
        },
      ],
    },
    {
      title: 'Separate material response from geometry',
      steps: [
        {
          text: 'In an isotropic ohmic material, current density is proportional to local electric field. Conductivity σ and resistivity ρ are reciprocals. The material relation is E = ρJ for aligned vectors.',
        },
        {
          text: 'For a uniform wire of length L and area A carrying steady current I, take J = I/A and integrate E along the wire. The voltage drop in the current direction gives V = IR.',
          math: String.raw`R=\rho\frac{L}{A},\qquad R=\int_0^L\frac{\rho(x)}{A(x)}\,dx`,
        },
        {
          text: 'The integral applies to a one-dimensional approximation with approximately uniform current density across each section. Abrupt junctions, contacts and sharp changes may require a separate resistance model.',
        },
        {
          text: 'Over a limited temperature range use R(T) ≈ R₀[1 + α(T − T₀)] for an element with a known coefficient α at reference temperature T₀. Resistivity has units Ω·m while resistance has units Ω. The temperature law is a local approximation.',
        },
      ],
    },
    {
      title: 'Account for the electrical work',
      steps: [
        {
          text: 'When positive current enters the terminal assigned positive voltage, absorbed power equals voltage times current. For an ohmic element electrical work becomes heat.',
          math: String.raw`P=VI=I^2R=\frac{V^2}{R},\qquad \frac{dP}{d\mathcal V}=\mathbf J\cdot\mathbf E=\rho |\mathbf J|^2`,
        },
        {
          text: 'With a fixed resistor, a positive pulse followed by an equal negative pulse can move zero net charge while still heating the resistor. For a linear ramp from −I₀ to +I₀ over time T, use u = t/T. The mean current vanishes by symmetry. The mean of its square is positive.',
          math: String.raw`W=R\int_0^T I(t)^2\,dt=RI_0^2T\int_0^1(2u-1)^2\,du=\frac{RI_0^2T}{3}`,
        },
        {
          text: 'The local expression is power per volume. If area halves at fixed current and fixed resistivity, current density doubles and power per volume quadruples. Power per unit length doubles because each length contains half the original volume.',
        },
        {
          text: 'For a steady thermal path of resistance Rθ in K/W to a fixed bath, a uniform element rises by ΔT = RθP. If R depends on T, solve the power and thermal equations together or state the approximation used.',
        },
        {
          text: 'At fixed current a positive resistance coefficient raises heating as the temperature rises. At fixed voltage the same coefficient reduces heating. Specify the source behavior before predicting thermal feedback. For a temperature measurement also name the temperature in the calibration slope. With fixed I, the element’s voltage changes by I times its resistance change. Sensitivity to the bath additionally depends on how closely element temperature follows bath temperature.',
        },
      ],
    },
  ],
  worked: [
    {
      title: 'A changing current leaves a net transfer',
      prompt:
        'In a small actuator lead, current rises linearly from 0 to +6 mA over 2 ms, stays there for 3 ms, then jumps to −2 mA for 4 ms. Find the net charge crossing in the chosen positive direction.',
      steps: [
        {
          text: 'The triangular contribution is 0.5·2·6 = 6 μC and the plateau adds 3·6 = 18 μC. One mA times one ms equals one μC.',
        },
        { text: 'The reverse interval contributes −8 μC. Net charge is 6 + 18 − 8 = 16 μC.' },
      ],
      check:
        'The integral of the absolute current would give 32 μC of unsigned passage. Net transfer depends on the signed area.',
    },
    {
      title: 'A tapered resistive strip',
      prompt:
        'Model a slowly tapered strip with constant resistivity, thickness h and length L. Its width increases linearly from w to 2w. Neglect end effects and current crowding. Compare with a uniform strip of width w.',
      steps: [
        { text: 'At x the local area is hw(1 + x/L). A length dx has resistance ρ dx divided by that area.' },
        {
          text: 'Integrate along the current direction.',
          math: String.raw`R=\frac{\rho}{hw}\int_0^L\frac{dx}{1+x/L}=\frac{\rho L}{hw}\ln 2`,
        },
        {
          text: 'The ratio to the narrow uniform strip is ln 2 ≈ 0.693. Using the arithmetic mean width would have given 2/3, since averaging width and averaging reciprocal width differ.',
        },
      ],
      check:
        'The resistance lies between one half and one times that of the narrow reference, consistent with the limiting widths.',
    },
    {
      title: 'A resistance sensor warms itself',
      prompt:
        'A resistance element would be 200 Ω at its bath temperature. A constant 2 mA passes through it. The path to the bath has thermal resistance 250 K/W. Estimate the steady self-heating rise using the unheated resistance. Then assess a coefficient of 0.004 K⁻¹.',
      steps: [
        {
          text: 'The electrical power is (0.002)²·200 = 0.0008 W. Multiplying by 250 K/W gives an estimated rise of 0.20 K.',
        },
        {
          text: 'The fractional resistance change at that rise is 0.004·0.20 = 0.0008. Use the warmer resistance in I²R to obtain ΔT = 0.20(1 + 0.004ΔT), with ΔT in kelvins. Moving the feedback term to the left gives (1 − 0.0008)ΔT = 0.20, or about 0.20016 K.',
        },
      ],
      check:
        'The refined result is slightly larger. Fixed current makes the warmer, more resistive element generate a little more heat.',
    },
  ],
  practice: [
    {
      kind: 'number',
      label: 'Signed charge',
      unit: 'coulomb',
      value: -0.6,
      abs: 0.0005,
      slips: [
        {
          value: 0.6,
          feedback: 'The current is directed against the designated normal throughout the interval.',
        },
      ],
      prompt:
        'A constant current of −150 mA flows for 4 s relative to the chosen positive normal. Find the signed charge crossing the surface in coulombs.',
      hint: 'Convert milliamperes to amperes and integrate the constant rate.',
      solution: [{ text: 'The signed charge is −0.150 A times 4 s = −0.600 C.' }],
      check: 'Reversing the chosen surface normal changes the sign without changing how much charge passed.',
    },
    {
      kind: 'choice',
      prompt:
        'An unbranched electron-conducting wire narrows smoothly from area A to A/2. It carries a steady nonzero current, and the mobile electron number density stays uniform. How does the magnitude of average axial drift velocity change?',
      hint: 'Keep the total charge rate fixed as the cross section changes.',
      options: [
        {
          text: 'It doubles.',
          feedback:
            'With n and |q| fixed, |v| = |I|/(n|q|A). Halving area doubles the required drift magnitude.',
        },
        {
          text: 'It stays the same.',
          feedback:
            'That would halve the current through the smaller section and allow charge to accumulate.',
        },
        { text: 'It falls to one half.', feedback: 'The smaller area requires a larger current density.' },
      ],
      correct: 0,
      solution: [
        {
          text: 'Conservation makes I constant. The carrier charge sign determines direction. Its magnitude cancels from the speed ratio, leaving the inverse area ratio.',
        },
      ],
      check:
        'Multiplying the doubled drift magnitude by half the original area recovers the same current magnitude.',
    },
    {
      kind: 'number',
      label: 'Lead resistance',
      unit: 'mΩ',
      value: 68,
      abs: 0.005,
      slips: [
        {
          value: 136,
          feedback:
            'This question specifies one conductor. A separate return of the same length would double the resistance.',
        },
      ],
      prompt:
        'One uniform 2 m conductor has area 0.5 mm² and resistivity 1.7 × 10⁻⁸ Ω·m at the stated temperature. Find its resistance in mΩ.',
      hint: 'One square millimeter is 10⁻⁶ square meters.',
      solution: [{ text: 'Divide 1.7 × 10⁻⁸·2 by 0.5 × 10⁻⁶ to obtain 0.068 Ω, or 68 mΩ.' }],
      check: 'One meter of this wire would measure 34 mΩ at the same temperature.',
    },
    {
      kind: 'number',
      label: 'Electrical power',
      unit: 'μW',
      value: 25,
      abs: 0.005,
      slips: [
        { value: 25000, feedback: 'Square the conversion from milliamperes when squaring the current.' },
      ],
      prompt:
        'A constant 0.50 mA flows through a 100 Ω temperature element. Taking R as fixed, find its dissipated power in μW.',
      hint: 'Use the squared current in amperes before converting watts to microwatts.',
      solution: [{ text: 'P = (0.0005)²·100 W = 25 × 10⁻⁶ W = 25 μW.' }],
      check: 'The voltage drop is 50 mV. Its product with 0.50 mA is also 25 μW.',
    },
    {
      kind: 'choice',
      prompt:
        'A resistor with a positive temperature coefficient warms while held at a fixed nonzero voltage. Which immediate change follows from the electrical model?',
      hint: 'Keep voltage constant in the expression for absorbed power.',
      options: [
        { text: 'Power rises because resistance rises.', feedback: 'That would follow for fixed current.' },
        {
          text: 'Power is independent of resistance.',
          feedback: 'The source holds voltage fixed while current changes.',
        },
        {
          text: 'Power falls because V²/R decreases.',
          feedback: 'At fixed voltage the increase in resistance reduces current and absorbed power.',
        },
      ],
      correct: 2,
      solution: [
        {
          text: 'Ohm’s law gives I = V/R. Multiplying by V shows that power is inversely proportional to R under this constraint.',
        },
      ],
      check: 'A fixed current source would give the opposite feedback, since P = I²R.',
    },
  ],
  assignment: {
    title: 'Choose a readout current for a temperature element',
    brief:
      'A modeled element has R = 100[1 + 0.00385ΔT] Ω, with ΔT its own temperature rise above a fixed bath in K. Its steady thermal resistance to that bath is 1000 K/W. Compare two ideal current settings, 0.50 and 1.00 mA. A reading must keep self-heating at or below 0.080 K while giving intrinsic electrical sensitivity of at least 0.15 mV/K of element temperature.',
    deliverables: [
      'Solve the steady temperature feedback equation exactly for each setting.',
      'Calculate voltage sensitivity to the element temperature at each fixed current. Choose a setting under both conditions.',
      'At the chosen current, find the largest thermal resistance consistent with the heating limit under this model.',
    ],
    review: [
      {
        text: 'Write A = RθI²·100 Ω in kelvins. The steady equation ΔT = A(1 + 0.00385ΔT) gives ΔT = A/(1 − 0.00385A). Both proposed currents give 0.00385A < 1 with A in kelvins. A zero or negative denominator would invalidate a finite positive rise in this linear model. At 0.50 mA the rise is about 0.02500 K. At 1.00 mA it is about 0.10004 K.',
      },
      {
        text: 'At fixed current, dV/dT = I dR/dT = I·0.385 Ω/K. Here T is the element temperature, so the sensitivity refers to the sensing material itself. The two sensitivities are 0.1925 and 0.385 mV/K. Both satisfy the slope condition but only the lower current satisfies the heating condition.',
      },
      {
        text: 'At 0.50 mA and ΔT = 0.080 K, the model gives Rθ = 0.080/[I²·100(1 + 0.00385·0.080)] ≈ 3199 K/W. Changes in mounting or airflow can affect that thermal path.',
      },
    ],
  },
  readings: [
    {
      title: 'OpenStax University Physics 2 · 9.1 Electrical Current',
      url: 'https://pressbooks.online.ucf.edu/osuniversityphysics2/chapter/electrical-current/',
      lookFor: 'Connect the signed charge integral with current density and carrier motion.',
    },
    {
      title: 'OpenStax University Physics 2 · 9.3 Resistivity and Resistance',
      url: 'https://pressbooks.online.ucf.edu/osuniversityphysics2/chapter/resistivity-and-resistance/',
      lookFor: 'Separate the temperature-dependent material coefficient from conductor length and area.',
    },
    {
      title: 'Texas Instruments · A Basic Guide to RTD Measurements, excitation and self-heating',
      url: 'https://www.ti.com/lit/an/sbaa275a/sbaa275a.pdf#page=7',
      lookFor:
        'Read how excitation current, readout sensitivity and self-heating interact in a real resistance measurement.',
    },
  ],
} satisfies Week
