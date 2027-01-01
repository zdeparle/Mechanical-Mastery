import {parity} from '../entry/bridges/calc2'
import figures,{model} from '../figures/calc2/12'
import {discrete} from '../discrete'
import type { Week } from '../types'

export default {
  figures,model,
  preparation:[parity],
  id: '12',
  title: 'Alternating series and absolute convergence',
  question:
    'A load estimate alternates above and below its target. How do you tell which side the next correction lands on, and whether rounding could erase that guarantee?',
  goals: [
    'Classify a signed series as absolutely convergent, conditionally convergent or divergent.',
    'Justify a first-omitted-term bound and use its sign to bracket a limit.',
    'Distinguish a change in summation order from grouping consecutive terms, and budget finite-precision errors separately.',
  ],
  needs: [
    'Recognize a p-series and use comparison on positive terms.',
    'Work with even and odd partial sums.',
    'Check whether a positive sequence eventually decreases to zero.',
    'Start with +1 and alternate signs on 1/n. Which is higher, the fourth or fifth partial sum? Adding the fifth term moves the total up by 1/5.',
  ],
  workshop: '12-02',
  sections: [
    {
      title: 'Start by asking what survives without cancellation',
      steps: [
        {
          text: 'A series is absolutely convergent if the sum of its term magnitudes is finite. The triangle inequality bounds every finite signed tail by the corresponding magnitude tail.',
          math: String.raw`\left|\sum_{n=N+1}^M a_n\right|\le\sum_{n=N+1}^M|a_n|`,
        },
        {
          text: 'When the magnitude series converges, all sufficiently late blocks have arbitrarily small total magnitude. The signed partial sums must then converge. This route works even when the signs follow no repeating pattern.',
        },
        {
          text: 'If the magnitude series diverges, continue working with the original signs. A convergent signed series whose magnitude sum diverges is conditionally convergent. A divergent signed series belongs to neither convergence class.',
        },
      ],
    },
    {
      title: 'How alternating terms build a bracket',
      steps: [
        {
          text: 'Start with a positive term. Suppose the magnitudes decrease or stay level and tend to zero. Group adjacent positive and negative terms. Each pair adds a nonnegative amount, so the even partial sums increase or stay level.',
          math: String.raw`S_{2k+2}-S_{2k}=b_{2k+1}-b_{2k+2}\ge0`,
        },
        {
          text: 'The odd partial sums decrease or stay level because each change is −b₂ₖ₊₂ + b₂ₖ₊₃ ≤ 0. Each even sum lies below the next odd sum, so the even sequence is bounded above by the first term. Odd sums are bounded below by zero. Both sequences converge, and the gap between them tends to zero. They share one limit.',
          math: String.raw`S_{2k}\le S\le S_{2k+1},\qquad S_{2k+1}-S_{2k}=b_{2k+1}`,
        },
        {
          text: 'If monotonicity begins late, peel off the earlier finite terms. For the remaining alternating tail, place the exact sum between the current partial sum and the next one. This works with either initial sign.',
          math: String.raw`|S-S_N|\le b_{N+1}`,
        },
        {
          text: 'When the first omitted term is negative, the current partial sum is an upper bound. When it is positive, the current sum is a lower bound. A zero remainder can satisfy either weak inequality.',
        },
      ],
    },
    {
      title: 'Keep the original order visible',
      steps: [
        {
          text: 'Absolute convergence allows any rearrangement of the same terms without changing their sum. Given a tolerance, isolate enough early terms that all remaining magnitudes sum to less than that tolerance.',
        },
        {
          text: 'For conditional convergence, an unrestricted reordering can change the total or destroy convergence. In the alternating harmonic series, collecting enough positive terms before each negative term can force the reordered sums upward.',
        },
        {
          text: 'Grouping adjacent terms without changing order preserves an already convergent sum. The converse requires care. Even-index partial sums alone can settle while odd ones do something different. Check the omitted gaps as well.',
        },
        {
          text: 'Computing a finite partial sum also introduces possible measurement or arithmetic error. The alternating-series bound concerns the exact terms. A separate allowance is needed for any perturbation of those terms.',
        },
      ],
    },
  ],
  worked: [
    {
      title: 'A magnitude that rises at first',
      prompt:
        'Classify the series with nth term (−1)^(n+1) n/(n² + 4), starting at n = 1. Is an alternating remainder estimate available after n = 20?',
      steps: [
        {
          text: 'The first two magnitudes are 1/5 and 1/4. The increase means that a decreasing argument from the first term would be false. Inspect the continuous extension.',
          math: String.raw`\frac{d}{dx}\frac{x}{x^2+4}=\frac{4-x^2}{(x^2+4)^2}`,
        },
        {
          text: 'From x = 2 onward the derivative is nonpositive. Magnitudes tend to zero, so the alternating tail converges. Compare the magnitudes with 1/n by taking their ratio.',
          math: String.raw`\frac{n/(n^2+4)}{1/n}=\frac{n^2}{n^2+4}\to1`,
        },
        {
          text: 'The magnitude series diverges with the harmonic series. The original series converges conditionally. The first omitted term after 20 is positive.',
          math: String.raw`S_{20}\le S\le S_{20}+\frac{21}{445}`,
        },
      ],
      check:
        'The upper correction is about 0.0472. The derivative test was needed only on the tail to which the bound applies.',
    },
    {
      title: 'Convergence without a fixed sign pattern',
      prompt:
        'For n ≥ 1 consider sin(n²)/n², with angles in radians. Decide whether summing its values in a different order changes the infinite sum and bound the error after 100 terms in their original order.',
      steps: [
        {
          text: 'Each sine has magnitude at most one. Comparison with a convergent p-series establishes absolute convergence.',
          math: String.raw`\frac{|\sin(n^2)|}{n^2}\le\frac1{n^2}`,
        },
        {
          text: 'Any reordering keeps the infinite sum. In the original order the positive comparison gives an explicit bound.',
          math: String.raw`|S-S_{100}|\le\int_{100}^\infty x^{-2}\,dx=0.01`,
        },
      ],
      check:
        'An arbitrary reordered list of 100 terms might omit early large terms. Invariance of the infinite sum does not make every finite list equally accurate.',
    },
    {
      title: 'Alternating signs that drift',
      prompt:
        'In pair k, add 1/k and then subtract 1/(2k). Repeat in that order forever for k = 1, 2, … . Does this alternating sum converge?',
      steps: [
        {
          text: 'Both sequences of term magnitudes shrink to zero. But after a negative term of magnitude 1/(2k) the next positive one has magnitude 1/(k + 1). For k greater than one the magnitude increases at this step.',
        },
        {
          text: 'Inspect the partial sums after complete pairs. Each pair leaves 1/(2k), so these sums grow without bound.',
          math: String.raw`S_{2m}=\frac12\sum_{k=1}^m\frac1k\longrightarrow\infty`,
        },
      ],
      check:
        'A convergent sequence cannot have a divergent subsequence. The sign pattern and zero term limit alone were insufficient.',
    },
    {
      title: 'Two queues feed one summation',
      prompt:
        'One program sums 1 − 1/2 + 1/3 − 1/4 + … in the usual order. Another takes the next two positive terms followed by the next negative term and repeats. Each queue retains its own order. The programmer expects equal results because each term appears once. Compare the infinite sums in exact arithmetic.',
      steps: [
        {
          text: 'Let Hₙ be the sum of the first n positive reciprocals. To produce the usual even partial sum, reverse the sign of each even reciprocal. That subtracts twice the even subtotal.',
          math: String.raw`S_{2m}=H_{2m}-H_m=\frac1m\sum_{j=1}^m\frac1{1+j/m}`,
        },
        {
          text: 'These are right endpoint sums for the integral below. The intervening odd sums differ by a term tending to zero. The absolute series is harmonic, so changing the order deserves scrutiny.',
          math: String.raw`\lim_{m\to\infty}S_{2m}=\int_1^2\frac{dx}x=\ln2`,
        },
        {
          text: 'After m blocks the second program has taken 2m positive odd reciprocals through 1/(4m − 1) and m negative even reciprocals. Extract the odds from H₄ₘ.',
          math: String.raw`\begin{aligned}B_{3m}&=H_{4m}-\tfrac12H_{2m}-\tfrac12H_m\\ &=(H_{4m}-H_{2m})+\tfrac12(H_{2m}-H_m)\end{aligned}`,
        },
        {
          text: 'Each parenthesis tends to ln 2. Between complete blocks at most two extra terms appear, both shrinking to zero. The reordered sum is 1.5 ln 2 ≈ 1.039721, above the original 0.693147.',
        },
      ],
      check:
        'After one block the positive queue has already reached 1/3 while the negative queue has used only −1/2. Grouping consecutive terms in the original order would leave the original partial sums at block boundaries.',
    },
  ],
  practice: [
    {
      kind: 'choice',
      prompt: 'Classify the following series.',
      math: String.raw`\sum_{n=1}^\infty\frac{(-1)^n}{\sqrt{n+3}}`,
      options: [
        {
          text: 'Absolutely convergent.',
          feedback: 'Removing signs gives a shifted p-series with exponent one half. Its total is unbounded.',
        },
        {
          text: 'Conditionally convergent.',
          feedback:
            'Magnitudes decrease to zero, so the alternating sum converges. Their positive sum diverges.',
        },
        {
          text: 'Divergent.',
          feedback: 'The magnitude series alone leaves the signed case undecided. Use the sign pattern next.',
        },
      ],
      correct: 1,
      hint: 'Remove the signs temporarily, then restore them for a second convergence test.',
      solution: [
        {
          text: 'The index shift removes finitely many initial terms from the reciprocal-square-root series. Its divergence remains. The original series satisfies both alternating-test conditions on the full range.',
        },
      ],
      check:
        'A tail after N has magnitude at most 1/√(N + 4), even though adding its term magnitudes would diverge.',
    },
    {
      kind: 'number',
      prompt:
        'The first 18 terms of an exact alternating series sum to 2.350 N. The next term is −0.024 N. Starting with that term, signs alternate and magnitudes decrease to zero. Give the lower endpoint of the standard two-partial-sum bracket in N.',
      label: 'Lower endpoint',
      unit: 'N',
      value: 2.326,
      abs: 0.0001,
      slips: [
        {
          value: 2.374,
          feedback:
            'The first omitted contribution is negative. The next partial sum lies below the current one.',
        },
        { value: 2.35, feedback: 'That is the upper endpoint because the next term is negative.' },
      ],
      hint: 'Compute the nineteenth partial sum, then identify the smaller of the two neighbors.',
      solution: [
        {
          text: 'The next correction is negative, so the nineteenth partial sum gives the lower endpoint, 2.350 N − 0.024 N = 2.326 N.',
          math: String.raw`2.350-0.024=2.326,\qquad 2.326\le S\le2.350\quad\text{in newtons}`,
        },
      ],
      check: 'Using 2.338 N as the midpoint estimate halves the worst-case bracket error to 0.012 N.',
    },
    discrete({
      kind: 'number',
      prompt:
        'Starting at n = 0, sum the alternating terms shown. What is the fewest terms you must retain so the first omitted magnitude guarantees absolute error at most 0.0001?',
      math: String.raw`a_n=\frac{(-1)^n}{(n+1)!}`,
      label: 'Terms retained',
      unit: 'count',
      value: 7,
      abs: 0.001,
      slips: [
        {
          value: 6,
          feedback: 'Six terms end at n = 5. The next magnitude is 1/7!, which still exceeds 0.0001.',
        },
        {
          value: 8,
          feedback:
            'Eight is the factorial argument of the first acceptable omitted term. Which term index does it belong to?',
        },
      ],
      hint: 'Retaining m terms from index zero leaves index m as the first omission. Compare 7! and 8! with 10000.',
      solution: [
        {
          text: 'Magnitudes decrease to zero. The first omitted magnitude after m terms is 1/(m + 1)!. Seven factorial is 5040 and eight factorial is 40320.',
        },
        {
          text: 'Since 1/5040 exceeds 0.0001 and 1/40320 is smaller, omit index 7 first. Retaining indices 0 through 6 gives 7 terms.',
        },
      ],
      check:
        'The stated bound is about 0.0000248. This count follows the specified bound and does not rely on any extra cancellation.',
    },{count:['term','terms']}),
    {
      kind: 'choice',
      prompt:
        'A signed series converges to a nonzero sum S. Partition all its terms in order into finite, nonempty consecutive blocks. Let Bₖ be the sum of block k alone and Cₖ the cumulative sum through that block. As k grows, which limits must hold?',
      options: [
        {
          text: 'Bₖ tends to zero and Cₖ tends to S.',
          feedback: 'The cumulative totals are original partial sums. A single block contributes the change between two successive totals.',
        },
        {
          text: 'Bₖ tends to S and Cₖ tends to S.',
          feedback: 'A block far out in the series omits the earlier terms. Repeated increments near the same nonzero S would prevent the cumulative totals from settling.',
        },
        {
          text: 'Bₖ tends to zero and Cₖ tends to zero.',
          feedback: 'Small changes can accumulate to a nonzero total. Every cumulative total here includes the early blocks.',
        },
      ],
      correct: 0,
      hint: 'Mark each block endpoint on the sequence of original partial sums. How do two adjacent marks determine the intervening block?',
      solution: [
        {
          text: 'Write sₙ for the original partial sum and nₖ for the last index of block k. The endpoints increase without bound because every block contains at least one term.',
          math: String.raw`C_k=s_{n_k}\longrightarrow S`,
        },
        {
          text: 'Subtract successive cumulative totals to isolate one block. This argument allows the block lengths to grow.',
          math: String.raw`B_k=C_k-C_{k-1}\longrightarrow S-S=0`,
        },
      ],
      check:
        'Keeping the order is what makes the endpoint totals original partial sums. Arbitrary rearrangement of a conditionally convergent series can change its sum.',
    },
    {
      kind: 'number',
      prompt:
        'An exact alternating sum is bracketed between 11.40 and 11.46 mm using exact partial sums. A computation reports their midpoint with an additional independent absolute calculation error of at most 0.005 mm. What worst-case absolute error can you guarantee without assuming cancellation?',
      label: 'Combined error ceiling',
      unit: 'mm',
      value: 0.035,
      abs: 0.0001,
      slips: [
        {
          value: 0.03,
          feedback:
            'Half the interval width covers truncation only. Include the additional computation allowance.',
        },
        { value: 0.065, feedback: 'The midpoint is half a bracket width from either endpoint.' },
      ],
      hint: 'First bound the distance to the exact midpoint. Add the possible displacement of the reported midpoint.',
      solution: [
        {
          text: 'The exact midpoint is 11.43 mm. Half the bracket width is 0.030 mm. The two possible errors can act in the same direction.',
          math: String.raw`E\le0.030+0.005=0.035\ \mathrm{mm}`,
        },
      ],
      check:
        'A true value at the lower endpoint and a reported midpoint 0.005 mm too high would attain that bound.',
    },
  ],
  assignment: {
    clarification: 'An earlier prompt left the bound open. If you derived a sharper one, keep it and compare the first count it permits with the count from the first omitted term.',
    title: 'How many signed load terms should be evaluated?',
    brief:
      'A model predicts a force in newtons by adding aₙ = 40(−1)^(n+1)/[n(n + 1)] from n = 1 onward. An implementation evaluates each term with absolute error at most 0.0001 N. Treat the addition of those computed terms as exact. Use the uncorrected computed partial sum as the estimate. Require a guaranteed total absolute error of at most 0.025 N.',
    deliverables: [
      'Classify convergence. Bound the exact tail by the magnitude of the first omitted term, then add the worst-case evaluation errors in the retained terms.',
      'Find the first term count satisfying this combined bound. Demonstrate why smaller counts fail the bound.',
      'The computed sum at that count is 15.4620 N. Use the omitted sign and accumulated evaluation error to give an interval for the exact infinite sum.',
      'Explain whether retaining many more terms is guaranteed to improve this particular worst-case bound.',
    ],
    review: [
      {
        text: 'Each magnitude is 40(1/n − 1/(n + 1)) N. Through index N these add to 40(1 − 1/(N + 1)) N, with limit 40 N. The series is absolutely convergent. The individual magnitudes decrease to zero, so the alternating estimate also applies. Its exact alternating tail after N terms has magnitude at most 40/[(N + 1)(N + 2)] N. Evaluation errors can reinforce one another.',
        math: String.raw`B_N=\frac{40}{(N+1)(N+2)}+0.0001N\quad\text{in newtons}`,
      },
      {
        text: 'At 42 the bound is about 0.025342 N. At 43 it is about 0.0245021 N. Through the step from 42 to 43 the drop in the first term of this bound exceeds the added 0.0001 each time.',
        math: String.raw`B_N-B_{N+1}=\frac{80}{(N+1)(N+2)(N+3)}-0.0001`,
      },
      {
        text: 'The first qualifying count is 43. The 44th exact term is negative. The 43 evaluated terms contribute up to 43 × 0.0001 = 0.0043 N of error in either direction. The exact partial sum lies in [15.4577, 15.4663] N. The negative tail can lower it by at most 40/(44 × 45) N. It cannot raise the upper endpoint. Rounding outward gives 15.43749 to 15.46630 N.',
      },
      {
        text: 'The first qualifying count and the tightest guarantee answer different questions. In Bₙ − Bₙ₊₁ the product (n + 1)(n + 2)(n + 3) crosses 800000 between n = 90 and 91. The bound falls through 91 terms, then rises. Its minimum is about 0.0137751 N. A tighter arithmetic model could change the recommendation.',
      },
    ],
  },
  readings: [
    {
      title: 'OpenStax Calculus Volume 2, §5.5 · Alternating Series',
      url: 'https://openstax.org/books/calculus-volume-2/pages/5-5-alternating-series',
      lookFor:
        'Identify the two converging subsequences in the alternating test. Compare consecutive grouping with a genuine rearrangement.',
    },
    {
      title: 'OpenStax Calculus Volume 2, §5.6 · Ratio and Root Tests',
      url: 'https://openstax.org/books/calculus-volume-2/pages/5-6-ratio-and-root-tests',
      lookFor:
        'Check when applying a test to term magnitudes settles the signed series and when it leaves a conditional case open.',
    },
  ],
} satisfies Week
