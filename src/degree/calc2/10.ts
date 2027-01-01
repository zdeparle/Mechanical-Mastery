import {threshold} from '../entry/bridges/calc2'
import figures,{model} from '../figures/calc2/10'
import {discrete} from '../discrete'
import type { Week } from '../types'

export default {
  figures,model,
  preparation:[threshold],
  id: '10',
  title: 'Sequences and infinite sums',
  question:
    'A positioning stage overshoots, then corrects in shorter and shorter moves. Does it reach a limiting position, and how far does the motor actually travel?',
  goals: [
    'Express convergence using a tolerance that all later terms must meet.',
    'Justify a recurrence limit before solving its fixed-point equation.',
    'Pass from individual increments to partial sums, evaluate geometric and telescoping series, and quantify a remaining tail.',
  ],
  needs: [
    'Use absolute values, inequalities, and logarithms with bases below one.',
    'Simplify rational expressions and finite sums.',
    'Distinguish displacement from total travel.',
    'Solve (0.5)ⁿ < 1/8 using integer n ≥ 0. The first pass is n = 4. Equality at three fails, and dividing by ln(0.5) reverses the inequality.',
  ],
  workshop: '11-04',
  sections: [
    {
      title: 'Which readings must stay inside the tolerance?',
      steps: [
        {
          text: 'A sequence assigns a value to each integer index in its stated range. It approaches L if every positive tolerance admits an index after which all readings stay strictly inside the corresponding band.',
          math: String.raw`\forall\varepsilon>0\ \exists N:\ n\ge N\Rightarrow |a_n-L|<\varepsilon`,
        },
        {
          text: 'For an oscillating term, a bound on its magnitude can be easier to analyze than its sign. A shrinking envelope that tends to zero squeezes the term to zero.',
          math: String.raw`\left|\frac{\sin n}{n}\right|\le\frac1n\to0`,
        },
        {
          text: 'A sequence with a limit passes that limit to every subsequence. Distinct limits for the even and odd terms prove divergence. This detects a persistent oscillation even when the readings stay bounded.',
        },
        {
          text: 'A nondecreasing sequence bounded above converges to its least upper bound. Any value below that bound is eventually exceeded, and monotonicity keeps all later terms there. A nonincreasing sequence bounded below has the analogous property.',
        },
      ],
    },
    {
      title: 'A fixed point is a candidate',
      steps: [
        {
          text: 'For an update aₙ₊₁ = f(aₙ), suppose the sequence converges to L and f is continuous there. Shifting the index leaves the limit unchanged. Passing to the limit gives L = f(L).',
        },
        {
          text: 'The equation alone does not ensure convergence. Starting at 1, an update that changes the sign each step oscillates between 1 and −1, even though zero solves its fixed-point equation.',
        },
        {
          text: 'One proof route shows that a whole interval maps into itself, then checks monotonicity. Another bounds the distance to a candidate by a shrinking geometric factor. If the same factor q works at every step, iterating the inequality gives |aₙ − L| ≤ qⁿ|a₀ − L| for n ≥ 1. This tends to zero. To find a stopping count, require this whole upper bound to fit the tolerance.',
          math: String.raw`|a_{n+1}-L|\le q|a_n-L|,\quad 0\le q<1`,
        },
      ],
    },
    {
      title: 'The sequence behind an infinite sum',
      steps: [
        {
          text: 'A series converges when its finite partial sums approach a finite limit. Write the index of the first contribution explicitly. The partial sum through N includes N terms when indexing begins at one.',
          math: String.raw`S_N=\sum_{n=1}^N a_n,\qquad \sum_{n=1}^\infty a_n=\lim_{N\to\infty} S_N`,
        },
        {
          text: 'If the sum converges, individual terms must approach zero because each is the difference of two neighboring partial sums. A term tending to zero only passes this necessary test.',
          math: String.raw`a_N=S_N-S_{N-1}`,
        },
        {
          text: 'Consider the harmonic terms 1/n. Group the terms after index 2ᵏ through index 2ᵏ⁺¹. Each block has 2ᵏ terms at least as large as 1/2ᵏ⁺¹. Every block adds at least one half. The partial sums grow without bound.',
        },
        {
          text: 'When adjacent terms cancel, expand a finite partial sum before taking a limit. This avoids subtracting two divergent infinite sums and makes the surviving end terms visible.',
        },
      ],
    },
    {
      title: 'Derive the geometric remainder',
      steps: [
        {
          text: 'Take first term a and fixed ratio q. Multiplying the finite sum by q shifts every power one place. Subtraction cancels the middle terms.',
          math: String.raw`(1-q)S_N=a(1-q^N),\qquad S_N=\sum_{n=0}^{N-1}aq^n`,
        },
        {
          text: 'For |q| below one, the final power tends to zero. The first omitted power is q to the N because indexing starts at zero. These formulas preserve its sign.',
          math: String.raw`S=\frac a{1-q},\qquad S-S_N=\frac{aq^N}{1-q}`,
        },
        {
          text: 'For nonzero a and |q| at least one the terms fail to tend to zero. At q = 1 each finite sum equals Na. For a negative ratio with magnitude below one, the signed sum and the sum of traveled magnitudes generally differ.',
        },
      ],
    },
  ],
  worked: [
    {
      title: 'An iteration for a square root',
      prompt:
        'Start at b₀ = 2 and average bₙ with 3/bₙ to obtain bₙ₊₁. Prove convergence and determine the limit without relying on a decimal trace.',
      steps: [
        {
          text: 'The initial value is above √3. For any positive input the next value is at least √3, as completing a square shows.',
          math: String.raw`b_{n+1}-\sqrt3=\frac{(b_n-\sqrt3)^2}{2b_n}\ge0`,
        },
        {
          text: 'Every iterate is therefore positive and at least √3. Subtract the current value from the next. The numerator is nonpositive.',
          math: String.raw`b_{n+1}-b_n=\frac{3-b_n^2}{2b_n}\le0`,
        },
        {
          text: 'The sequence is nonincreasing and bounded below. Its limit is positive, so the update is continuous there. Solving 2L = L + 3/L gives L = √3.',
        },
      ],
      check:
        'The first two updates give 1.75 and about 1.73214. Both stay above the root and below the previous iterate, consistent with the proof.',
    },
    {
      title: 'Energy in successive pulses',
      prompt:
        'A model assigns 12 J to the first pulse and 60% of the preceding pulse energy to every later pulse. Find the total energy and the first pulse count after which less than 0.10 J remains.',
      steps: [
        {
          text: 'The first contribution has exponent zero. The total is 12/(1 − 0.6) = 30 J. The unobserved pulses after N contributions form another geometric series.',
          math: String.raw`R_N=30(0.6)^N\,\mathrm J`,
        },
        {
          text: 'Take logarithms after putting the inequality in dimensionless form. Dividing by the negative logarithm of 0.6 reverses the comparison.',
          math: String.raw`N>\frac{\ln(0.10/30)}{\ln(0.6)}`,
        },
        {
          text: 'After 11 pulses about 0.10884 J remains. After 12 pulses about 0.06530 J remains. The first acceptable count is twelve.',
        },
      ],
      check: 'The energy of the next pulse alone understates the entire positive tail by a factor of 2.5.',
    },
    {
      title: 'A cancellation that skips one neighbor',
      prompt: 'Find the sum from n = 1 to infinity of 1/[n(n + 2)]. Identify the exact error after N terms.',
      steps: [
        {
          text: 'Split the fraction. The offset of two means cancellation will leave two terms at each end.',
          math: String.raw`\frac1{n(n+2)}=\frac12\left(\frac1n-\frac1{n+2}\right)`,
        },
        {
          text: 'Write both finite sums through the same upper index N and cancel.',
          math: String.raw`S_N=\tfrac12\left(1+\tfrac12-\frac1{N+1}-\frac1{N+2}\right)`,
        },
        {
          text: 'The final two fractions vanish in the limit. The infinite sum is 3/4 and the error is half the sum of those two fractions.',
        },
      ],
      check:
        'At N = 1 the finite formula gives 1/3, matching the first term. Positive remainders place every partial sum below 3/4.',
    },
    {
      title: 'How long can the heater repeat its cycle?',
      prompt:
        'Each short pulse raises a fixture by 6 K. It starts at room temperature. During the gap before the next pulse the excess above room temperature falls to 80% of its previous value. The peak excess may reach 20 K. How many pulses fit? If the retained fraction is exp(−T/τ) with τ = 20 s, find the shortest constant gap T that allows indefinite repetition.',
      steps: [
        {
          text: 'Sample just after each pulse, when the fixture is hottest. Write X₀ = 0 for the cold start. During a gap only the previous excess cools. The next pulse then adds its full rise.',
          math: String.raw`X_{n+1}=rX_n+6\,\mathrm K,\qquad X_2=(6\,\mathrm K)(1+r)`,
        },
        {
          text: 'Every earlier contribution has survived one additional gap. Sum the finite geometric progression before testing the peak.',
          math: String.raw`X_n=(6\,\mathrm K)\frac{1-r^n}{1-r},\qquad 0<r<1`,
        },
        {
          text: 'For r = 0.80 the fourth peak is 17.712 K above room temperature. The fifth reaches 20.1696 K. Peaks increase because Xₙ₊₁ − Xₙ = 6rⁿ K, so four pulses fit.',
        },
        {
          text: 'The limit must be at most 20 K. Equality works because every finite peak stays below the limit. Solve for the retained fraction, then for the gap.',
          math: String.raw`\frac{6}{1-r}\le20\ \Longrightarrow\ r\le0.70\ \Longrightarrow\ T\ge-(20\,\mathrm s)\ln(0.70)\approx7.1335\,\mathrm s`,
        },
      ],
      check:
        'At the limiting retention, a 20 K excess falls to 14 K before the next 6 K rise. A timer restricted to hundredths of a second would need at least 7.14 s under this model.',
    },
  ],
  practice: [
    discrete({
      kind: 'number',
      prompt:
        'Starting at n = 1, what is the smallest index N such that every reading from N onward is strictly within 0.005 of 2?',
      math: String.raw`a_n=2+\frac{(-1)^n}{3n+2}`,
      label: 'First qualifying index',
      unit: 'count',
      value: 67,
      abs: 0.001,
      slips: [
        { value: 66, feedback: 'At index 66 the error equals 0.005. The requested inequality is strict.' },
      ],
      hint: 'Take the absolute difference from 2. Its denominator increases at each step.',
      solution: [
        {
          text: 'The tolerance is 1/200. A positive reciprocal is strictly smaller when its denominator exceeds 200.',
          math: String.raw`3n+2>200\ \Longrightarrow\ n>66`,
        },
        { text: 'The first integer is 67. The denominator increases thereafter, so the condition persists.' },
      ],
      check:
        'The sign alternates, but the envelope decreases every step. A single interior sample alone would be weaker evidence.',
    },{count:['index']}),
    {
      kind: 'choice',
      prompt:
        'Two successive estimates differ by less and less at every step. Which update provides a counterexample to the claim that this alone guarantees a finite limiting estimate?',
      options: [
        {
          text: 'Add 1/2ⁿ on step n, starting at n = 1.',
          feedback: 'The increments form a convergent geometric series.',
        },
        {
          text: 'Add 1/n on step n, starting at n = 1.',
          feedback:
            'These positive increments shrink to zero while their harmonic sum grows beyond every finite bound.',
        },
        {
          text: 'Add 1/[n(n + 1)] on step n, starting at n = 1.',
          feedback: 'These positive increments telescope. Their sum through N equals 1 − 1/(N + 1).',
        },
      ],
      correct: 1,
      hint: 'Look for a sequence of increments whose sum over repeated blocks stays bounded away from zero.',
      solution: [
        {
          text: 'Adding 1/n gives partial sums of the harmonic series. From N + 1 through 2N there are N terms each at least 1/(2N).',
          math: String.raw`S_{2N}-S_N\ge\tfrac12`,
        },
      ],
      check: 'If both partial sums approached the same finite limit, their difference would approach zero.',
    },
    {
      kind: 'number',
      prompt:
        'A calibration applies a correction of 5 mm followed by −2 mm. Every later correction is −0.4 times the preceding correction. What signed displacement has accumulated after exactly four corrections?',
      label: 'Signed displacement',
      unit: 'mm',
      value: 3.48,
      abs: 0.0005,
      slips: [
        {
          value: 5 / 1.4,
          feedback: 'That is the limiting position. The problem specifies exactly four moves.',
        },
        { value: 8.12, feedback: 'Adding magnitudes counts travel. Displacement keeps both negative signs.' },
      ],
      hint: 'List the four signed moves before using a finite geometric sum.',
      solution: [
        {
          text: 'Starting with exponent zero, the first four powers end at exponent three.',
          math: String.raw`5-2+0.8-0.32=3.48\ \mathrm{mm}`,
        },
      ],
      check: 'The fourth partial sum is below the limiting value. The fifth correction has positive sign.',
    },
    {
      kind: 'number',
      prompt: 'Compute the limiting sum. The starting index is part of the problem.',
      math: String.raw`\sum_{n=3}^\infty\frac{6}{n(n+1)}`,
      label: 'Sum',
      unit: '',
      value: 2,
      abs: 0.0001,
      slips: [
        {
          value: 6,
          feedback: 'That would include n = 1 and n = 2 as well. Write the first surviving reciprocal.',
        },
        { value: 0.5, feedback: 'That is just the first contribution, at n = 3.' },
      ],
      hint: 'Write the summand as a difference of consecutive reciprocals, then stop at a finite N.',
      solution: [
        {
          text: 'Only the first positive reciprocal and the last negative one survive.',
          math: String.raw`S_N=6\left(\frac13-\frac1{N+1}\right)\to2`,
        },
      ],
      check: 'The partial sum at N = 3 is 0.5. Adding more positive terms increases it toward two.',
    },
    {
      kind: 'choice',
      prompt: 'The sequence starts at 3 and follows bₙ₊₁ = 4 − bₙ. Which statement holds?',
      options: [
        {
          text: 'It approaches the fixed point at 2.',
          feedback:
            'Solving for a possible limit assumes the sequence converges. Inspect the actual iterates.',
        },
        {
          text: 'Its magnitude grows without bound.',
          feedback: 'The update reflects the value about 2. The distance from 2 stays fixed.',
        },
        {
          text: 'It oscillates without converging.',
          feedback: 'The iterates alternate between 3 and 1. The two subsequences have distinct limits.',
        },
      ],
      correct: 2,
      hint: 'Apply the update twice and compare the result to the starting value.',
      solution: [
        {
          text: 'Two updates give exactly the original value. The odd and even subsequences remain separate.',
          math: String.raw`b_{n+2}=4-(4-b_n)=b_n`,
        },
      ],
      check: 'Starting at 2 would produce the constant sequence. Initial conditions matter.',
    },
  ],
  assignment: {
    title: 'Decide when a correcting stage may stop',
    brief:
      'A stage moves along a line from the origin, without reversing within an individual move. Its first signed move is +6 mm. Each subsequent move is −q times the preceding move, with fixed q = 0.40. The controller may stop only when the distance from the limiting position is at most 0.010 mm and the modeled remaining total travel is at most 0.020 mm.',
    deliverables: [
      'Find the limiting position and total lifetime travel. Explain why the two denominators differ.',
      'Derive both exact remainder magnitudes after N completed moves. Find the earliest acceptable stop and verify the preceding count fails.',
      'Recheck the policy for a second stage with fixed q = 0.45, using that stage’s own limiting position. Does a smaller remaining error imply the two final positions match?',
    ],
    review: [
      {
        text: 'The signed ratio is −q and the magnitude ratio is q. With lengths in millimeters the two totals are 6/(1 + q) and 6/(1 − q), respectively. At q = 0.40 these are about 4.286 and exactly 10.',
      },
      {
        text: 'The first omitted power is q to the number of completed moves. Taking absolute value after summing the signed remainder differs from taking magnitudes before summing.',
        math: String.raw`|S-S_N|=\frac{6q^N}{1+q},\qquad D-D_N=\frac{6q^N}{1-q}`,
      },
      {
        text: 'At q = 0.40 the position condition requires qᴺ ≤ 0.010(1 + q)/6. The travel condition requires qᴺ ≤ 0.020(1 − q)/6 = 0.002, the tighter limit. Division by ln q reverses the inequality, giving N ≥ ln(0.002)/ln(0.40). After six moves the two residuals are about 0.01755 and 0.04096 mm. After seven they are 0.00702 and 0.016384 mm. Both decrease with N, so seven is the first pass.',
      },
      {
        text: 'For q = 0.45 seven moves leave about 0.01546 and 0.04076 mm. Eight leave about 0.00696 and 0.01834 mm. The second limiting position is 6/1.45 ≈ 4.138 mm and the total travel is 6/0.55 ≈ 10.909 mm. The two stopping errors are below 0.010 mm, yet the limits differ by about 0.148 mm. Each tolerance measures approach to its own target.',
      },
    ],
  },
  readings: [
    {
      title: 'OpenStax Calculus Volume 2, §5.1 · Sequences',
      url: 'https://openstax.org/books/calculus-volume-2/pages/5-1-sequences',
      lookFor:
        'Compare an oscillating bounded sequence with a monotone bounded one. Identify the hypothesis that proves convergence.',
    },
    {
      title: 'OpenStax Calculus Volume 2, §5.2 · Infinite Series',
      url: 'https://openstax.org/books/calculus-volume-2/pages/5-2-infinite-series',
      lookFor:
        'Rebuild each infinite sum from its finite partial sum. Check the first surviving and first omitted indices.',
    },
  ],
} satisfies Week
