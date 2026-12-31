import {discrete} from '../../discrete'
import type { StudyCase } from '../types'
import { text as t, numerical as num, decide } from '../../instruction'

export default {
  title: 'How far can the load strip extend?',
  weeks: ['04', '05', '13', '14'],
  setup:
    'A strip’s positive force density grows toward one end. Where would you expect its polynomial approximation to accumulate the most force error, and why?',
  main: {
    brief:
      'A strip extends from x = 0 to aL with L = 0.300 m and 0 ≤ a ≤ 0.50. All forces act together in one direction. A controller integrates the first N nonzero terms of the density expansion about zero, including the constant. Limit absolute force error to 0.005 N for every allowed a. Assume exact inputs and arithmetic.',
    math: String.raw`q(x)=\frac{200\,\mathrm{N/m}}{1-(x/L)^2},\qquad F(a)=\int_0^{aL}q(x)\,dx`,
    tasks: [
      num(
        'Calculate the exact-model force at the longest setting.',
        'Reference force',
        'N',
        30 * Math.log(3),
        0.000051,
        'Substitute u = x/L, including the length factor in dx. Split the quadratic denominator into two linear factors.',
        [
          t(
            'The length scale converts 200 N/m to 60 N. The two partial fractions each have coefficient one half.',
            String.raw`\frac{1}{1-u^2}=\frac{1}{2(1-u)}+\frac{1}{2(1+u)}`,
          ),
          t(
            'The integrated result is 30 ln((1 + a)/(1 − a)) N. At a = 0.50 this gives 32.95837 N.',
          ),
        ],
        'Endpoint densities bound the force between 30 and 40 N.',
        [
          [30, 'This holds the density at its initial value along the whole strip.'],
          [
            60 * Math.log(3),
            'Check the coefficients of the two partial fractions by recombining them.',
          ],
        ],
      ),
      discrete(num(
        'Find the minimum positive integer N meeting the force tolerance over the entire interval.',
        'Terms retained',
        '',
        5,
        0.001,
        'Bound the geometric remainder above and below before integrating.',
        [
          t(
            'The positive geometric tail accumulates with length. Bound the reciprocal denominator using its endpoint values.',
            String.raw`\frac{60a^{2N+1}}{2N+1}\le\frac{F-F_N}{\mathrm N}\le\frac{60a^{2N+1}}{(2N+1)(1-a^2)}`,
          ),
          t(
            'At a = 0.50, an upper bound for N = 5 is about 0.00355114 N. For N = 4 even the lower bound is about 0.0130208 N. Removing more positive terms increases the shortfall.',
          ),
        ],
        'The five-term integral is about 32.954985 N, roughly 0.003384 N below the exact reference.',
        [
          [4, 'The first omitted contribution already exceeds the budget at the longest setting.'],
          [
            9,
            'Nine is the degree of the integrated force polynomial at the first passing truncation. Count the density terms, starting with the constant and advancing in steps of two.',
          ],
        ],
      ),{count:['term','terms']}),
      decide(
        'Could a fixed finite polynomial cover every length up to L?',
        [
          [
            'Yes, because the load interval has finite length.',
            'A finite interval can still have an infinite improper integral. Examine the logarithm as the moving endpoint approaches L.',
          ],
          [
            'No, because force is unbounded near L.',
            'The logarithm diverges as 1 − a tends to zero. Each finite polynomial integral stays finite there.',
          ],
          [
            'Yes, because continuity preserves the error limit up to L.',
            'The singularity at x = L removes the positive lower bound on the denominator.',
          ],
        ],
        1,
        'Take the limit of the exact primitive as a approaches one from below.',
        [
          t('The logarithm contains −ln(1 − a), which tends to positive infinity.'),
          t(
            'Each finite sum has a finite integral on the full unit interval. A uniform absolute guarantee up to that endpoint is impossible in this model.',
          ),
        ],
        'A physical strip would require a model for the extreme end.',
      ),
    ],
    defend:
      'Give a force formula valid for all allowed endpoints. Explain why the largest error occurs where you tested it and why one fewer term genuinely fails.',
    review: [
      t(
        'The substitution leaves a factor of 60 N in front of a dimensionless integral. Check the reference by differentiating with respect to a to recover Lq(aL).',
      ),
      t(
        'A finite geometric identity supplies the exact remainder without exchanging an infinite series with an integral.',
        String.raw`F(a)-F_N(a)=60\,\mathrm N\int_0^a\frac{u^{2N}}{1-u^2}\,du`,
      ),
      t(
        'This integral grows with a. Five terms through density power eight suffice. Four terms fail by a lower bound at one admissible endpoint. A loose upper estimate above tolerance would leave failure undecided.',
      ),
    ],
  },
  transfer: {
    brief:
      'Extend the range to 0 ≤ a ≤ 0.60 with the same 0.005 N tolerance. First assume exact input. Then suppose a display reading of 0.5999 represents any true a in [0.5998, 0.6000]. The controller must issue one force for that reading.',
    tasks: [
      discrete(num(
        'With an exact input over the extended range, how many nonzero density terms are now necessary and sufficient?',
        'New term count',
        '',
        7,
        0.001,
        'Repeat the two-sided remainder test at the new upper endpoint.',
        [
          t('For N = 6 the first omitted contribution is 60(0.6)¹³/13 = 0.00602801 N.'),
          t(
            'For N = 7 the upper bound is 60(0.6)¹⁵/(15 × 0.64) ≈ 0.00293866 N. Positivity makes seven minimal.',
          ),
        ],
        'The maximum actual shortfall for seven terms is about 0.00276411 N.',
      ),{count:['term','terms']}),
      num(
        'Even with exact integration, what is the smallest worst absolute error for this one display reading?',
        'Irreducible error',
        'N',
        0.00937324282203089,
        0.00000051,
        'The exact force increases over the input interval. Center one output between the two extreme forces.',
        [
          t(
            'The largest and smallest possible forces differ by F(0.6000) − F(0.5998) ≈ 0.01874649 N.',
          ),
          t(
            'Any common output must be at least half this distance from one extreme. The midpoint attains that bound, giving about 0.00937324 N.',
          ),
        ],
        'The slope near 0.60 is about 93.75 N per unit a. Multiplying by the half-width 0.0001 predicts the same scale.',
      ),
      decide(
        'Which change can address the display limitation while keeping the force tolerance?',
        [
          [
            'Double the retained powers at each reported input.',
            'More powers reduce truncation error at a given input. The same display still represents a range of true forces.',
          ],
          [
            'Use the upper endpoint behind each displayed value.',
            'That avoids underestimation but puts the full force range into the opposite endpoint error.',
          ],
          [
            'Narrow the input interval represented by each reading.',
            'A smaller force spread can leave room for the series error. Both contributions need a new bound.',
          ],
        ],
        2,
        'Would direct logarithm evaluation settle the input ambiguity?',
        [
          t('The input uncertainty alone exceeds the error allowance.'),
          t('Recheck both contributions after improving the input resolution.'),
        ],
        'Any shift from the midpoint worsens one endpoint.',
      ),
    ],
    defend:
      'Prove your bound for any one-number controller. Include a rule attaining the bound and explain which earlier guarantee still holds.',
    review: [
      t(
        'Seven terms are enough for exact inputs through 0.60. The density itself stays finite throughout this closed interval.',
      ),
      t(
        'For a displayed value, two possible endpoint forces must both lie within the requested tolerance of a common report. Their separation exceeds twice the tolerance. The midpoint equalizes the two extremes and still misses the target.',
      ),
    ],
  },
  rubric: [
    'Did I retain the differential length factor in the reference force?',
    'Did I prove a uniform upper bound and demonstrate failure for a smaller count?',
    'Did I separate error from the displayed input from error due to omitting terms?',
  ],
} satisfies StudyCase
