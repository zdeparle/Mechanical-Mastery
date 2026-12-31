import drawing from '../../figures/labs/measure/03'
import {withWords} from '../../unitWords'
import type { Investigation } from '../types'
import { text as t, numerical as num, decide, assignment, reading } from '../../instruction'
export default {
  drawing,
  title: 'Would more thickness readings settle a flexure decision?',
  question:
    'An inspection report uses the mean thickness of a flexure to estimate its bending section property. Can repeated readings at one location support a lower limit of 13.210 mm⁴?',
  predict:
    'When thickness enters a formula cubed, what happens to a small fractional thickness uncertainty? Identify one uncertainty that repeating a reading cannot average away.',
  context: [
    t(
      'The rectangular section has exact width 20.000 mm for this exercise. The six indications at one section are independent repeats with ordinary display variation included. Add a common certificate correction of +0.004 mm to the mean. Its standard uncertainty is 0.004 mm.',
    ),
    t(
      'A separate common alignment offset has a rectangular distribution within ±0.006 mm and best estimate zero. Treat the repeatability, certificate and alignment contributions as independent. Use sample standard deviation s with n − 1 degrees of freedom.',
      String.raw`h=\bar x+0.004\ \mathrm{mm},\qquad u_h^2=\frac{s^2}{n}+u_{\rm cert}^2+\frac{(0.006\ \mathrm{mm})^2}{3}`,
    ),
    t(
      'The bending axis runs through the centroid parallel to the width. Use first-order propagation for I = b h³/12 and an agreed multiplier of 2. Declare conformity only if I − 2uᵢ reaches the lower limit. No exact coverage probability is assigned to this multiplier.',
    ),
  ],
  record: {
    title: 'Indicated thickness at a single reference section',
    method:
      'Synthetic independent repeats in millimetres with display resolution already reflected in their spread. Use all six displayed values. Reserve the question of unlimited repetition for the report. No measurements at other sections are supplied.',
    columns: ['Repeat', 'Indication (mm)'],
    rows: [
      [1, 1.99],
      [2, 2],
      [3, 2.01],
      [4, 2.01],
      [5, 2],
      [6, 1.99],
    ],
  },
  tasks: [
    num(
      'What standard uncertainty comes from repeatability of the mean alone?',
      'Repeatability of mean',
      'μm',
      1000 * Math.sqrt(0.0004 / 30),
      0.00055,
      'Use the sample standard deviation of individual indications and divide by the square root of six.',
      [
        t(
          'The indication mean is 2.000 mm. Squared residuals sum to 0.0004 mm², so the sample variance is 0.00008 mm².',
        ),
        t('The standard deviation of the mean is √(0.00008/6) mm, or 3.6515 μm.'),
      ],
      'A common additive correction changes the mean while leaving these residuals unchanged.',
      [
        [
          Math.sqrt(80),
          'That is the scatter of one indication. Six independent repeats contribute to the reported mean.',
        ],
      ],
    ),
    withWords(num(
      'Combine all three terms. Report the standard uncertainty of corrected thickness in micrometres.',
      'Combined thickness uncertainty',
      'μm',
      Math.sqrt(80 / 6 + 16 + 12),
      0.00055,
      'Convert the bounded alignment term to a standard uncertainty before squaring.',
      [
        t(
          'The certificate contributes 4² = 16 μm² and alignment contributes 6²/3 = 12 μm². Neither common contribution decreases across these repeats.',
        ),
        t('Adding 80/6 μm² and taking the square root gives 6.429 μm.'),
      ],
      'Repeats alone cannot reduce this below the root of 28 μm².',
      [
        [
          Math.sqrt(80 / 6 + 16 + 36),
          'The alignment value is a half-width of a rectangular distribution. Divide its variance contribution by three.',
        ],
      ],
    )),
    num(
      'Calculate the guarded lower value I − 2uᵢ using first-order propagation.',
      'Lower value',
      'mm⁴',
      13.1552997349696,
      0.00055,
      'Differentiate I with respect to h at the corrected thickness. Convert micrometres back to millimetres before multiplying.',
      [
        t('At h = 2.004 mm the estimate is 13.413493 mm⁴. The sensitivity b h²/4 is 20.08008 mm³.'),
        t(
          'Multiplying by 0.0064291 mm gives uᵢ = 0.129097 mm⁴. Subtract two such uncertainties for 13.155300 mm⁴.',
        ),
      ],
      'The fractional uncertainty of I is three times that of h under this linearization.',
      [[13.41349344, 'The point estimate still needs the agreed uncertainty allowance.']],
    ),
    decide(
      'How should the current inspection be classified?',
      [
        [
          'The estimate above 13.210 mm⁴ demonstrates conformity.',
          'The stated rule evaluates the guarded lower value.',
        ],
        [
          'The available evidence cannot demonstrate conformity at this section.',
          'The guarded lower value misses the limit. The evidence also does not establish a deficient true section.',
        ],
        [
          'This section is demonstrably undersized.',
          'The record concerns a single location and a guarded inference, with no evidence for every other section.',
        ],
      ],
      1,
      'Keep the scope of the reference section and the lower decision rule separate.',
      [
        t(
          'The point estimate clears the threshold by about 0.2035 mm⁴. The two-standard-uncertainty allowance is about 0.2582 mm⁴.',
        ),
        t(
          'The lower result falls short by about 0.0547 mm⁴. Record the decision as unresolved under this rule.',
        ),
      ],
      'Inspecting many sections would answer a different question from repeating at one location.',
    ),
  ],
  report: assignment(
    'Evaluate an inspection budget change',
    'Keep the mean fixed. First let the number of repeats grow without bound. Then evaluate six repeats with an improved standard certificate uncertainty of 0.002 mm and an alignment bound of ±0.003 mm. Keep the same correction and repeat variance.',
    [
      'Separate the uncertainty that averages down from the two common effects.',
      'Calculate the lower values under both alternatives.',
      'Recommend where to spend effort and identify which section the decision covers.',
    ],
    [
      t(
        'With unlimited independent repeats the standard uncertainty approaches √28 = 5.292 μm. The guarded lower value approaches 13.2010 mm⁴ and still misses 13.210 mm⁴.',
      ),
      t(
        'The improved six-reading budget gives √(80/6 + 4 + 3) = 4.509 μm. The guarded lower value rises to about 13.2324 mm⁴.',
      ),
      t(
        'Under the fixed-mean assumption the improved certificate and alignment support the specified rule. Check that the actual correction and repeat behavior remain valid after changing the setup. Other sections remain uncharacterized.',
      ),
    ],
  ),
  readings: [
    reading(
      'NIST · Combining uncertainty components',
      'https://physics.nist.gov/cuu/Uncertainty/combination.html',
      'Review first-order sensitivity coefficients and independent standard uncertainties.',
    ),
    reading(
      'JCGM 106 · Measurement uncertainty in conformity assessment',
      'https://www.bipm.org/en/doi/10.59161/JCGM106-2012',
      'Identify where a decision rule enters an assessment against a specification limit.',
    ),
  ],
} satisfies Investigation
