import figures from '../figures/controls/06'
import {reported} from '../discrete'
import type { Week } from '../types'

export default {
  figures,
  id: '06',
  title: 'Root locus and gain selection',

  question:
    'A desired pair of poles would give a useful oscillation frequency and decay rate. Does any positive real gain place the poles there, and where do the other modes go?',
  goals: [
    'Apply the root-locus angle and magnitude conditions to a candidate closed-loop pole.',
    'Determine real-axis segments, asymptotes and admissible breakaway candidates.',
    'Choose a gain for a specified pole pair and verify every remaining root and relevant zero.',
  ],
  needs: [
    'Factor a transfer function and compute the magnitude and phase of a complex number.',
    'Relate a second-order pole pair to damping and check polynomial stability.',
  ],
  sections: [
    {
      title: 'Separate the adjustable gain from the fixed dynamics',
      steps: [
        {
          text: 'Let a negative feedback loop have real gain K ≥ 0 and fixed real-rational transfer G = N/D with no common factors. For this discussion D has degree n strictly greater than the numerator degree m, and both leading coefficients are positive. Closed-loop poles solve D + KN = 0.',
        },
        {
          text: 'At a finite candidate s away from open-loop poles and zeros the loop must equal −1. A positive real gain cannot change the phase. The angle condition therefore decides whether the location is possible, and the magnitude condition then sets the gain.',
          math: String.raw`\arg G(s)=(2q+1)\pi,\qquad K=\frac1{|G(s)|},\quad q\in\mathbb Z`,
        },
        {
          text: 'Equivalently, evaluate −D(s)/N(s). It must be a positive real number. Adding angles from zeros and subtracting angles from poles is convenient when the factors are known. Each angle uses the vector from the factor location to the candidate.',
        },
        {
          text: 'Predict which of two proposed poles can be reached by adjusting a real gain for G = 1/[s(s + 4)]. Python uses j for the imaginary unit.',
          program: {
            source: `def gain(s):
    return -s*(s+4)
print(gain(-2+3j), gain(-1+3j))`,
            output: '(13+0j) (12-6j)',
            explain:
              'The first candidate gives a positive real gain. The second would require an imaginary component in the gain, so its magnitude alone cannot rescue it.',
          },
        },
      ],
    },
    {
      title: 'Infer the branch structure from the factors',
      steps: [
        {
          text: 'The n branches start at the n open-loop poles when K = 0. As K increases without bound, m branches approach the finite zeros and the other n − m go to infinity. Real coefficients give symmetry about the real axis.',
        },
        {
          text: 'At a real point away from poles and zeros, complex conjugate factors contribute positive products. Each real pole or zero to the right contributes a sign reversal. Thus an odd number of such real factors to the right, counted with multiplicity, gives a positive-gain locus segment.',
        },
        {
          text: 'The branches tending to infinity approach asymptotes. Their angles and common real-axis intercept follow from the leading powers and next coefficients of N and D. Include repeated poles and zeros in the sums.',
          math: String.raw`\theta_q=\frac{(2q+1)\pi}{n-m},\quad \sigma_a=\frac{\sum p_i-\sum z_j}{n-m},\quad q=0,\ldots,n-m-1`,
        },
        {
          text: 'For K(s) = −D(s)/N(s), differentiate D(s) + K(s)N(s) = 0. At a point with dK/ds = 0 this gives D′ + KN′ = 0, precisely the derivative condition for a repeated root. Keep only candidates on the correct segment with nonnegative gain and verify the characteristic equation and its derivative. A stationary point of the algebraic gain curve alone is insufficient.',
        },
      ],
    },
    {
      title: 'Verify the selected design',
      steps: [
        {
          text: 'For a desired damping ratio ζ and natural frequency ωₙ, form the candidate pair −ζωₙ ± iωₙ√(1 − ζ²). If it fails the angle condition, a scalar multiplier cannot place it exactly. Changing the compensator’s poles or zeros changes the available locus.',
        },
        {
          text: 'After selecting a gain, divide the full characteristic polynomial by the target quadratic or solve it independently. A third mode may decay slowly or become unstable. Use Routh or a full root check when a proposed gain is near a stability boundary.',
        },
        {
          text: 'Suppose the desired pair is −2 ± 4i for G = (s + 1)/[(s + 2)(s + 4)(s + 5)]. The characteristic polynomial is s³ + 11s² + (38 + K)s + 40 + K. The pair contributes s² + 4s + 20. The fixed s² coefficient forces the remaining pole to be −7.',
          math: String.raw`(s^2+4s+20)(s+7)=s^3+11s^2+48s+140`,
        },
        {
          text: 'Matching the linear coefficient requires K = 10, while matching the constant requires K = 100. No scalar gain achieves both. This comparison tests phase and magnitude implicitly, without rounding a complex angle.',
        },
        {
          text: 'Even a dominant pair gives an exact canonical overshoot formula only for the matching second-order transfer. A nearby zero can strongly alter the response. Check reference and disturbance paths, tracking accuracy and actuator effort before accepting the gain.',
        },
        {
          text: 'For a simple root, differentiating the characteristic equation with respect to K shows why a nearly repeated root can be sensitive to small gain changes.',
          math: String.raw`\frac{ds}{dK}=-\frac{N(s)}{D'(s)+KN'(s)}`,
        },
      ],
    },
  ],
  worked: [
    {
      title: 'Find where two real poles meet',
      prompt:
        'For G(s) = 1/[s(s + 6)], find the positive-gain real-axis segment, the breakaway gain and the pole pair at K = 25.',
      steps: [
        {
          text: 'Only (−6,0) has an odd number of real factors to its right. On this segment K = −s(s + 6). The derivative −2s − 6 vanishes at s = −3.',
        },
        {
          text: 'The gain there is 9, giving (s + 3)² = 0. At 25 the characteristic equation is (s + 3)² + 16 = 0, so the roots are −3 ± 4i.',
        },
      ],
      check:
        'The two asymptotes have angles ±90° and pass through −3. The real part stays at −3 after the roots become complex.',
    },
    {
      title: 'Test a requested pair without a drawing',
      prompt:
        'For G(s) = 1/[(s + 1)(s + 5)], can positive K reach s = −3 + 2i? Check the conjugate root as well.',
      steps: [
        {
          text: 'At that location the two factors are −2 + 2i and 2 + 2i. Their product is −8, so −D/N = 8.',
        },
        {
          text: 'With K = 8 the polynomial is s² + 6s + 13 = (s + 3)² + 4. Its two roots are exactly −3 ± 2i.',
        },
      ],
      check: 'Adding the roots gives −6, which is fixed by the coefficient of s and independent of K.',
    },
    {
      title: 'Recognize a high-gain instability',
      prompt:
        'For G(s) = 1/[s(s + 1)(s + 5)], determine the asymptote directions and the exact gain at the first positive-gain imaginary-axis crossing.',
      steps: [
        {
          text: 'Three branches have no finite zero to approach. The intercept is −6/3 = −2 and the directions are 60°, 180° and 300°. Two branches eventually move into the right half-plane.',
        },
        {
          text: 'The cubic is s³ + 6s² + 5s + K. Routh gives 0 < K < 30. At K = 30 it factors as (s + 6)(s² + 5), so the pair crosses at ±i√5.',
        },
      ],
      check:
        'Branch direction predicts a problem at large gain. The characteristic calculation locates the crossing exactly.',
    },
  ],
  practice: [
    {
      kind: 'number',
      label: 'Positive gain',
      unit: '',
      value: 10,
      abs: 0.0005,
      slips: [
        {
          value: Math.sqrt(10),
          feedback: 'Each pole distance is √10. The loop denominator multiplies both distances.',
        },
      ],
      prompt:
        'For G(s) = 1/[s(s + 2)] in negative feedback, calculate the gain that places a pole at −1 + 3i.',
      hint: 'Evaluate the complex product −s(s + 2) at the candidate.',
      solution: [{ text: 'The product (−1 + 3i)(1 + 3i) is −10. Thus K = 10, a positive real value.' }],
      check: 'The closed polynomial is (s + 1)² + 9, confirming both poles.',
    },
    {
      kind: 'choice',
      prompt:
        'At a desired pole, evaluating −D(s)/N(s) gives 4 + 2i for a real-rational negative feedback loop. What can a positive real gain accomplish?',
      hint: 'Separate the angle condition from the magnitude condition.',
      options: [
        {
          text: 'A gain of √20 gives the desired pole.',
          feedback: 'That choice fixes magnitude while leaving a phase mismatch.',
        },
        {
          text: 'No real gain places the pole there.',
          feedback: 'The necessary gain is complex. The fixed loop fails the angle condition.',
        },
        {
          text: 'A gain of 4 satisfies the pole equation.',
          feedback: 'Dropping the imaginary component changes the equality.',
        },
      ],
      correct: 1,
      solution: [
        {
          text: 'A positive real multiplier has zero phase. Change the target or redesign the loop dynamics before applying the magnitude condition.',
        },
      ],
      check: 'A valid finite candidate away from singularities must make −D/N real and positive.',
    },
    reported({
      kind: 'number',
      label: 'Asymptote intercept',
      unit: 's⁻¹',
      value: -4,
      abs: 0.0005,
      slips: [
        {
          value: -8,
          feedback:
            'That is the difference of pole and zero sums. Divide by the number of branches heading to infinity.',
        },
      ],
      prompt:
        'Open-loop poles are 0, −4 and −6 s⁻¹. There is one zero at −2 s⁻¹. Find the asymptote intercept on the real axis.',
      hint: 'Subtract the sum of zeros from the sum of poles and divide by n − m.',
      solution: [{ text: 'The numerator is −10 − (−2) = −8 s⁻¹ and n − m = 2. The intercept is −4 s⁻¹.' }],
      check:
        'Two asymptotes extend vertically from this intercept for positive gain and positive leading coefficients.',
    },'nonperiodic rate'),
    {
      kind: 'choice',
      prompt:
        'A negative feedback loop has L(s) = K(s + 2)/[s(s + 5)]. Which open interval lies on the root locus for K > 0?',
      hint: 'Count real poles and zeros strictly to the right of a test point in each interval.',
      options: [
        {
          text: '(−5,−2).',
          feedback: 'The zero at −2 and pole at zero are both to the right, giving an even count.',
        },
        { text: '(0,∞).', feedback: 'No real factors are to the right.' },
        { text: '(−2,0).', feedback: 'Only the pole at zero is to the right, giving an odd count.' },
      ],
      correct: 2,
      solution: [
        {
          text: 'For the listed real factors the transfer is negative between −2 and 0. A positive gain can therefore make it equal −1 there.',
        },
      ],
      check:
        'The separate interval left of −5 also has an odd count, but it was outside the proposed choices.',
    },
    {
      kind: 'number',
      label: 'Breakaway gain',
      unit: '',
      value: 16,
      abs: 0.0005,
      slips: [
        {
          value: 4,
          feedback: 'Four is half the spacing between the poles. They meet at the midpoint s = −6. At that point multiply the two distances of four to recover the required gain.',
        },
      ],
      prompt:
        'For a unity negative feedback loop with L(s) = K/[(s + 2)(s + 10)], find the positive K at which the two real closed-loop poles coincide.',
      hint: 'Require a zero discriminant for the closed quadratic.',
      solution: [
        { text: 'The polynomial is s² + 12s + 20 + K. The discriminant 144 − 4(20 + K) is zero at K = 16.' },
      ],
      check: 'At that gain the polynomial is (s + 6)², so the repeated root lies between the open poles.',
    },
  ],
  assignment: {
    title: 'Place a complex pair without losing the third mode',
    brief:
      'A normalized position-loop design has G(s) = (s + 3)/[s(s + 2)(s + 6)] with a separate nonnegative scalar gain K in negative feedback. Time is in seconds. The requested pole pair is −2 ± i√8.',
    deliverables: [
      'Identify all positive-gain real-axis segments and the asymptote angles and intercept.',
      'Evaluate the angle and magnitude conditions at the requested pair and find the required gain.',
      'Factor the full characteristic polynomial, locate the third root and decide whether the canonical second-order step overshoot is exact for the command transfer.',
    ],
    review: [
      {
        text: 'The real-axis segments are (−6,−3) and (−2,0). Two branches tend to infinity at ±90°, with intercept [−8 − (−3)]/2 = −2.5 s⁻¹.',
      },
      {
        text: 'At s = −2 + i√8, the product s(s + 2)(s + 6) equals −16(1 + i√8). The numerator is 1 + i√8. Therefore G(s) = −1/16 and the required gain is 16. The conjugate follows by real coefficients.',
      },
      {
        text: 'The full polynomial is s³ + 8s² + 28s + 48 = (s + 4)(s² + 4s + 12). The third pole is −4. For unity feedback the command numerator is 16(s + 3). The third pole at −4 and the zero at −3 remain distinct, so the canonical second-order formula does not give exact overshoot.',
      },
    ],
  },
  readings: [
    {
      title: 'Iqbal · Control System Design with Root Locus',
      url: 'https://eng.libretexts.org/Bookshelves/Industrial_and_Systems_Engineering/Introduction_to_Control_Systems_%28Iqbal%29/05%3A_Control_System_Design_with_Root_Locus',
      lookFor:
        'Trace each real-axis rule, asymptote and breakaway condition back to the characteristic polynomial.',
    },
    {
      title: 'Iqbal · Control System Design Objectives',
      url: 'https://eng.libretexts.org/Bookshelves/Industrial_and_Systems_Engineering/Introduction_to_Control_Systems_%28Iqbal%29/04%3A_Control_System_Design_Objectives',
      lookFor: 'Connect pole placement with transient response requirements and their limits.',
    },
    {
      title: 'Åström and Murray · Transfer Functions',
      url: 'https://fbswiki.org/wiki/index.php/Transfer_Functions',
      lookFor:
        'Inspect how additional poles and zeros alter a command response even when its dominant pair is fixed.',
    },
  ],
} satisfies Week
