import figures from '../figures/controls/05'
import {discrete} from '../discrete'
import type { Week } from '../types'

export default {
  figures,
  id: '05',
  title: 'Closed-loop stability and Routh tests',

  question:
    'A loop settles at its nominal gain. How far can the gain change before a mode starts growing, and how much smaller is the range if every pole must decay faster than a specified rate?',
  goals: [
    'Distinguish asymptotic state stability from a bounded response at one selected output.',
    'Construct a Routh array, count right-half-plane roots and interpret zero entries.',
    'Determine a gain interval and verify the modes on its boundaries without relying on nominal traces.',
  ],
  needs: [
    'Form a characteristic polynomial from a feedback connection.',
    'Factor low-degree polynomials and distinguish complex roots by their real parts.',
  ],
  onPaper: {
    after:"Handle special rows and stricter decay requirements",
    title:"A stability window with two oscillatory edges",
    ask:"Which positive settings a give strict stability for the normalized characteristic polynomial s⁴ + 4s³ + 6s² + as + 8? A drive is specified at a = 12 with an inclusive variation of ±4. Decide whether that entire range qualifies. Assume the polynomial includes every mode.",
    steps:[
      {text:"Form the Routh array, initially assuming nonzero pivots. The coefficient a affects two successive first-column tests.",
        math:"\\begin{array}{c|ccc}s^4&1&6&8\\\\s^3&4&a&0\\\\s^2&b&8&0\\\\s^1&(ab-32)/b&0&0\\\\s^0&8&0&0\\end{array}"},
      {text:"The first entry of the third row is b = (24 − a)/4. Require b positive before multiplying the next condition by it.",
        math:"ab>32\\quad\\Longrightarrow\\quad a(24-a)>128"},
      {text:"The quadratic must be negative, which selects the interval between its roots. There b is positive.",
        math:"(a-8)(a-16)<0\\quad\\Longrightarrow\\quad 8<a<16"},
      {text:"At a = 24 the isolated zero pivot needs a separate check. Replacing b by a small positive ε makes the next entry 24 − 32/ε negative. No extra stable setting appears."},
      {text:"Every interior setting of the proposed range qualifies. At 8 and 16 the entire s row vanishes. The factors below reveal the undamped motion at each limit."},
    ],
    verify:"At a = 8 the polynomial factors as (s² + 2)(s + 2)². At a = 16 it is (s² + 4)(s² + 4s + 2). Undamped pairs appear at different frequencies on the two edges.",
  },
  sections: [
    {
      title: 'Specify which stability question matters',
      steps: [
        {
          text: 'For a finite-dimensional continuous-time linear state model ẋ = Ax, every free response approaches zero exactly when every eigenvalue of A has strictly negative real part. For a proper minimal scalar transfer this also puts all poles in the open left half-plane.',
        },
        {
          text: 'A selected input-output transfer can hide an unstable internal state. Construct the full characteristic polynomial of the interconnected realization or otherwise justify that no internal modes were discarded.',
        },
        {
          text: 'An isolated simple imaginary-axis pole can sustain a bounded free oscillation but prevents asymptotic decay. A resonant bounded input can produce an unbounded forced response. Repeated roots with nontrivial Jordan blocks can even produce growing free terms.',
        },
        {
          text: 'Normalize the leading coefficient of the real polynomial to be positive. Strictly positive coefficients are necessary for all roots to be strictly left of the imaginary axis. For degree three and above they are insufficient on their own.',
        },
      ],
    },
    {
      title: 'Count roots from the first column',
      steps: [
        {
          text: 'Write coefficients in descending powers, inserting zeros for missing powers. Put alternating coefficients in the first two rows and pad the short row with zeros. For a quartic, the first three rows have the form below when a₃ is nonzero.',
          math: String.raw`\begin{array}{c|ccc}s^4&a_4&a_2&a_0\\s^3&a_3&a_1&0\\s^2&(a_3 a_2-a_4 a_1)/a_3&a_0&0\end{array}`,
        },
        {
          text: 'To produce each next row, subtract a scaled copy of the lower of the two preceding rows from the upper row so the first entry vanishes. Drop that zero and shift the remaining entries one place left. A positive rescaling of a row preserves the relevant signs.',
        },
        {
          text: 'With a regular array, the number of first-column sign changes equals the number of right-half-plane roots counted with multiplicity. For s³ + as² + bs + c, the first column is 1, a, (ab − c)/a, c. For positive a, b and c, the only uncertain sign comes from ab − c. Strict stability holds exactly when ab > c. At equality the cubic factors as (s + a)(s² + b), so two roots are on the imaginary axis.',
        },
        {
          text: 'Predict the sign changes for a cubic with only positive coefficients. The implementation here covers a regular cubic only.',
          program: {
            source: `a, b, c = 2, 3, 8
column = [1, a, (a*b-c)/a, c]
changes = sum(x*y < 0 for x,y in zip(column,column[1:]))
print(column, changes)`,
            output: '[1, 2, -1.0, 8] 2',
            explain:
              'The first column crosses from positive to negative and then back to positive. Two roots have positive real parts despite all four coefficients being positive.',
          },
        },
      ],
    },
    {
      title: 'Handle special rows and stricter decay requirements',
      steps: [
        {
          text: 'If only the first entry is zero and another entry in that row is nonzero, replace the leading zero by a positive ε, complete the table and evaluate signs as ε approaches zero from above. A rounded numerical sign near a boundary needs independent verification.',
        },
        {
          text: 'If an entire row is zero, the row immediately above defines an auxiliary polynomial using its listed powers. Replace the zero row by the coefficients of its derivative and continue. Factor the auxiliary polynomial to inspect roots symmetric about the origin. They need not all lie on the imaginary axis.',
        },
        {
          text: 'For instance, eliminating the leading coefficient for s⁴ + 5s³ + 5s² − 5s − 6 gives an s² row of (6, −6). The s¹ row vanishes. Its replacement comes from differentiating 6s² − 6 to obtain 12s.',
          math: String.raw`\begin{array}{c|rrr}s^4&1&5&-6\\s^3&5&-5&0\\s^2&6&-6&0\\s^1&12&0&0\\s^0&-6&&\end{array}`,
        },
        {
          text: 'There is one sign change. The auxiliary polynomial has roots −1 and +1. Factoring the original as (s² − 1)(s + 2)(s + 3) confirms that one mode grows.',
        },
        {
          text: 'A zero constant term gives a root at zero. Check such roots directly. For a possible oscillatory crossing, substitute s = iω in the characteristic equation and separate its real and imaginary parts. Confirm all remaining roots and multiplicities.',
        },
        {
          text: 'To require every pole strictly left of −σ for a positive rate σ, set s = z − σ. The shifted roots are z = s + σ, so ordinary left-half-plane stability of the new polynomial is exactly the stronger requirement. For example, require every root of s³ + 9s² + 30s + K to have real part below −2 in scaled time. Substitution gives z³ + 3z² + 6z + K − 32. Its constant must be positive and less than 3 × 6. This requires 32 < K < 50. At the lower endpoint a real pole meets the specified line. At the upper endpoint a conjugate pair meets it.',
          math: String.raw`\Re s<-\sigma\quad\Longleftrightarrow\quad \Re z<0,\qquad q(z)=p(z-\sigma)`,
        },
      ],
    },
  ],
  worked: [
    {
      title: 'Recognize a vanishing row in a quartic',
      prompt: 'Count the right-half-plane roots of p(s) = s⁴ + 3s³ + 5s² + 9s + 6.',
      steps: [
        { text: 'The first two rows are (1, 5, 6) and (3, 9, 0). The s² row is (5 − 9/3, 6) = (2, 6).' },
        {
          text: 'The next leading entry is 9 − 3·6/2 = 0 and the entire s¹ row vanishes. The auxiliary equation from the s² row is 2s² + 6 = 0. Its roots are ±i√3.',
        },
        {
          text: 'The derivative row is (4, 0). The remaining constant is 6. There are no right-half-plane roots, but the imaginary pair excludes strict stability.',
        },
      ],
      check:
        'Direct factorization gives (s² + 3)(s² + 3s + 2), confirming the imaginary pair and the stable roots −1 and −2.',
    },
    {
      title: 'Use a limiting first entry',
      prompt: 'Count right-half-plane roots for p(s) = s³ + 2s + 4. The s² coefficient is absent.',
      steps: [
        {
          text: 'The first rows are (1, 2) and (0, 4). Replace the second row’s leading zero by ε > 0. The first column becomes 1, ε, 2 − 4/ε, 4.',
        },
        {
          text: 'For sufficiently small positive ε the signs are +, +, −, +. There are two right-half-plane roots.',
        },
      ],
      check:
        'Substitution of s = iω gives real part 4 at every real ω. The isolated zero entry did not indicate an imaginary-axis pole.',
    },
    {
      title: 'Check an oscillatory boundary',
      prompt:
        'Determine strict stability for s³ + 4s² + 5s + K with real K, then identify the boundary frequencies.',
      steps: [
        { text: 'The first column is 1, 4, (20 − K)/4 and K. All entries are positive for 0 < K < 20.' },
        {
          text: 'At K = 0 the polynomial contains a zero root. At K = 20 it factors into (s + 4)(s² + 5), giving the imaginary pair ±i√5.',
        },
      ],
      check:
        'Just above 20 the third leading entry is negative and the signs change twice. Both boundary gains are excluded from strict stability.',
    },
  ],
  practice: [
    discrete({
      kind: 'number',
      label: 'Number of right-half-plane roots',
      unit: '',
      value: 2,
      abs: 0.01,
      slips: [
        {
          value: 0,
          feedback:
            'All coefficients are positive, but the cubic condition ab > c fails. Inspect the third first-column entry.',
        },
      ],
      prompt:
        'Use Routh’s criterion on p(s) = s³ + 3s² + 2s + 12. How many roots have strictly positive real part?',
      hint: 'For a monic cubic the third leading entry equals b − c/a.',
      solution: [
        {
          text: 'In row three the leading entry is (3 × 2 − 12)/3 = −2. The first column reads 1, 3, −2, 12. Its two sign changes put 2 roots in the open right half-plane.',
        },
      ],
      check: 'No zero row or zero first entry occurs in this array.',
    },{count:['root','roots','pole','poles']}),
    {
      kind: 'choice',
      prompt:
        'A Routh calculation gives no right-half-plane roots. Separate factorization reveals a simple imaginary pair. Which claim is justified?',
      hint: 'Consider a free response with a nonzero coefficient on an imaginary mode.',
      options: [
        {
          text: 'All nearby initial conditions decay to zero.',
          feedback: 'An imaginary mode can retain a sinusoidal component.',
        },
        {
          text: 'The imaginary pair guarantees two growing exponentials.',
          feedback: 'The real parts are zero, so a simple pair gives sustained oscillation.',
        },
        {
          text: 'The origin is not asymptotically stable.',
          feedback: 'All free modes must decay for asymptotic stability.',
        },
      ],
      correct: 2,
      solution: [
        {
          text: 'A pair ±iω produces nondecaying sinusoidal components when excited. An imaginary-axis check complements the count of strictly right-half-plane roots.',
        },
      ],
      check: 'The polynomial s² + 1 gives the same distinction.',
    },
    {
      kind: 'number',
      label: 'Upper gain boundary',
      unit: '',
      value: 18,
      abs: 0.005,
      slips: [
        { value: 9, feedback: 'The relevant product is the coefficient of s² times the coefficient of s.' },
      ],
      prompt:
        'Find the upper boundary of the positive gain range for strict stability of s³ + 6s² + 3s + K. Report the excluded endpoint.',
      hint: 'Set the third first-column entry to zero.',
      solution: [{ text: 'Strict stability requires 6·3 > K and K > 0. The upper boundary is K = 18.' }],
      check: 'At 18 the polynomial equals (s + 6)(s² + 3), exposing the oscillatory boundary.',
    },
    {
      kind: 'choice',
      prompt:
        'A real characteristic polynomial must have every root strictly left of −2 s⁻¹. Which substituted polynomial should be tested for ordinary left-half-plane stability?',
      hint: 'A root at the old boundary should move to zero in the new variable.',
      options: [
        {
          text: 'p(z − 2).',
          feedback: 'The new root is z = s + 2, moving the old boundary to the imaginary axis.',
        },
        { text: 'p(z + 2).', feedback: 'That substitution places a root at s = −2 at z = −4.' },
        {
          text: 'p(2z) only.',
          feedback:
            'Positive scaling preserves which side of zero a real part lies on but does not translate the boundary.',
        },
      ],
      correct: 0,
      solution: [
        {
          text: 'Set z = s + 2, hence s = z − 2. The new stability condition Re z < 0 is equivalent to Re s < −2.',
        },
      ],
      check: 'An old pole at −1 maps to +1 and correctly fails the stronger requirement.',
    },
    {
      kind: 'number',
      label: 'Oscillation frequency',
      unit: 'rad/s',
      value: 3,
      abs: 0.0005,
      slips: [
        { value: 9, feedback: 'That is the square of the angular frequency. Solve s² = −9 for s = iω.' },
      ],
      prompt:
        'A characteristic polynomial at its boundary factors as (s + 5)(s² + 9). With s in reciprocal seconds, find the positive angular frequency of the imaginary pair.',
      hint: 'Substitute iω in the quadratic factor.',
      solution: [{ text: 'The equation is −ω² + 9 = 0, so the positive frequency is 3 rad/s.' }],
      check: 'The remaining root at −5 is a decaying real mode.',
    },
  ],
  assignment: {
    title: 'Specify a gain range with a decay margin',
    brief:
      'A scaled position loop has unity negative feedback and loop transfer L(s) = K/[s(s + 2)(s + 4)] with K > 0 and time in seconds. No modes are canceled. Beyond stability, require every closed-loop pole to have real part strictly below −0.5 s⁻¹.',
    deliverables: [
      'Find the ordinary strict stability interval and verify the poles at its upper endpoint.',
      'Translate the half-plane requirement into a shifted cubic and determine the narrower permissible gain interval.',
      'Check K = 20 against both criteria. Explain why a pole decay margin does not by itself guarantee the required step overshoot.',
    ],
    review: [
      {
        text: 'The characteristic polynomial is s³ + 6s² + 8s + K. Routh gives 0 < K < 48. At 48 the factors are (s + 6)(s² + 8), so the imaginary pair has angular frequency √8 rad/s.',
      },
      {
        text: 'Substitute s = z − 0.5 to obtain z³ + 4.5z² + 2.75z + K − 2.625. Writing the constant as C = K − 2.625, the shifted first column is 1, 4.5, (4.5·2.75 − C)/4.5 and C. It requires 0 < C < 12.375. Thus 2.625 < K < 15.',
      },
      {
        text: 'At K = 2.625 a pole lies at −0.5. At K = 15 the shifted polynomial is (z + 4.5)(z² + 2.75), so the conjugate pair has real part −0.5 in the original plane. Both boundaries are excluded. Gain 20 is stable but fails the stronger decay requirement. Real parts bound exponential rates. Step overshoot also depends on frequencies, residues, zeros and how the command enters, so inspect the actual response.',
      },
    ],
  },
  readings: [
    {
      title: 'Iqbal · Stability of the closed-loop system',
      url: 'https://eng.libretexts.org/Bookshelves/Industrial_and_Systems_Engineering/Introduction_to_Control_Systems_%28Iqbal%29/04%3A_Control_System_Design_Objectives/4.01%3A_Stability_of_the_Closed-Loop_System',
      lookFor:
        'Review the Routh stability criterion and how to test a parameter-dependent characteristic polynomial.',
    },
    {
      title: 'Åström and Murray · Dynamic Behavior',
      url: 'https://fbswiki.org/wiki/index.php/Dynamic_Behavior',
      lookFor: 'Separate asymptotic convergence from persistent motion at a stability boundary.',
    },
    {
      title: 'Åström and Murray · Linear Systems',
      url: 'https://fbswiki.org/wiki/index.php/Linear_Systems',
      lookFor: 'Relate exponential terms in the state response to the real parts of eigenvalues.',
    },
  ],
} satisfies Week
