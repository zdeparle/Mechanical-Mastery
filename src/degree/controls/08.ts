import figures from '../figures/controls/08'
import type { Week } from '../types'

export default {
  figures,
  id: '08',
  title: 'Loop shaping with lead and lag compensation',

  question:
    'A velocity loop needs more low-frequency gain to reject a load and more phase margin near crossover. Can a single gain adjustment do both without pushing the crossover into a troublesome frequency range?',
  goals: [
    'Shape a negative feedback loop using lead and lag networks with explicit gain conventions.',
    'Select break frequencies and retune gain at a specified crossover.',
    'Recheck stability, low-frequency accuracy and the cost of high-frequency amplification.',
  ],
  needs: [
    'Calculate frequency response and interpret a phase margin.',
    'Relate the limiting value of sL(s) to ramp tracking in a stable loop.',
  ],
  sections: [
    {
      title: 'Translate the specifications into frequency targets',
      steps: [
        {
          text: 'At low frequencies a large loop magnitude can improve tracking and reduce the effect of slowly varying plant disturbances. Around crossover, phase affects stability margins. At high frequencies excessive gain can transmit measurement noise and make neglected dynamics important.',
        },
        {
          text: 'Choose a target crossover ω_c within the range justified by the plant and sensor models. Evaluate the plant’s magnitude and unwrapped phase there. Determine the gain required for unity magnitude and any additional phase needed to meet the margin target.',
        },
        {
          text: 'A scalar positive multiplier changes magnitude but contributes no phase. It can still change the margin by moving the crossover to a different point on the plant’s phase curve. Any dynamic compensator also changes magnitude, so repeat the crossover calculation.',
        },
        {
          text: 'A frequency target is a design aid. Verify the actual time response, load behavior, delay sensitivity and command effort on the resulting model. In particular, crossover and closed-loop bandwidth need not be identical.',
        },
      ],
    },
    {
      title: 'Center a lead network on the proposed crossover',
      steps: [
        {
          text: 'Use a first-order lead network with a zero at −ω_z and a pole farther left at −ω_p. Here 0 < ω_z < ω_p and the DC gain of the network is one. A separate scalar K sets the overall controller gain.',
          math: String.raw`C_{\rm lead}(s)=\frac{1+s/\omega_z}{1+s/\omega_p},\qquad \alpha=\frac{\omega_z}{\omega_p}<1`,
        },
        {
          text: 'The phase is arctan(ω/ω_z) − arctan(ω/ω_p). Setting its derivative to zero gives ω_z/(ω_z² + ω²) = ω_p/(ω_p² + ω²). Cross multiplication and cancellation of the nonzero break-frequency difference give ω² = ω_zω_p. The phase is positive between its zero limits at low and high frequencies, so this is a maximum. At that point the magnitude is 1/√α.',
          math: String.raw`\omega_m=\sqrt{\omega_z\omega_p},\qquad \sin\phi_{\max}=\frac{1-\alpha}{1+\alpha}`,
        },
        {
          text: 'For a desired lift between 0° and 90°, solve α = (1 − sin φ)/(1 + sin φ). To center the lead at ω_c, place ω_z = ω_c√α and ω_p = ω_c/√α. Adjust K so the product of plant and controller magnitudes equals one there.',
        },
        {
          text: 'Predict the phase and amplitude contribution of this lead at its geometric center. The printed angle is in degrees.',
          program: {
            source: `from math import atan, degrees, hypot, sqrt
z, p = 1, 9
w = sqrt(z*p)
mag = hypot(1,w/z)/hypot(1,w/p)
phase = degrees(atan(w/z)-atan(w/p))
print(w, round(mag, 3), round(phase, 3))`,
            output: '3.0 3.0 53.13',
            explain:
              'The network triples magnitude at 3 rad/s and adds about 53.13°. Its high-frequency gain tends to nine, which matters for sensor noise.',
          },
        },
      ],
    },
    {
      title: 'Add low-frequency gain without hiding its phase cost',
      steps: [
        {
          text: 'Use a lag convention with an earlier pole and later zero. The following form has DC gain β = ω_z/ω_p > 1 and high-frequency gain one. The lag angle is negative for positive frequencies.',
          math: String.raw`C_{\rm lag}(s)=\frac{s+\omega_z}{s+\omega_p},\qquad 0<\omega_p<\omega_z`,
        },
        {
          text: 'Placing both breaks well below the intended crossover often keeps its magnitude near one and limits phase loss there. The low-frequency gain increase can reduce steady tracking error, but the added slow dynamics can delay final settling.',
        },
        {
          text: 'Re-evaluate the complete loop at the intended crossover and solve for K again. Check other possible crossings, any unstable or weakly damped modes and implementation constraints. At high frequency the lead network itself tends to 1/α, so examine the controller path from sensor noise to actuator command.',
        },
        {
          text: 'For a scaled plant 1/(s + 9), use scalar gain 2 and a lead with unit DC gain and breaks at 1.5 and 6. Add a lag with unit high-frequency gain and breaks at 0.15 and 0.6. Express both factors with monic polynomials before testing stability.',
          math: String.raw`C=2\frac{1+s/1.5}{1+s/6}\frac{s+0.6}{s+0.15}=8\frac{(s+1.5)(s+0.6)}{(s+6)(s+0.15)}`,
        },
        {
          text: 'The controller tends to 8 at both zero and infinite frequency. Treating its leading scalar as 2 after this conversion would change the loop. With unity negative feedback the characteristic polynomial is',
          math: String.raw`(s+9)(s+6)(s+0.15)+8(s+1.5)(s+0.6)=s^3+23.15s^2+73.05s+15.3.`,
        },
        {
          text: 'The cubic passes the stability test since all coefficients are positive and 23.15 × 73.05 exceeds 15.3. Equal low- and high-frequency controller gains do not imply a constant response in between.',
        },
        {
          text: 'Equivalent transfer functions can be written with different scalar normalizations. Compare DC and high-frequency gains before copying a numerical K from one convention into another.',
        },
      ],
    },
  ],
  worked: [
    {
      title: 'Place a thirty-degree lead',
      prompt:
        'A design asks for maximum phase lead of 30° at 5 rad/s. Use the unit-DC convention to find both break frequencies and the network magnitude at the center.',
      steps: [
        { text: 'Since sin 30° = 0.5, the ratio α is (1 − 0.5)/(1 + 0.5) = 1/3.' },
        {
          text: 'The zero frequency is 5/√3 ≈ 2.887 rad/s and the pole frequency is 5√3 ≈ 8.660 rad/s. The center magnitude is √3 ≈ 1.732.',
        },
      ],
      check: 'The break-frequency product is 25 (rad/s)² and their geometric mean is exactly 5 rad/s.',
    },
    {
      title: 'Restore the chosen crossover',
      prompt:
        'A plant has frequency response magnitude 0.20 and phase −155° at 6 rad/s in scaled units. A lead network contributes magnitude 2 and +36° there. Choose K for unity loop magnitude and calculate the local phase margin.',
      steps: [
        { text: 'The loop magnitude before scalar adjustment is 0.20·2 = 0.40. Choose K = 1/0.40 = 2.5.' },
        { text: 'The combined phase is −155° + 36° = −119°, giving a local margin of 61° at that crossing.' },
      ],
      check: 'Choosing K = 5 from the plant alone would produce loop magnitude two at the intended crossing.',
    },
    {
      title: 'Quantify a lag penalty',
      prompt:
        'A lag network has pole at −0.2 s⁻¹ and zero at −1 s⁻¹ with high-frequency gain one. Evaluate the DC boost, magnitude and phase contribution at 10 rad/s.',
      steps: [
        {
          text: 'At zero frequency the gain is 1/0.2 = 5. At 10 rad/s the magnitude is √101/√100.04 ≈ 1.0048.',
        },
        {
          text: 'The phase is arctan(10) − arctan(50) ≈ −4.565°. The large low-frequency boost still costs several degrees at the intended crossing.',
        },
      ],
      check:
        'Both numerator and denominator tend to the same leading term as frequency grows. The high-frequency magnitude approaches one.',
    },
  ],
  practice: [
    {
      kind: 'number',
      label: 'Maximum-phase frequency',
      unit: 'rad/s',
      value: 6,
      abs: 0.005,
      slips: [
        { value: 10, feedback: 'Ten is the arithmetic mean. The phase maximum uses the geometric mean.' },
      ],
      prompt:
        'A unit-DC lead network has break frequencies 2 and 18 rad/s. At what angular frequency is its phase contribution maximal?',
      hint: 'Use the square root of the break-frequency product.',
      solution: [{ text: 'The center frequency is √(2·18) = 6 rad/s.' }],
      check: 'Both break frequencies have a ratio of three to the center in opposite directions.',
    },
    {
      kind: 'choice',
      prompt:
        'Which real pole-zero arrangement gives positive phase for a positive-frequency input when the network has positive DC gain?',
      hint: 'The numerator arctangent must exceed the denominator arctangent.',
      options: [
        {
          text: 'A zero at −2 and a pole at −20 in reciprocal seconds.',
          feedback:
            'The zero’s smaller break frequency gives a larger positive phase contribution at each positive frequency.',
        },
        {
          text: 'A pole at −2 and a zero at −20 in reciprocal seconds.',
          feedback: 'The earlier pole creates phase lag.',
        },
        {
          text: 'A coincident pole and zero at −2 in reciprocal seconds.',
          feedback: 'The two phase contributions cancel.',
        },
      ],
      correct: 0,
      solution: [
        {
          text: 'A first-order lead places the zero closer to the origin than the pole for these stable real factors. The DC gain normalization contributes no phase.',
        },
      ],
      check: 'At very low and very high frequencies the extra phase tends to zero.',
    },
    {
      kind: 'number',
      label: 'Scalar gain',
      unit: '',
      value: 4,
      abs: 0.005,
      slips: [{ value: 8, feedback: 'That gain would offset the plant alone. Include the lead magnitude.' }],
      prompt:
        'At a proposed crossover, plant magnitude is 0.125 and lead magnitude is 2. No other dynamics enter the loop. Choose positive K for unity loop magnitude.',
      hint: 'Set K times the product of both magnitudes equal to one.',
      solution: [{ text: 'The unscaled product is 0.25. Its reciprocal is 4.' }],
      check: 'The scaled magnitude is 4·0.125·2 = 1.',
    },
    {
      kind: 'choice',
      prompt:
        'A lag network multiplies a finite DC loop gain by ten and adds a pole near the origin. What check addresses both steady accuracy and transient performance?',
      hint: 'Low-frequency error and transient response measure different properties.',
      options: [
        {
          text: 'Check low-frequency gain for a tenfold rise.',
          feedback: 'That leaves possible slower settling and reduced phase margin unchecked.',
        },
        {
          text: 'Reassess steady error, phase margin and settling.',
          feedback: 'The improvement in steady accuracy comes with changed dynamics.',
        },
        {
          text: 'Assume unit high-frequency gain preserves phase.',
          feedback: 'Unity limiting magnitude does not make phase zero at a finite crossover.',
        },
      ],
      correct: 1,
      solution: [
        {
          text: 'Analyze the full new transfer function, verify stability and check the relevant command and disturbance tests.',
        },
      ],
      check: 'Even a small-residue slow mode can affect a tight final error band.',
    },
    {
      kind: 'number',
      label: 'DC gain',
      unit: '',
      value: 8,
      abs: 0.005,
      slips: [
        {
          value: 0.125,
          feedback:
            'For the given high-frequency normalization the zero frequency is divided by the pole frequency.',
        },
      ],
      prompt: 'A lag network is C(s) = (s + 0.8)/(s + 0.1). Find its DC gain.',
      hint: 'Evaluate the ratio at s = 0.',
      solution: [{ text: 'The ratio is 0.8/0.1 = 8.' }],
      check: 'At high frequency the same transfer tends to one.',
    },
  ],
  assignment: {
    title: 'Meet ramp and margin targets at a fixed crossover',
    brief:
      'Use P(s) = 1/[s(s + 3)] with negative unity feedback and time in seconds. A controller has scalar K and unit-DC lead (1 + s/2)/(1 + s/8). Require gain crossover at 4 rad/s, phase margin at least 65° and steady error at most 0.10 mm for a 1 mm/s ramp. If needed, append lag (s + 0.4)/(s + 0.1) and retune K.',
    deliverables: [
      'Calculate K, phase margin and ramp error for the lead design.',
      'Repeat with lag. Include its actual magnitude and phase at crossover.',
      'Check stability of the revised polynomial and identify one remaining implementation concern.',
    ],
    review: [
      {
        text: 'At 4 rad/s the plant magnitude is 1/20 and the lead contributes 2. Thus K = 10. The phase margin is 180° − 90° − arctan(4/3) + arctan 2 − arctan 0.5 ≈ 73.740°. The ramp constant is K/3, giving error 0.300 mm.',
      },
      {
        text: 'Lag adds magnitude √(16.16/16.01) and phase arctan 10 − arctan 40 ≈ −4.2785°. Set K = 10√(16.01/16.16) ≈ 9.95348. The new margin is 69.461°. For positive frequencies the integrator and lead zero together have squared magnitude 1/ω² + 1/4, strictly decreasing. The other factors in the compensated loop also decrease in magnitude, so this unity crossing is unique. The ramp constant is 4K/3 ≈ 13.2713 s⁻¹ and the error is 0.07535 mm.',
      },
      {
        text: 'The new characteristic is s(s + 3)(s + 8)(s + 0.1) + 4K(s + 2)(s + 0.4). The expanded coefficients in descending order are 1, 11.1, 25.1 + 4K, 2.4 + 9.6K and 3.2K. The Routh first column is approximately 1, 11.1, 56.089, 91.650 and 31.851. All entries are positive. The high-frequency controller gain approaches 4K ≈ 39.81. Check sensor noise and actuator activity before accepting the design.',
      },
    ],
  },
  readings: [
    {
      title: 'Åström and Murray · Frequency Domain Design',
      url: 'https://fbswiki.org/wiki/index.php/Frequency_Domain_Design',
      lookFor:
        'Read how lead and lag elements shape crossover and low-frequency performance in frequency-domain design.',
    },
    {
      title: 'Iqbal · Compensator Design with Frequency Response Methods',
      url: 'https://eng.libretexts.org/Bookshelves/Industrial_and_Systems_Engineering/Introduction_to_Control_Systems_%28Iqbal%29/06%3A_Compensator_Design_with_Frequency_Response_Methods',
      lookFor: 'Compare different pole-zero normalizations and verify each network’s gain and phase.',
    },
    {
      title: 'Åström and Murray · Fundamental Limits',
      url: 'https://fbswiki.org/wiki/index.php/Fundamental_Limits',
      lookFor: 'Look for tradeoffs between low-frequency performance and sensitivity at other frequencies.',
    },
  ],
} satisfies Week
