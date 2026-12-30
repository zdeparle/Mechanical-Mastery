import figures from '../figures/measure/07'
import type { Week } from '../types'

export default {
  figures,
  id: '07',
  title: 'Spectral measurements and window corrections',

  question:
    'An accelerometer record gives half the previous line amplitude after switching to a Hann window. Did the vibration change or did the analyst change the normalization?',
  goals: [
    'Relate sample count and rate to the Fourier frequency grid and leakage.',
    'Recover a coherent sinusoidal amplitude from a windowed real record.',
    'Distinguish a line amplitude from power spectral density and reconcile an integrated spectrum with a time record.',
  ],
  needs: [
    'Use complex exponentials to represent a cosine as positive and negative frequencies.',
    'Calculate peak, mean square and RMS for a sinusoid and convert time units.',
  ],
  onPaper: {
    after: 'How can a real tone disappear from its own bin?',
    title: 'The central bin of a Hann spectrum',
    ask: 'What fraction of the total mean square lies in bin 3 of the one-sided spectrum? Sample xₙ = 2 cos(2π·3n/16) m/s² for n = 0 through 15 at 16 samples/s. Apply a periodic Hann window, an unscaled forward transform and one-sided density normalization. There is no noise or drift.',
    steps: [
      {
        text: 'Without the window the spectrum has magnitude 16 at bins 3 and 13. The periodic Hann is ½ − ½ cos(2πn/16). Writing its cosine as two exponentials gives a central coefficient of 1/2 and a shift by one bin on each side with coefficient −1/4.',
        math: '(|Y_2|,|Y_3|,|Y_4|)=(4,8,4)\\ \\mathrm{m/s^2}',
      },
      {
        text: 'The sum of squared weights is 3N/8 = 6. All three bins are interior, so double their squared magnitudes in the one-sided density.',
        math: '\\begin{aligned}P_k&=\\frac{2|Y_k|^2}{16(6)}\\\\(P_2,P_3,P_4)&=\\left(\\tfrac13,\\tfrac43,\\tfrac13\\right)\\frac{(\\mathrm{m/s^2})^2}{\\mathrm{Hz}}\\end{aligned}',
      },
      {
        text: 'Each bin spans 1 Hz. The three contributions sum to 2 (m/s²)². The center bin contains only (4/3)/2 = 2/3 of that mean square.',
      },
    ],
    verify:
      'A sinusoid with peak 2 m/s² has RMS √2 m/s² over complete cycles. That agrees with the three-bin integral. Dividing the central amplitude by coherent gain answers a different question about peak amplitude.',
  },
  sections: [
    {
      title: 'Choose a record length for the question',
      steps: [
        {
          text: 'Collect N equally spaced real samples xₙ at fₛ samples per second. The corresponding transform period is N/fₛ. The elapsed time from the first sample to the last is one sample interval shorter. A discrete Fourier transform compares the record with a set of periodic basis functions.',
        },
        {
          text: 'Use an unscaled forward transform. A real window wₙ weights each sample before the sum. A rectangular window has every weight equal to one. Index k corresponds to k cycles over the transform period.',
          math: String.raw`X_k=\sum_{n=0}^{N-1}w_n x_n e^{-\mathrm i2\pi kn/N},\qquad f_k=\frac{k f_s}{N}`,
        },
        {
          text: 'A coherent tone completes an integer number of cycles. A tone between grid frequencies generally contributes to several bins, called leakage. Windowing trades a wider central lobe for lower distant leakage. Closely spaced lines may blend even when the frequency grid looks fine.',
        },
        {
          text: 'Adding zeros evaluates the finite record’s spectrum on a finer grid. It does not supply additional cycles. A longer stationary record is often needed to distinguish nearby components. A speed sweep may call for shorter overlapping records or rotation-based analysis instead.',
        },
      ],
    },
    {
      title: 'Normalize a line by the sum of weights',
      steps: [
        {
          text: 'For a real cosine at an interior bin k, half its amplitude belongs to each of two complex exponentials. At the positive bin the matching exponential adds in phase across the window. Assume the other exponential and other tones make zero contribution there.',
        },
        {
          text: 'Let S₁ be the sum of weights. The coherent gain is S₁/N. Recover peak amplitude from the positive frequency coefficient and divide by √2 for the RMS of that sinusoid.',
          math: String.raw`A_{\rm pk}=\frac{2|X_k|}{S_1},\qquad A_{\rm rms}=\frac{A_{\rm pk}}{\sqrt{2}}`,
        },
        {
          text: 'DC has no separate negative-frequency partner. For even N the Nyquist bin is also unpaired. Use no doubling at either. A Nyquist component cannot establish a unique analog peak and phase. A window correction alone cannot remove an off-grid amplitude bias.',
        },
        {
          text: 'For a periodic Hann window use wₙ = 0.5 − 0.5cos(2πn/N). Predict the coherent gain and the sum of squared weights for this eight-sample case.',
          program: {
            source: `from math import pi, cos
n = 8
w = [0.5 - 0.5*cos(2*pi*i/n) for i in range(n)]
print(round(sum(w)/n, 3), round(sum(x*x for x in w), 3))`,
            output: '0.5 3.0',
            explain:
              'The cosine samples cancel in the sum. Squaring introduces a nonzero mean from cosine squared, so the second sum is 3N/8 for this periodic window.',
          },
        },
      ],
    },
    {
      title: 'Normalize a density by the sum of squared weights',
      steps: [
        {
          text: 'A power spectral density describes mean square per hertz. Set S₂ equal to the sum of squared window weights. For a real record retain the nonnegative frequencies with a factor dₖ of two at interior bins and one at DC and any Nyquist bin.',
          math: String.raw`P_k=\frac{d_k|X_k|^2}{f_s S_2},\qquad B_{\rm eq}=\frac{f_s S_2}{S_1^2}`,
        },
        {
          text: 'The equivalent noise bandwidth Bₑq is one grid spacing for a rectangular window and 1.5 spacings for a periodic Hann of ordinary length. It relates coherent line response to the bandwidth admitted for flat noise. A density ordinate depends on the window and record length.',
        },
        {
          text: 'Parseval’s identity gives a useful normalization test. With spacing Δf = fₛ/N the integrated one-sided density equals a weighted time-domain mean square. For a rectangular window this reduces to the ordinary record mean square.',
          math: String.raw`\sum_{k=0}^{\lfloor N/2\rfloor}P_k\Delta f=\frac{\sum_n w_n^2x_n^2}{S_2}`,
        },
        {
          text: 'Separate a mean or slow drift before estimating vibration energy when the measurement definition excludes those components. Report any detrending, window, length, overlap and averaging. Averaging multiple spectra can reduce random variation while sacrificing resolution if segments are shortened.',
        },
      ],
    },
    {title:'How can a real tone disappear from its own bin?',steps:[
      {text:'A 64-sample record consists of two cosines starting at positive peaks. They complete six and seven cycles with peak voltages 2 and 1 V respectively. Their unscaled rectangular DFT coefficients at those positive bins are 64 and 32 V, both real.'},
      {text:'Write the periodic Hann cosine as two complex exponentials. Multiplication by each exponential shifts the DFT by one bin. Call the original coefficients X and the windowed ones Y.',
        math:'w_n=\\tfrac12-\\tfrac14 e^{j2\\pi n/N}-\\tfrac14 e^{-j2\\pi n/N},\\qquad Y_k=\\tfrac12 X_k-\\tfrac14(X_{k-1}+X_{k+1})'},
      {text:'The neighboring terms combine with their phases intact. At bin seven they cancel exactly.',
        math:'Y_6=32-8=24\\ \\mathrm V,\\qquad Y_7=16-16=0'},
      {text:'Even dividing by the correct coherent gain cannot recover a line from that zero alone. Under the stated exact coherence, compare the original rectangular bins. For an unknown record, try a longer stationary acquisition.'}
    ]},
  ],
  worked: [
    {
      title: 'Distinguish grid spacing from added information',
      prompt:
        'A record contains 600 samples at 2400 samples per second. Find the original spacing, the bin for 92 Hz and the spacing after padding to 2400 samples.',
      steps: [
        {
          text: 'The transform period is 600/2400 = 0.25 s and the spacing is 4 Hz. The 92 Hz tone completes 23 cycles in that period, placing it at bin 23.',
        },
        {
          text: 'Padding produces a 1 Hz grid, moving the sampled frequency label to bin 92. The original transform period remains 0.25 s. The actual first-to-last sample span is 599/2400 ≈ 0.24958 s.',
        },
      ],
      check:
        'Two tones separated by 1 Hz accumulate only one quarter-cycle of relative phase over the original transform period. The new grid alone cannot guarantee separation.',
    },
    {
      title: 'Recover the missing factor of two',
      prompt:
        'A coherent interior tone gives transform magnitude 40 V using a periodic Hann over 200 samples. Assume good separation from other components. Find the peak and RMS voltage.',
      steps: [
        {
          text: 'The weight sum is 100. The peak is 2·40/100 = 0.80 V. The sinusoidal RMS is 0.80/√2 ≈ 0.566 V.',
        },
        {
          text: 'Using N in place of the weight sum gives only 0.40 V. The chosen window attenuates the uncorrected coefficient by its coherent gain.',
        },
      ],
      check:
        'A rectangular record of the same pure tone would have magnitude 80 V and a weight sum of 200, giving the same recovered peak.',
    },
    {
      title: 'Integrate noise over a stated band',
      prompt:
        'A one-sided voltage density is flat at 0.002 V²/Hz over twenty interior bins of width 2 Hz. Assuming these bins define the entire band of interest, find the in-band RMS voltage.',
      steps: [
        {
          text: 'Multiply each density value by its bin width and sum. The band mean square is 20·2·0.002 = 0.08 V².',
        },
        {
          text: 'The square root gives about 0.283 V RMS. The reported density already includes the negative-frequency contribution.',
        },
      ],
      check: 'Doubling the width of a band with this same flat density increases RMS by √2.',
    },
  ],
  practice: [
    {
      kind: 'number',
      label: 'Frequency spacing',
      unit: 'Hz',
      value: 1.25,
      abs: 0.0005,
      slips: [
        {
          value: 0.8,
          feedback: 'That is the transform period in seconds. Frequency spacing is its reciprocal.',
        },
      ],
      prompt:
        'A uniformly sampled record of 4096 values was taken at 5120 samples per second. Find the unpadded transform spacing.',
      hint: 'How many records of this duration fit in one second?',
      solution: [{ text: 'The transform treats the sample block as one period of duration N/fs = 4096/5120 = 0.8 s. Its frequency spacing is 1/0.8 = 1.25 Hz.' }],
      check: 'Bin 80 then represents 100 Hz.',
    },
    {
      kind: 'choice',
      prompt:
        'A constant 3 V signal is multiplied by a window with weight sum 80. The unscaled DC coefficient is 240 V. Which reconstruction gives the signed mean for this signal?',
      hint: 'DC is its own negative-frequency partner.',
      options: [
        {
          text: 'Divide 240 by 80.',
          feedback: 'The DC coefficient is the weighted sum without a separate conjugate partner.',
        },
        { text: 'Double 240 before dividing by 80.', feedback: 'Doubling counts the single DC term twice.' },
        {
          text: 'Divide 240 by 80√2.',
          feedback: 'A constant has RMS equal to its magnitude. The sinusoidal conversion is inappropriate.',
        },
      ],
      correct: 0,
      solution: [
        { text: 'For xₙ = c the coefficient is c times the sum of weights, so division recovers 3 V.' },
      ],
      check: 'Keeping the sign also recovers a negative constant correctly.',
    },
    {
      kind: 'number',
      label: 'Peak acceleration',
      unit: 'm/s²',
      value: 0.625,
      abs: 0.0005,
      slips: [
        {
          value: 0.3125,
          feedback:
            'An interior real cosine contributes to a pair of Fourier coefficients. Include the factor of two.',
        },
      ],
      prompt:
        'A real sinusoid at an isolated interior frequency bin has unscaled transform magnitude 80 m/s². It is coherent with the record. The window weights sum to 256, and the negative-frequency image contributes zero at this bin. Find peak sinusoidal acceleration.',
      hint: 'Combine the equal amplitudes at the two conjugate bins.',
      solution: [{ text: 'The peak is 2·80/256 = 0.625 m/s².' }],
      check: 'Each exponential in the real sinusoid has half the peak amplitude. At this positive-frequency bin the negative-frequency image contributes zero, so 256 × 0.625/2 recovers the measured magnitude of 80 m/s².',
    },
    {
      kind: 'choice',
      prompt:
        'A stationary sine lies between two interior frequency bins. Its strongest bin reads low despite the correct window gain adjustment. Which change directly checks for bias from the frequency offset?',
      hint: 'Consider where the sinusoid lies relative to the frequency grid.',
      options: [
        {
          text: 'Apply the coherent gain correction a second time.',
          feedback: 'The first correction already accounts for the window sum.',
        },
        {
          text: 'Compare with a whole number of periods in the record.',
          feedback:
            'Placing the tone on the grid removes the original offset for an isolated interior component.',
        },
        {
          text: 'Discard the complex phase and double every coefficient.',
          feedback: 'Changing representation cannot move the tone onto a grid frequency.',
        },
      ],
      correct: 1,
      solution: [
        {
          text: 'A tone between bins distributes energy across the main lobe. A coherent comparison tests the bias caused by sampling that lobe away from its center.',
        },
      ],
      check: 'The test requires a stable tone frequency throughout both records.',
    },
    {
      kind: 'number',
      label: 'Equivalent bandwidth',
      unit: 'Hz',
      value: 6,
      abs: 0.005,
      slips: [
        {
          value: 4,
          feedback: 'That is the unpadded grid spacing. Include the squared weights in the noise bandwidth.',
        },
      ],
      prompt:
        'For 500 samples at 2000 samples per second, a window has weight sum 250 and squared-weight sum 187.5. Find its equivalent noise bandwidth.',
      hint: 'Multiply the sampling rate by the squared-weight sum and divide by the square of the weight sum.',
      solution: [{ text: 'The ratio is 2000·187.5/250² = 6 Hz.' }],
      check: 'This is 1.5 times the 4 Hz unpadded spacing, consistent with a periodic Hann window.',
    },
  ],
  assignment: {
    title: 'Reconcile two vibration spectra',
    brief:
      'Generate a paper record xₙ = 1.5cos(2π·10n/128) + 0.4cos(2π·17n/128) in m/s² for n = 0 through 127. The rate is 1024 samples per second. Use first a rectangular and then a periodic Hann window. The two tones occupy one channel. Assume no bias or noise.',
    deliverables: [
      'Determine the frequency, unscaled coefficient magnitude and reconstructed peak for each tone under both windows.',
      'Obtain the one-sided Hann density at the central bin and two neighboring bins for each tone. Sum with the bin width to estimate total RMS.',
      'Explain the difference between a line-height comparison and an energy comparison. Predict what changes if the second tone shifts by half a bin.',
    ],
    review: [
      {
        text: 'The grid is 8 Hz. The tones are 80 and 136 Hz. The rectangular magnitudes are 96 and 25.6 with weight sum 128. The periodic Hann magnitudes are 48 and 12.8 with weight sum 64. Both recover peaks 1.5 and 0.4 m/s².',
      },
      {
        text: 'Write the periodic Hann as ½ minus two complex exponentials at ±1 bin, each with coefficient ¼. Multiplication gives ½ of the rectangular coefficient at its original bin and −¼ of that coefficient at each adjacent bin. The tones here are far enough apart that these copies do not overlap. With squared-weight sum 48, the central densities are 0.09375 and about 0.006667 in (m/s²)²/Hz. Each adjacent density is one quarter of its corresponding center.',
      },
      {
        text: 'Multiply the total across the six bins by 8 Hz. The mean square is 1.205 (m/s²)² and RMS is about 1.098 m/s², agreeing with the time record. The original tones are coherent and well separated. A half-bin shift spreads the second line beyond three bins, so use a wider integration and check against weighted time-domain energy.',
      },
    ],
  },
  readings: [
    {
      title: 'NI · Understanding FFTs and windowing',
      url: 'https://www.ni.com/en/shop/data-acquisition/measurement-fundamentals/analog-fundamentals/understanding-ffts-and-windowing.html',
      lookFor: 'Identify how periodicity and a window alter the leakage of a tone between frequency bins.',
    },
    {
      title: 'SciPy · Spectral analysis',
      url: 'https://docs.scipy.org/doc/scipy/tutorial/signal.html#spectral-analysis',
      lookFor:
        'Compare amplitude normalization using the window sum with density normalization using the squared weights.',
    },
  ],
} satisfies Week
