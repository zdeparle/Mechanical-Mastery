import drawing from '../../figures/labs/measure/07'
import type { Investigation } from '../types'
import { text as t, numerical as num, decide, assignment, reading, python } from '../../instruction'
export default {
  drawing,
  title: 'Can the spectral report reproduce the vibration meter?',
  question:
    'A short periodic record shows one prominent interior line. Its calculated RMS is inside the limit while an independent digital meter reports a higher value. Was a contribution lost?',
  predict:
    'Name the two bins in an even-length real Fourier transform that have no separate negative-frequency partners. Predict what happens if either is doubled in a one-sided power sum.',
  context: [
    t(
      'Eight acceleration samples span one record at 800 samples/s. Assume coherent periodic repetition, a rectangular window and no missing samples. Use the unscaled forward discrete Fourier transform. The bin spacing is 100 Hz.',
      String.raw`X_k=\sum_{n=0}^{7}x_n\exp(-2\pi i kn/8)`,
    ),
    t(
      'For a one-sided mean-square contribution, divide |Xₖ|² by 8² and multiply by two only for k = 1, 2 and 3. The constant and alternating components each occur only once. Treat these as discrete sample statistics.',
    ),
    t(
      'The ordinary 200 Hz line must have RMS no greater than 3.60 m/s². The total after removing the mean must also have RMS no greater than 3.65 m/s². Withhold the independent meter value of 3.67 m/s² until the final comparison. Use ±0.01 m/s² for agreement.',
    ),
  ],
  record: {
    title: 'Equally spaced accelerometer samples',
    method:
      'Synthetic exact discrete samples obtained by superposing a constant, an interior harmonic and an alternating component. Use all rows. Keep the independent mean-removed meter check separate from the transform calculation.',
    columns: ['Sample n', 'Acceleration (m/s²)'],
    rows: [
      [0, 6],
      [1, 3],
      [2, -2],
      [3, -3],
      [4, 6],
      [5, 3],
      [6, -2],
      [7, -3],
    ],
  },
  tasks: [
    num(
      'Compute the peak amplitude of the 200 Hz component.',
      'Interior peak',
      'm/s²',
      5,
      0.0005,
      'For k = 2 the complex weights repeat as 1, −i, −1 and i. Use the full record.',
      [
        t(
          'The two groups of four each contribute 8 − 6i m/s². Thus X₂ = 16 − 12i m/s² and its magnitude is 20 m/s².',
        ),
        t('The real sinusoid uses both signed frequencies. Its peak amplitude is 2 × 20/8 = 5 m/s².'),
      ],
      'The corresponding line RMS is 5/√2 = 3.536 m/s².',
      [
        [
          2.5,
          'This magnitude belongs to one signed-frequency coefficient. The interior real sinusoid has a conjugate partner.',
        ],
      ],
    ),
    num(
      'Compute the one-sided RMS contribution at 400 Hz.',
      'Alternating RMS',
      'm/s²',
      1,
      0.0005,
      'Multiply successive values by +1 and −1 alternately. Count the resulting bin once.',
      [
        t('The alternating sum is 6 − 3 − 2 + 3 repeated twice, giving X₄ = 8 m/s².'),
        t('The mean-square term is 8²/8² = 1 in squared acceleration units. Its RMS is 1 m/s².'),
      ],
      'At the Nyquist bin the sampled pattern takes only the values +1 and −1 for this component.',
      [
        [
          Math.SQRT2,
          'Doubling the alternating-bin power would count the same sampled component a second time.',
        ],
      ],
    ),
    num(
      'Combine the nonconstant bins. What total RMS remains after mean removal?',
      'Mean-removed RMS',
      'm/s²',
      Math.sqrt(13.5),
      0.00055,
      'Sum the mean-square contributions before taking one square root.',
      [
        t(
          'Odd bins vanish because the second four samples repeat the first four. The interior pair contributes 2 × 20²/64 = 12.5 and the alternating bin adds 1.',
        ),
        t('The resulting RMS is √13.5 = 3.67423 m/s². The mean of 1 m/s² is excluded.'),
      ],
      'Subtracting the mean from each sample directly gives a sum of squared residuals of 108 in squared acceleration units.',
      [
        [
          Math.sqrt(14.5),
          'The DC bin contributes another unit of mean square. Remove it for this comparison.',
        ],
      ],
    ),
    decide(
      'How should the meter and vibration criteria be reported?',
      [
        [
          'Only total vibration fails despite agreement with the meter.',
          'The reconstructed total agrees within 0.01 m/s². The alternating contribution takes it above 3.65 m/s².',
        ],
        [
          'Both criteria pass because the largest ordinary line is below 3.60 m/s² RMS.',
          'The total includes a second nonconstant contribution at the Nyquist frequency.',
        ],
        [
          'Reject the meter because the 200 Hz peak exceeds the meter reading.',
          'A peak amplitude and a mean-removed RMS are different quantities.',
        ],
      ],
      0,
      'Compare each requirement with its own statistic. Use the meter only to cross-check the total.',
      [
        t('The 200 Hz line clears its limit by about 0.064 m/s². The total exceeds its limit by 0.024 m/s².'),
        t(
          'The meter differs from the reconstructed total by about 0.0042 m/s². The failure is consistent across the two reductions.',
        ),
      ],
      'The Nyquist-bin value describes the sampled alternating component. A continuous waveform could have an unobserved quadrature component at that frequency.',
    ),
  ],
  report: assignment(
    'Audit a one-sided spectrum exporter',
    'Verify the mean-square identity in time and frequency. Quantify the error if the exporter doubles the alternating-bin power. Explain what additional test would distinguish real near-Nyquist motion from an alias.',
    [
      'Show the constant, interior and alternating contributions.',
      'Compare mean-removed RMS for correct and faulty reductions.',
      'Specify an independent sampling check and state the limits of the present record.',
    ],
    [
      python(
        'Evaluate the one-sided powers from the unscaled transform.',
        `from cmath import exp, pi
from math import sqrt
x = [6,3,-2,-3,6,3,-2,-3]
power = []
for k in range(5):
    X = sum(v*exp(-2j*pi*k*n/8) for n,v in enumerate(x))
    power.append((1 if k in (0,4) else 2)*abs(X/8)**2)
print([round(v, 4) for v in power])
print(sum(v*v for v in x)/8, round(sum(power), 4))
print(round(sqrt(sum(power[1:])), 4))`,
        `[1.0, 0.0, 12.5, 0.0, 1.0]
14.5 14.5
3.6742`,
        'Mean square with the constant included is 14.5 in either domain.',
      ),
      t(
        'Doubling the alternating power gives √(12.5 + 2) = 3.8079 m/s² after mean removal. The error of about +0.1337 m/s² would break meter agreement.',
      ),
      t(
        'Repeat with a higher sampling rate and a characterized analog input filter. A genuine 400 Hz line should remain at 400 Hz within resolution while many folded contributions would move.',
      ),
    ],
  ),
  readings: [
    reading(
      'SciPy · Spectral analysis',
      'https://docs.scipy.org/doc/scipy/tutorial/signal.html#spectral-analysis',
      'Check how one-sided spectra account for the zero and Nyquist components.',
    ),
    reading(
      'NI · Understanding FFTs and windowing',
      'https://www.ni.com/en/shop/data-acquisition/measurement-fundamentals/analog-fundamentals/understanding-ffts-and-windowing.html',
      'Distinguish a coherent finite record from a signal that leaks across multiple bins.',
    ),
  ],
} satisfies Investigation
