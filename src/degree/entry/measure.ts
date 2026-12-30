import figuresE3 from '../figures/returns/measure/E3'
import {decide, numerical, text} from '../instruction'
import type {Entry} from './types'

export default [
  {
    skill: 'Separate repeat scatter from a shared offset',
    repair: {
      title: 'List deviations from the mean and from the reference',
      why: 'Statistics distinguishes repeatability from agreement with a reference. That distinction determines which problem more readings can resolve.',
      url: '/courses/statistics/01',
      steps: [
        text('An instrument reads 21.1, 21.2 and 21.3 mm on a 21.0 mm reference. Its mean reading is 21.2 mm.'),
        text('Deviations from the mean are −0.1, 0 and +0.1 mm. The mean indication error against the reference is +0.2 mm.'),
        text('Subtract 0.2 mm from every reading. The mean now matches the reference while the spacing among the readings stays fixed.')
      ]
    },
    checks: [
      numerical('A 40.00 mm reference gives readings 40.06, 40.04 and 40.05 mm. What signed correction added to each reading would align this run’s mean with the reference?',
        'Additive correction', 'mm', -0.05, 0.0001, 'Distinguish the observed indication error from the quantity that cancels it.',
        [text('The mean is 40.05 mm. The indication error is 40.05 − 40.00 = +0.05 mm.'),
         text('The required correction is the negative of that error, −0.05 mm.')],
        'The corrected readings 40.01, 39.99 and 40.00 mm average 40.00 mm. This run alone cannot establish the correction at other lengths.',
        [[0.05, 'Adding the observed positive error again would double the discrepancy.'], [0.02, '0.02 mm describes the span of repeat readings.']]),
      decide('A balance adds a fixed offset b plus independent, zero-mean random errors of variance σ². What happens to the error of an average of four repeated readings on the same mass?',
        [['Its mean is b/4 and its variance is σ²/4.', 'The fixed offset contributes four times to the sum before division by four.'],
         ['Its mean is b and its variance is σ²/16.', 'Four independent error variances add in the numerator of the average.'],
         ['Its mean is b and its variance is σ²/4.', 'A common offset survives averaging, while independent errors contribute one fourth the original variance.']],
        2, 'Write the average error as a constant plus one quarter of a sum.',
        [text('The expected value is (4b + 0)/4 = b.'),text('The variance of the independent sum is 4σ². Dividing the sum by four multiplies its variance by 1/16.')],
        'If σ is zero, repeated readings agree perfectly even with b present.')
    ]
  },
  {
    skill: 'Fit a line and inspect a new reading',
    repair: {
      title: 'Keep the reference on the horizontal axis',
      why: 'The fitted line from Computing predicts instrument response for a known input. Its residuals have the units of that response.',
      url: '/courses/computing/13',
      steps: [
        text('Two standards at 0 and 5 N give outputs 12 and 32 mV. The line through them has slope 4 mV/N and intercept 12 mV.'),
        text('At 3 N it predicts 24 mV. A separate check gives 23 mV, a measured-minus-predicted residual of −1 mV.'),
        text('Dividing the residual by the slope expresses the discrepancy as −0.25 N at the input.')
      ]
    },
    checks: [
      decide('A line fitted to voltage versus force is V = 8 + 3F, with V in mV and F in N. A separate 6 N standard reads 29 mV. What is its measured-minus-predicted output residual?',
        [['+3 mV', 'The model predicts 26 mV. The reading is 3 mV higher.'],
         ['−3 mV', 'That is the predicted value minus the measured one.'],
         ['+1 N', 'This expresses the discrepancy at the input after division by the sensitivity.']],
        0, 'The residual requested here is in the units of the recorded response.',
        [text('At 6 N the line predicts 8 + 3 × 6 = 26 mV.'),text('Subtracting this from the measured 29 mV gives +3 mV.')],
        'Adding the residual back to the model prediction restores the reading.'),
      numerical('Fit an unweighted least-squares line with a free intercept to input values 0, 2 and 4 and matching outputs 1, 4 and 11. All quantities are dimensionless. Find the slope.',
        'Fitted slope', '', 2.5, 0.001, 'Center each input at its mean. The middle point has zero leverage on the centered numerator of the slope.',
        [text('The centered inputs are −2, 0 and 2. Their squares sum to 8.'),
         text('The centered inputs sum to zero, so the numerator is −2 × 1 + 0 × 4 + 2 × 11 = 20. The slope is 20/8 = 2.5.')],
        'The fitted line passes through the means (2, 16/3). With this slope the two endpoint residuals are equal.',
        [[2.6, 'A line forced through the origin gives 52/20 = 2.6. The intercept here is free.'], [1.5, 'The first two points alone give 1.5. Include the third point in the fit.']])
    ]
  },
  {
    drawings:figuresE3,
    skill: 'Estimate the signed difference of two divider outputs',
    repair: {
      title: 'Find each midpoint against the same return',
      why: 'The bridge analysis in Circuits prepares you to measure a small differential voltage on top of a much larger common signal.',
      url: '/courses/circuits/12',
      steps: [
        text('Connect 3 kΩ above 2 kΩ across a 5 V source. With no midpoint load, the lower resistor gets 2/5 of the supply, or 2 V.'),
        text('An identical leg alongside it has the same potential. Subtracting the two midpoints gives zero.'),
        text('If the second leg uses equal resistors its midpoint becomes 2.5 V. The first midpoint minus the second then reads −0.5 V.')
      ]
    },
    checks: [
      numerical('Two unloaded dividers share a +6 V supply and a 0 V return. Left resistances from top to bottom are 2 kΩ and 1 kΩ. Right resistances are 1 kΩ and 1 kΩ. Find left midpoint minus right midpoint.',
        'Difference', 'V', -1, 0.001, 'Use the fraction across the lower resistor for each midpoint.',
        [text('The left midpoint is 6 × 1/3 = 2 V. The right is 6 × 1/2 = 3 V.'),
         text('In the stated order the difference is 2 − 3 = −1 V.')],
        'A higher top resistance on the left lowers its midpoint compared with the symmetric right leg.',
        [[1, 'The right midpoint exceeds the left. Check the lead order.'], [2, '2 V is the left midpoint measured against the common return.']]),
      decide('A balanced bridge consists of two unloaded resistive dividers across the same ideal positive DC supply. Both resistors in the left leg double. What happens to the midpoint difference?',
        [['The left midpoint doubles.', 'The larger lower resistor carries only half the original current.'],
         ['It remains zero.', 'Both resistance fractions are unchanged.'],
         ['The left midpoint halves.', 'A drop in leg current alone would reduce the midpoint. The lower left resistance also changes.']],
        1, 'Compare R₂/(R₁ + R₂) before and after scaling both resistances.',
        [text('The common factor of two cancels in the left resistance ratio.'),text('The right ratio stays fixed, so both midpoints remain equal.')],
        'The left leg draws half its original current. A fixed midpoint load could invalidate the ratio argument.')
    ]
  }
] satisfies Entry[]
