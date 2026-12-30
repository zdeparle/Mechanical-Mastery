import figures from '../figures/measure/05'
import type { Week } from '../types'

export default {
  figures,
  id: '05',
  title: 'Signal loading, interference and timing',

  question:
    'A shaft power estimate changes when two acquisition channels swap order. Could a timing difference or the measurement input itself be responsible?',
  goals: [
    'Estimate resistive and frequency-dependent loading of a signal source.',
    'Convert finite common-mode rejection into an equivalent differential error.',
    'Calculate phase and average-power errors caused by channel skew and distinguish them from random jitter.',
  ],
  needs: [
    'Solve a resistive voltage divider and evaluate a first-order frequency response.',
    'Use the product identity for sinusoids and calculate an average over whole cycles.',
  ],
  sections: [
    {
      title: 'Account for the instrument as part of the circuit',
      steps: [
        {
          text: 'Represent a linear sensor output by an open-circuit voltage Vₛ and a series source resistance Rₛ. A recorder with finite input resistance Rᵢ draws current. The terminal voltage differs from the open-circuit value even if the recorder’s internal conversion is exact.',
          math: String.raw`\frac{V_m}{V_s}=\frac{R_i}{R_s+R_i},\qquad \frac{V_s-V_m}{V_s}=\frac{R_s}{R_s+R_i}`,
        },
        {
          text: 'If a cable and input add total capacitance C in parallel with Rᵢ, the response has the same resistive DC gain and a time constant (Rₛ in parallel with Rᵢ) times C. Even as the recorder resistance tends to infinity, the DC ratio tends to one while the time constant tends to RₛC. The cable alone can therefore limit bandwidth.',
          math: String.raw`\tau=\frac{R_sR_i}{R_s+R_i}C,\qquad \frac{V_m(s)}{V_s(s)}=\frac{R_i}{R_s+R_i}\frac1{1+s\tau}`,
        },
        {
          text: 'A buffer with suitable input resistance and low output resistance can reduce loading. Include its offset, noise, range and bandwidth in the model. Multiplexed inputs can also require settling after switching between channels with different signal levels.',
        },
      ],
    },
    {
      title: 'Track common and differential components separately',
      steps: [
        {
          text: 'For two input potentials V₊ and V₋ relative to the instrument reference, the differential signal is V₊ − V₋ and the common-mode signal is their mean. An ideal differential amplifier would respond only to the difference.',
        },
        {
          text: 'A linear model has output A_d V_d + A_c V_c. The common-mode rejection ratio is the magnitude |A_d/A_c|. In decibels use twenty times the base-ten logarithm. Dividing the common-mode output by differential gain gives its equivalent input error magnitude.',
          math: String.raw`|e_{\rm in}|=\frac{|V_c|}{10^{\mathrm{CMRR}_{\rm dB}/20}}`,
        },
        {
          text: 'Check the allowed common-mode range and output headroom. Rejection specifications apply within operating conditions and may fall with frequency. Unequal source impedances or unequal channel filters can convert part of a shared interference into a true differential signal.',
        },
        {
          text: 'Predict the equivalent input error for a 2 V common-mode tone at two different rejection ratings. The result is printed in microvolts.',
          program: {
            source: `common = 2
ratings = [80, 100]
errors = [1e6*common/10**(db/20) for db in ratings]
print(errors)`,
            output: '[200.0, 20.0]',
            explain:
              'Increasing the rejection ratio by 20 dB reduces the equivalent amplitude by a factor of ten for the same common-mode input.',
          },
        },
      ],
    },
    {
      title: 'Measure simultaneous quantities at the same time',
      steps: [
        {
          text: 'Suppose channel B is sampled Δt later than A but assigned the same timestamp. A steady sinusoid on B appears advanced relative to its correct value at the assigned time. The phase error is +2πfΔt radians for a cosine written with a positive time argument.',
        },
        {
          text: 'This deterministic channel skew differs from jitter, which describes variation in the sampling instant. For a small timing perturbation δt, the corresponding signal error is approximately ẋ(t)δt. Faster slopes make timing uncertainty more important.',
        },
        {
          text: 'The average product of two signals depends on their relative phase. Write a = a₀ + A cos(ωt) and b = b₀ + B cos(ωt + φ). Over an integer number of periods the single-cosine terms and the double-frequency product term average to zero.',
          math: String.raw`\overline{ab}=a_0b_0+\tfrac12 AB\cos\phi`,
        },
        {
          text: 'For shaft power, multiply synchronized torque and angular speed samples before averaging. A product of separate means loses their covariance. For sampled data, the complete-cycle identity also requires enough phase coverage to average out the oscillatory terms. Sampling once per period at the same phase would not do that. Verify timing from a shared event or a characterized common input, including differential filter delays.',
        },
      ],
    },
    {title:'Can an apparent timing match conceal two errors?',steps:[
      {text:'Channels A and B receive the same cosine of unit peak. A is ideal. B has a first-order time constant of 1 ms and unit DC gain. B samples π/4000 s later than A, yet both carry A’s timestamp. Assume sinusoidal steady state.'},
      {text:'B sees a later portion of the signal and a delayed filter response. With positive cosine time convention their phase contributions have opposite signs.',
        math:'\\phi_{B-A}=\\omega(\\pi/4000)-\\tan^{-1}(0.001\\omega)'},
      {text:'At 1000 rad/s the 45° advance cancels the 45° lag. At 2000 rad/s the timing advance doubles and the filter lag grows more slowly.',
        math:'\\phi_{B-A}=90^\\circ-\\tan^{-1}(2)\\approx26.57^\\circ'},
      {text:'At the higher frequency B has amplitude 1/√5. The mean product over a cycle is 0.5 × (1/√5) cos 26.57° = 0.20 to two decimal places. Two ideal simultaneous channels would give 0.50. Check amplitude and phase at several frequencies before using a product measurement.'}
    ]},
  ],
  worked: [
    {
      title: 'Check loading at DC and at a corner',
      prompt:
        'A sensor has 10 kΩ source resistance. The recorder is modeled as 90 kΩ in parallel with 10 nF. Determine the DC ratio and the pole frequency of the input network.',
      steps: [
        {
          text: 'The resistive ratio is 90/(90 + 10) = 0.90. The resistance seen by the input capacitor with the ideal source set to zero is 10 kΩ in parallel with 90 kΩ, or 9 kΩ.',
        },
        { text: 'The time constant is 9000·10⁻⁸ = 90 μs. The pole frequency is 1/(2π·90 μs) ≈ 1768 Hz.' },
      ],
      check:
        'At that frequency the magnitude relative to the open-circuit voltage is 0.90/√2 ≈ 0.6364. A DC correction alone cannot recover frequency-dependent loss.',
    },
    {
      title: 'Compare a bridge signal to common-mode error',
      prompt:
        'At the interference frequency, a differential measurement has 80 dB common-mode rejection. The common-mode amplitude is 1 V and the desired differential amplitude is 2 mV. Assume linear operation. Find the equivalent input error as a fraction of signal amplitude.',
      steps: [
        {
          text: 'The rejection amplitude ratio is 10⁴. Dividing 1 V by 10000 gives 0.0001 V, or 0.1 mV equivalent differential input.',
        },
        { text: 'The ratio to the desired signal is 0.1/2 = 0.05, or 5%.' },
      ],
      check:
        'The equivalent error is small relative to one volt but material relative to the 2 mV signal. Its phase determines how the two combine.',
    },
    {
      title: 'Bound the effect of timing uncertainty',
      prompt:
        'A 200 Hz sinusoid has peak amplitude 0.5 V. Estimate the largest first-order voltage error for a timing perturbation of magnitude at most 2 μs.',
      steps: [
        { text: 'The maximum slope magnitude is 2π·200·0.5 ≈ 628.3 V/s at a zero crossing.' },
        { text: 'Multiply by 2 × 10⁻⁶ s to obtain approximately 0.001257 V, or 1.257 mV.' },
      ],
      check:
        'A sample near the sinusoid’s peak has nearly zero first-order timing sensitivity. The maximum-slope estimate is conservative across phases.',
    },
  ],
  practice: [
    {
      kind: 'number',
      label: 'Loaded voltage',
      unit: 'V',
      value: 4.5,
      abs: 0.0005,
      slips: [
        {
          value: 5,
          feedback:
            'That is the open-circuit voltage. The measurement input draws current through the source resistance.',
        },
      ],
      prompt:
        'A 5 V Thévenin source has series resistance 1 kΩ. The recorder has 9 kΩ resistive input. Find the steady recorded voltage.',
      hint: 'The measurement is across the 9 kΩ input resistance.',
      solution: [{ text: 'The divider ratio is 9/(1 + 9) = 0.9, giving 5·0.9 = 4.5 V.' }],
      check: 'The remaining 0.5 V drops across the source resistance.',
    },
    {
      kind: 'choice',
      prompt:
        'Two sensor wires carry identical sinusoidal interference relative to the recorder reference. The input channels have different frequency responses. Why might subtraction leave interference?',
      hint: 'Compare the two signals after their individual measurement paths.',
      options: [
        {
          text: 'Subtracting two shared disturbances doubles their size.',
          feedback: 'Identical path responses would cancel a common component in ideal subtraction.',
        },
        {
          text: 'A phase mismatch leaves a residual sinusoid.',
          feedback: 'The two filtered waveforms no longer coincide at the subtraction point.',
        },
        {
          text: 'The record is too short for exact cancellation.',
          feedback: 'Taking more samples cannot correct a persistent mismatch between the two signal paths.',
        },
      ],
      correct: 1,
      solution: [
        {
          text: 'Apply each channel response to the shared tone. The difference is proportional to the difference between the two complex transfer functions.',
        },
      ],
      check: 'A simultaneous same-input test can reveal the remaining amplitude and phase mismatch.',
    },
    {
      kind: 'number',
      label: 'Equivalent input error',
      unit: 'mV',
      value: 3,
      abs: 0.0005,
      slips: [
        { value: 0.003, feedback: 'That numerical value is in volts. Convert to millivolts for this field.' },
      ],
      prompt:
        'A 3 V common-mode amplitude is within the specified range of an amplifier with 60 dB common-mode rejection. Find the equivalent input error magnitude in mV.',
      hint: 'Use an amplitude ratio of ten raised to dB divided by twenty.',
      solution: [{ text: 'The ratio is 1000. The equivalent input amplitude is 3/1000 V = 3 mV.' }],
      check: 'An additional 20 dB of rejection would reduce this to 0.3 mV.',
    },
    {
      kind: 'choice',
      prompt:
        'A recorder samples two periodic channels with a stable 100 μs separation. Which term describes the persistent difference between their sampling instants?',
      hint: 'Separate a repeatable time offset from random variation of that offset.',
      options: [
        {
          text: 'Amplitude quantization.',
          feedback:
            'Quantization describes the amplitude or time discretization of a reading, not this stable interchannel offset.',
        },
        {
          text: 'Random aperture jitter.',
          feedback: 'Jitter describes timing variation about an intended sampling instant.',
        },
        {
          text: 'Interchannel sampling skew.',
          feedback: 'A stable separation acts as a phase bias that depends on signal frequency.',
        },
      ],
      correct: 2,
      solution: [
        {
          text: 'The fixed 100 μs delay is interchannel sampling skew. Measure its sign before aligning the records or applying a phase correction. Check any remaining random timing variation separately.',
        },
      ],
      check: 'Doubling the tone frequency doubles the phase bias from a fixed delay.',
    },
    {
      kind: 'number',
      label: 'Phase advance',
      unit: '°',
      value: 18,
      abs: 0.005,
      slips: [
        {
          value: -18,
          feedback:
            'A later observation assigned an earlier timestamp advances a positive-time cosine under the stated convention.',
        },
      ],
      prompt:
        'A 100 Hz cosine is sampled 0.50 ms later than its recorded timestamp. For a positive-time cosine argument, what phase advance does this create in degrees?',
      hint: 'Multiply the fraction of one period by 360°.',
      solution: [{ text: 'The time offset is 0.00050 s. The advance is 360·100·0.00050 = 18°.' }],
      check: 'The offset is 5% of the 10 ms period.',
    },
  ],
  assignment: {
    title: 'Reconcile a shaft-power discrepancy',
    brief:
      'A synthetic shaft record has torque T(t) = 2 + 0.4cos(2π·40t) N·m and speed ω(t) = 100 + 10cos(2π·40t + 60°) rad/s. Use continuous averages over complete cycles, or assume uniform sampling that integrates the 40 and 80 Hz terms exactly. The speed channel is acquired 1/480 s later than the torque channel but labeled with the torque timestamp. Assume linear channels and otherwise exact data.',
    deliverables: [
      'Derive the synchronized mean shaft power and compare with multiplying the two means.',
      'Determine the apparent phase and reported mean power with the timestamp error. Repeat for reversed skew of the same magnitude.',
      'Propose a timing verification using a common signal. Identify what remains to check for broadband or changing-speed records.',
    ],
    review: [
      {
        text: 'The product of means is 200 W. The synchronized oscillatory contribution is 0.5·0.4·10cos 60° = 1 W. Mean shaft power is 201 W.',
      },
      {
        text: 'A delay of 1/480 s at 40 Hz advances the recorded speed phase by 30°. The apparent relative phase is 90°, giving 200 W. Reversing the skew gives 30° and an apparent mean of about 201.732 W.',
      },
      {
        text: 'Compare simultaneous reference tones supplied to both channels with their normal filters and clock settings. Estimate relative phase across the relevant band and preserve actual sample timestamps. A pure time skew gives phase proportional to frequency. Plot the unwrapped measured phase difference against frequency. A changing slope points to additional response differences between channels. A single 40 Hz correction cannot establish their behavior across the band.',
      },
    ],
  },
  readings: [
    {
      title: 'NI · Field wiring and noise in analog measurements',
      url: 'https://www.ni.com/en/shop/data-acquisition/measurement-fundamentals/field-wiring-and-noise-considerations-for-analog-signals.html',
      lookFor:
        'Identify the roles of source impedance, differential measurement and common-mode interference in a recorder.',
    },
    {
      title: 'Analog Devices MT-007 · Aperture jitter and delay',
      url: 'https://www.analog.com/media/en/training-seminars/tutorials/MT-007.pdf',
      lookFor:
        'Distinguish an aperture delay from variation in the sampling instant and relate timing uncertainty to signal slope.',
    },
  ],
} satisfies Week
