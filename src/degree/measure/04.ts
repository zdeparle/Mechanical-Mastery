import figures from '../figures/measure/04'
import type { Week } from '../types'

export default {
  figures,
  id: '04',
  title: 'Dynamic response of measuring instruments',

  question:
    'A probe agrees with a reference after a long wait, yet its reported temperature swings are smaller and later than the reference swings. Can its steady calibration be used for this transient?',
  goals: [
    'Identify a first-order time constant from a step record and check model consistency.',
    'Calculate amplitude distortion and phase lag over a measurement band.',
    'Recognize second-order resonance, loading and limits of inverse correction.',
  ],
  needs: [
    'Solve a first-order differential equation with constant input.',
    'Compute the magnitude and phase of a complex frequency response.',
  ],
  sections: [
    {
      title: 'Identify the response from a controlled change',
      steps: [
        {
          text: 'A static calibration maps settled indication to input. A dynamic model relates changing input x(t) to changing indication y(t). A first-order instrument with positive time constant τ and static sensitivity K obeys τẏ + y = Kx for deviations from a fixed baseline.',
        },
        {
          text: 'For a step applied at t = 0 with a stable final indication y∞, the fraction of the initial departure remaining is exponential. At one time constant about 36.8% remains and 63.2% of the change has occurred.',
          math: String.raw`q(t)=\frac{y_\infty-y(t)}{y_\infty-y(0)}=e^{-t/\tau}`,
        },
        {
          text: 'For t₂ > t₁ and a nonzero initial departure, the ideal fractions satisfy q₁ > q₂ > 0. Dividing the two exponentials removes the common initial value. Taking natural logs gives log(q₁/q₂) = (t₂ − t₁)/τ. Equal or increasing fractions do not give a finite positive decay time by this method. On a consistent first-order record, the natural logarithm of q decreases at a constant rate. Confirm that the applied input changes much faster than the probe or explicitly model the actual input.',
          math: String.raw`\tau=\frac{t_2-t_1}{\log(q_1/q_2)}`,
        },
        {
          text: 'Estimate the time constant from equal time increments in this decay record. The zero baseline is known. Ratios are evaluated before rounding.',
          program: {
            source: `from math import log
x = [80, 40, 20, 10]
dt = .3
tau = [dt/log(a/b) for a,b in zip(x,x[1:])]
print([round(v, 4) for v in tau])`,
            output: '[0.4328, 0.4328, 0.4328]',
            explain:
              'Each 0.3 s interval halves the remaining departure. The half-time is τ log 2, shorter than τ.',
          },
        },
        {
          text: 'Near the final value, small zero errors or rounding dominate the remaining fraction. Investigate departures from a single time constant, dead time, an uncertain baseline and nonideal forcing before fitting the whole record.',
        },
      ],
    },
    {title:'When does a ramp become a settled test point?',steps:[
      {text:'A pressure channel starts in equilibrium. Its input rises at 6 kPa/s for 1.00 s, then stays fixed. The indication y obeys 0.50 dy/dt + y = p with seconds and kilopascals. How long after the ramp must a reading wait for absolute error at most 0.20 kPa?'},
      {text:'Track indication error e = y − p. On the ramp, substituting y = e + p turns the changing input into a constant forcing term.',
        math:'0.50\\dot e+e=-0.50\\dot p=-3.00\\ \\mathrm{kPa},\\qquad e(0)=0'},
      {text:'The error approaches −3 kPa during the ramp. When the input stops rising, its target error changes to zero. Its actual error remains continuous.',
        math:'e(1)=-3(1-\\exp(-2))\\approx-2.594\\ \\mathrm{kPa},\\qquad e(1+w)=e(1)\\exp(-w/0.50)'},
      {text:'Solve 2.594 exp(−w/0.50) ≤ 0.20. The minimum additional wait is about 1.2813 s. Timing a fresh 6 kPa step at the end of the ramp would overstate the error there.'}
    ]},
    {
      title: 'Choose a band from an error requirement',
      steps: [
        {
          text: 'For a sinusoidal input, divide out the static gain to isolate dynamic distortion. The first-order ratio and phase are functions of angular frequency ω = 2πf.',
          math: String.raw`M(\omega)=\frac1{\sqrt{1+(\omega\tau)^2}},\qquad \phi=-\arctan(\omega\tau)`,
        },
        {
          text: 'At ωτ = 1 the amplitude is only about 70.7% of the static prediction. A requirement such as less than 5% amplitude loss calls for a lower frequency. Solve M ≥ M_min and |φ| ≤ φ_max separately and use the more restrictive limit.',
        },
        {
          text: 'At one sinusoidal frequency a phase lag can be expressed as a time shift |φ|/ω, with phase in radians. This equivalent shift generally changes with frequency. A pure delay has phase proportional to frequency and unit magnitude.',
        },
        {
          text: 'Increasing the sample rate gives a finer record of the sensor output. It cannot restore amplitude already lost in a slow physical sensing element.',
        },
      ],
    },
    {
      title: 'Recognize where a faster model is needed',
      steps: [
        {
          text: 'A sensor with moving mass, damping and restoring stiffness can exhibit a second-order response. For a unit-static-gain low-pass model, use r = ω/ωₙ and damping ratio ζ. Its amplitude ratio is',
          math: String.raw`M(r)=\frac1{\sqrt{(1-r^2)^2+(2\zeta r)^2}}`,
        },
        {
          text: 'At the natural frequency this ratio is 1/(2ζ) for positive damping. For this low-pass response, a gain peak above the static value needs 0 < ζ < 1/√2. Differentiating the squared denominator gives 4r(r² + 2ζ² − 1). Thus the positive peak, when present, is at r = √(1 − 2ζ²). Underdamped motion alone does not guarantee that peak. Its usable range depends on the tolerated distortion and the mounting, not solely on the stated natural frequency.',
        },
        {
          text: 'A calibrated response may be inverted for a known single tone when signal and noise allow. Dividing by a small magnitude also amplifies measurement noise and model errors. In the time domain the inverse of a first-order lag differentiates the measured output, which can be noisy.',
        },
        {
          text: 'Check the identified model on a separate input or operating condition. A thermal probe may have a different time constant when the surrounding fluid speed changes. A mounting adapter can shift a mechanical resonance.',
        },
      ],
    },
  ],
  worked: [
    {
      title: 'Identify a time constant from a partial step',
      prompt:
        'A channel settles from 2 to 10 V after a fast input step. It reads 6 V at 0.20 s and 8 V at 0.40 s. Assuming a first-order response with no delay, estimate τ and check the initial interval.',
      steps: [
        { text: 'The remaining fractions are (10 − 6)/8 = 0.5 and (10 − 8)/8 = 0.25. Their ratio is two.' },
        {
          text: 'The time constant is 0.20/log 2 ≈ 0.28854 s. The initial remaining fraction also halves from 1 to 0.5 in the first 0.20 s.',
        },
      ],
      check:
        'At 0.60 s the same model would predict 9 V. A separate observation there would test the estimated decay.',
    },
    {
      title: 'Convert phase into a tone-specific delay',
      prompt:
        'A first-order sensor has τ = 0.010 s. At angular frequency 100 rad/s, find normalized amplitude, phase and equivalent time lag for this one tone.',
      steps: [
        { text: 'The product ωτ is one. The amplitude ratio is 1/√2 ≈ 0.707 and the phase is −π/4 radians.' },
        { text: 'The equivalent lag is (π/4)/100 ≈ 0.007854 s, or 7.854 ms.' },
      ],
      check:
        'The equivalent lag is smaller than the time constant. A different frequency would generally give a different lag in seconds.',
    },
    {
      title: 'Quantify resonance and inverse uncertainty',
      prompt:
        'An idealized second-order sensor has damping ratio 0.20. Find its response ratio at ωₙ. Separately, a high-frequency tone has a measured channel ratio of 0.10. What happens to 2 mV of additive output noise if the tone estimate is divided by that ratio?',
      steps: [
        {
          text: 'At ωₙ the stiffness and inertia terms cancel in the normalized denominator. The ratio is 1/(2·0.20) = 2.5.',
        },
        {
          text: 'At the separate attenuated tone, inverse scaling multiplies output noise by ten. The equivalent corrected noise amplitude is 20 mV in the same signal scale.',
        },
      ],
      check:
        'Dynamic distortion can amplify one band and attenuate another. A single scalar correction cannot fix both across a broadband signal.',
    },
  ],
  practice: [
    {
      kind: 'number',
      label: 'Time constant',
      unit: 's',
      value: 0.5 / Math.log(2),
      abs: 0.00055,
      slips: [
        {
          value: 0.5,
          feedback: 'The data give a half-time. Divide by the natural logarithm of two to obtain τ.',
        },
      ],
      prompt:
        'A first-order sensor’s remaining departure from its final indication decreases from 12 to 6 V over 0.50 s. Find its time constant to three decimal places.',
      hint: 'Use the ratio of remaining departures, not the total step height.',
      solution: [{ text: 'The remaining departure falls to 6/12 = 0.5 of its initial value. Set exp(−0.50/τ) = 0.5. Solving gives τ = 0.50/ln 2 ≈ 0.721 s.' }],
      check: 'A first-order response reaches half its change before one full time constant.',
    },
    {
      kind: 'choice',
      prompt:
        'A probe has been calibrated with constant temperatures. Its amplitude is low under a rapidly varying thermal input. Which check directly tests the proposed dynamic explanation?',
      hint: 'A static calibration establishes the settled response only.',
      options: [
        {
          text: 'Compare to a faster calibrated probe across the band.',
          feedback:
            'Amplitude and phase comparisons over frequency test whether the probe follows the required changes.',
        },
        {
          text: 'Add more digits to the static calibration slope.',
          feedback: 'Static gain precision does not characterize a response time.',
        },
        {
          text: 'Replace time stamps by sample index without a clock specification.',
          feedback: 'Frequency and phase comparisons require a valid time base.',
        },
      ],
      correct: 0,
      solution: [
        {
          text: 'Establish the reference dynamics and synchronize the records. Compare amplitude and phase at several relevant frequencies under comparable mounting conditions.',
        },
      ],
      check: 'A probe can have unit static gain while losing half the amplitude of a faster signal.',
    },
    {
      kind: 'number',
      label: 'Dynamic amplitude ratio',
      unit: '',
      value: 0.8,
      abs: 0.0005,
      slips: [
        {
          value: 1.25,
          feedback:
            'That is the reciprocal magnitude. The output of a normalized first-order lag is attenuated.',
        },
      ],
      prompt:
        'For a normalized first-order low-pass instrument, the product ωτ is 0.75. Find its steady sinusoidal amplitude ratio.',
      hint: 'Compute the magnitude of the denominator 1 + 0.75i.',
      solution: [{ text: 'The denominator magnitude is √(1 + 0.75²) = 1.25. Its reciprocal is 0.80.' }],
      check: 'The value is below unity and above the corner-frequency ratio of about 0.707.',
    },
    {
      kind: 'choice',
      prompt:
        'A thermal calibration step takes about as long to develop as the measured probe response. What is the principal identification problem?',
      hint: 'Separate the reference stimulus time history from the instrument dynamics.',
      options: [
        {
          text: 'The probe trace can establish only the final value.',
          feedback:
            'A transient is identifiable if the applied stimulus is recorded accurately and included in the model.',
        },
        {
          text: 'The observed rise combines source dynamics with probe response.',
          feedback: 'An ideal-step fit can attribute the source’s delay to the sensor.',
        },
        {
          text: 'The probe time constant equals the sampling interval.',
          feedback: 'A physical time constant is separate from the data recorder’s clock.',
        },
      ],
      correct: 1,
      solution: [
        {
          text: 'Use a characterized input history or a sufficiently rapid known step. Compare the predicted sensor response to a second independent transient.',
        },
      ],
      check: 'A truly instantaneous probe could still show a slow rise if the source itself changed slowly.',
    },
    {
      kind: 'number',
      label: 'Amplitude ratio at natural frequency',
      unit: '',
      value: 2,
      abs: 0.0005,
      slips: [
        { value: 0.5, feedback: 'That is the normalized denominator magnitude 2ζ. Take its reciprocal.' },
      ],
      prompt:
        'An ideal unit-DC second-order low-pass sensor has ζ = 0.25. Calculate the amplitude ratio at exactly its undamped natural frequency.',
      hint: 'Set the normalized frequency r equal to one.',
      solution: [{ text: 'At r = 1 the term 1 − r² vanishes, leaving ratio 1/(2·0.25) = 2.' }],
      check: 'The value at the undamped natural frequency need not be the exact maximum over frequency.',
    },
  ],
  assignment: {
    title: 'Set a defensible thermal measurement band',
    brief:
      'A simulated step from 20 to 80 °C gives probe readings 20, 50, 65, 72.5 and 76.25 °C at times 0, 0.4, 0.8, 1.2 and 1.6 s. Treat the input as an ideal step with no delay. The proposed use requires at least 95% amplitude retention and at most 20° lag for every sinusoid in the selected band.',
    deliverables: [
      'Estimate τ and check successive remaining-fraction ratios. Find the predicted time to enter and stay in a 2% step band.',
      'Calculate the maximum frequency from each sinusoidal criterion. Evaluate proposed upper frequencies of 0.20 Hz and 0.08 Hz.',
      'Design a separate model check and explain why the step record alone cannot establish performance in every installation.',
    ],
    review: [
      {
        text: 'The departures 60, 30, 15, 7.5 and 3.75 °C halve every 0.4 s. Thus τ = 0.4/log 2 ≈ 0.57708 s and the 2% settling time is τ log 50 ≈ 2.2575 s.',
      },
      {
        text: 'The amplitude condition limits f to √(1/0.95² − 1)/(2πτ) ≈ 0.09065 Hz. The phase condition gives tan(20°)/(2πτ) ≈ 0.10038 Hz. Amplitude decreases and the magnitude of phase lag increases with frequency, so testing the upper endpoint covers the rest of the low-frequency band in this model. Amplitude sets the tighter limit. Retain the exact expression when setting that edge.',
      },
      {
        text: 'At 0.20 Hz the ratio is 0.80954 and lag about 35.95°, failing both. At 0.08 Hz they are 0.96041 and 16.18°, passing both. Compare a fresh sinusoidal trial against a faster characterized reference under the intended flow, contact and mounting conditions.',
      },
    ],
  },
  readings: [
    {
      title: 'Iqbal · Transfer Function Models',
      url: 'https://eng.libretexts.org/Bookshelves/Industrial_and_Systems_Engineering/Introduction_to_Control_Systems_%28Iqbal%29/02%3A_Transfer_Function_Models',
      lookFor: 'Relate a step time constant and a sinusoidal response to the instrument’s poles.',
    },
    {
      title: 'Åström and Murray · Transfer Functions',
      url: 'https://fbswiki.org/wiki/index.php/Transfer_Functions',
      lookFor: 'Compare information available from time-domain tests with the complex frequency response.',
    },
    {
      title: 'NI · Measuring vibration with accelerometers',
      url: 'https://www.ni.com/en/shop/data-acquisition/sensor-fundamentals/measuring-vibration-with-accelerometers.html',
      lookFor: 'Identify how a transducer’s mounting and resonance influence the measurement band.',
    },
  ],
} satisfies Week
