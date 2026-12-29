import figures from '../figures/measure/06'
import type { Week } from '../types'

export default {
  figures,
  id: '06',
  title: 'Sampling, filtering and digitization',

  question:
    'The vibration record has a 50 Hz peak. Could a 950 Hz electrical spur have produced the same samples, and can the proposed input filter keep it below the allowed level?',
  goals: [
    'Locate a folded tone and demonstrate why a sampled record alone can be ambiguous.',
    'Select an analog filter against separate passband and interference requirements.',
    'Calculate code width, clipping and the conditions for using an RMS quantization model.',
  ],
  needs: [
    'Evaluate a sinusoid at specified times and solve inequalities involving powers.',
    'Distinguish peak amplitude from RMS and convert between volts and millivolts.',
  ],
  sections: [
    {
      title: 'Find what survives sampling',
      steps: [
        {
          text: 'Sample a cosine at times n/fₛ for integer n. Adding an integer multiple of fₛ to its frequency adds whole cycles to every sample. Reflecting the frequency about zero gives the same cosine sequence if the sign of the phase is reversed.',
        },
        {
          text: 'For an isolated real tone, fold to the interval from zero to fₛ/2 by subtracting the nearest integer multiple of the sampling rate and taking the magnitude.',
          math: String.raw`f_a=\left|f-\operatorname{round}(f/f_s)f_s\right|`,
        },
        {
          text: 'An ideal baseband record with highest frequency B calls for fₛ greater than 2B. At equality, a sine starting at zero can give only zero samples. A real analog filter needs room for a transition band. Identify the largest out-of-band signals as well as the frequencies of interest.',
        },
        {
          text: 'Predict which raw tones will look identical at 800 samples per second for zero-phase cosines of equal amplitude.',
          program: {
            source: `fs = 800
tones = [120, 680, 920, 1480]
fold = [abs(f - round(f/fs)*fs) for f in tones]
print(fold)`,
            output: '[120, 120, 120, 120]',
            explain:
              'The four analog inputs have the same discrete cosine sequence. A second record at a different rate can help distinguish them if the physical tones stay stationary.',
          },
        },
      ],
    },
    {
      title: 'Set attenuation before the folding step',
      steps: [
        {
          text: 'For an ideal unity-DC-gain Butterworth low-pass of order m, the cutoff f_c is the point where amplitude has fallen to 1/√2. Compute the amplitude ratio at each actual analog frequency.',
          math: String.raw`M(f)=\frac{1}{\sqrt{1+(f/f_c)^{2m}}}`,
        },
        {
          text: 'At a desired frequency fₚ require M(fₚ) above the allowed minimum. For an unwanted peak A at fᵤ require AM(fᵤ) below the residual allowance. Raising cutoff helps the first test and hurts the second. A cutoff tolerance creates two different checks. At positive f the smallest cutoff produces the smallest gain, governing passband retention. The largest cutoff produces the largest residual spur, governing rejection.',
        },
        {
          text: 'Once interference has folded onto a desired tone, a digital filter cannot separate the two from that sequence alone. Digital filtering is useful before a later reduction in sample rate. Reapply the alias calculation at that new rate.',
        },
        {
          text: 'A magnitude test leaves phase, group delay, broadband noise, initial settling and overload to be checked separately. A strong spur can saturate an amplifier upstream of an otherwise adequate filter.',
        },
      ],
    },
    {title:'What should be removed before keeping every fourth sample?',steps:[
      {text:'A recorder keeps 2400 samples/s from a 70 Hz tone plus a 530 Hz interference tone of 120 mV peak. Both pass through an ideal second-order Butterworth low-pass at 160 Hz before sampling. The saved file keeps every fourth sample. Require at least 0.97 signal gain and at most 0.40 mV peak interference.'},
      {text:'Both tones are distinct at the original rate. The file rate is 600 samples/s, where 530 Hz folds onto 70 Hz. Evaluate the analog gain at the original frequencies.',
        math:'M(70)\\approx0.9822,\\qquad 120M(530)\\approx10.89\\ \\mathrm{mV}'},
      {text:'Add a digital filter while the tones are still separate. Suppose it retains at least 0.99 at 70 Hz and at most 0.030 at 530 Hz in steady state.',
        math:'G_{70}\\ge M(70)(0.99)\\approx0.9723,\\qquad A_{530}\\le120M(530)(0.030)\\approx0.327\\ \\mathrm{mV}'},
      {text:'The cascaded magnitudes meet both requirements. Filtering only the smaller file would change the wanted line alongside the interference.'}
    ]},
    {
      title: 'Specify what a converter code means',
      steps: [
        {
          text: 'Use an ideal N-bit converter with 2ᴺ equal-width bins from L inclusive to H exclusive. Assign each bin its midpoint. The code index starts at zero and a value exactly on an interior boundary enters the upper bin.',
          math: String.raw`q=\frac{H-L}{2^N},\quad k=\left\lfloor\frac{x-L}{q}\right\rfloor,\quad \hat x=L+(k+\tfrac12)q`,
        },
        {
          text: 'For an in-range input the magnitude of rounding error is at most q/2. If the error is well modeled as uniform across one step, integrating e²/q from −q/2 to q/2 gives mean square q²/12. A fixed DC input can have a persistent error of one sign.',
        },
        {
          text: 'Flag overload whenever x lies outside the specified interval. A saturated code has lost amplitude information. The first and last codes also represent legitimate in-range bins, so a boundary code alone may not tell whether clipping occurred. Preserve any overload flags along with the data. A narrower input range improves ideal code resolution only if the entire signal, including offset and transients, still fits.',
        },
      ],
    },
  ],
  worked: [
    {
      title: 'Change the clock to test a suspected spur',
      prompt:
        'At 600 samples per second a record has a 40 Hz line. Candidate physical tones are 40 and 560 Hz. Predict both readings at 640 samples per second with the analog source unchanged.',
      steps: [
        {
          text: 'At 600 samples per second the second candidate folds to |560 − 600| = 40 Hz. The original line alone fits either hypothesis.',
        },
        {
          text: 'At 640 samples per second the 40 Hz tone remains at 40 Hz. The 560 Hz tone moves to |560 − 640| = 80 Hz.',
        },
      ],
      check:
        'Resolve the two candidate frequencies with an adequately long record. A changing machine speed could also move a peak between runs.',
    },
    {
      title: 'Specify rejection at the original tone',
      prompt:
        'An unwanted 800 Hz tone has 200 mV peak before a second-order Butterworth filter with cutoff 100 Hz. The recorder samples at 900 Hz. Is the aliased contribution below 4 mV peak?',
      steps: [
        {
          text: 'The ratio f/f_c is 8. The gain is 1/√(1 + 8⁴) ≈ 0.01562, giving a residual peak of about 3.125 mV.',
        },
        { text: 'It folds to |800 − 900| = 100 Hz. It passes the stated single-tone limit.' },
      ],
      check:
        'Evaluating the filter at 100 Hz would describe an actual 100 Hz input, which encounters very different attenuation.',
    },
    {
      title: 'Reconstruct the center of a bin',
      prompt:
        'An ideal 3-bit midpoint converter spans −2 V inclusive to 2 V exclusive. Find the code, reconstructed level and signed reconstruction error for an input of −0.60 V.',
      steps: [
        {
          text: 'Eight bins give q = 4/8 = 0.5 V. The normalized offset from the lower edge is 1.4/0.5 = 2.8. Its floor gives index 2.',
        },
        {
          text: 'The bin runs from −1 to −0.5 V. The midpoint is −0.75 V and the error, reconstructed minus true, is −0.15 V.',
        },
      ],
      check:
        'The error magnitude is below the 0.25 V half-step bound. Values outside the specified range lack that guarantee.',
    },
  ],
  practice: [
    {
      kind: 'number',
      label: 'Folded frequency',
      unit: 'Hz',
      value: 150,
      abs: 0.005,
      slips: [
        {
          value: 850,
          feedback:
            'The remainder after subtracting one sampling rate still exceeds the 500 Hz folding boundary.',
        },
      ],
      prompt:
        'A real 1850 Hz tone reaches a recorder sampling uniformly at 1000 samples per second. What frequency appears between DC and the Nyquist limit?',
      hint: 'Compare the distances to both 1000 Hz and 2000 Hz.',
      solution: [
        { text: 'The closest multiple of the rate is 2000 Hz. The difference has magnitude 150 Hz.' },
      ],
      check: 'If the 1850 Hz cosine has phase φ, a 150 Hz cosine of the same amplitude with phase −φ gives the same samples. Subtracting 2000 Hz gives −150 Hz and reversing the sign of the whole cosine argument leaves its value unchanged.',
    },
    {
      kind: 'choice',
      prompt:
        'A 100 Hz sine starts at a zero crossing. An ideal recorder samples it at exactly 200 samples per second, starting at that crossing. What record results?',
      hint: 'How far does the phase advance between successive samples?',
      options: [
        {
          text: 'All samples are zero.',
          feedback: 'The phase advances by π each time, reaching another zero crossing.',
        },
        {
          text: 'Peaks alternate in sign.',
          feedback: 'Starting at a peak would produce that sequence.',
        },
        {
          text: 'All samples equal the RMS value.',
          feedback: 'A point sample need not equal an average over a period.',
        },
      ],
      correct: 0,
      solution: [
        {
          text: 'The sequence is sin(πn) for integer n, so its observed amplitude is zero even with a nonzero input.',
        },
      ],
      check: 'A different starting phase changes this apparent amplitude at the same rate.',
    },
    {
      kind: 'number',
      label: 'Code width',
      unit: 'mV',
      value: 2,
      abs: 0.0005,
      slips: [
        {
          value: 1,
          feedback: 'The input span includes both polarities. Use the full upper-minus-lower interval.',
        },
      ],
      prompt: 'A 12-bit converter spans −4.096 V to +4.096 V in equal bins. Find the ideal step width in mV.',
      hint: 'Count the bins, then divide the total span in mV by that count.',
      solution: [{ text: 'The span is 8192 mV. There are 2¹² = 4096 bins, giving 2 mV per bin.' }],
      check: 'The midpoint reconstruction error can reach 1 mV in magnitude even inside the range.',
    },
    {
      kind: 'choice',
      prompt:
        'An unwanted analog tone has folded onto the only desired spectral line. Only this recorded sequence remains. What follows without additional assumptions?',
      hint: 'Consider two ways the same cosine samples could have arisen.',
      options: [
        {
          text: 'A narrower digital passband will select the physical tone.',
          feedback: 'Both contributions occupy the same discrete frequency.',
        },
        {
          text: 'Doubling the number of saved digits recovers the original frequencies.',
          feedback: 'The ambiguity exists even for exact samples.',
        },
        {
          text: 'The original amplitudes cannot be separated uniquely.',
          feedback: 'Several analog inputs yield exactly the same sampled sum.',
        },
      ],
      correct: 2,
      solution: [
        {
          text: 'A new acquisition with a suitable analog filter or changed rate could provide independent information. A finer analysis of the existing sequence cannot distinguish the possibilities.',
        },
      ],
      check: 'Two independent sources can even cancel at the observed frequency.',
    },
    {
      kind: 'number',
      label: 'Residual peak',
      unit: 'mV',
      value: 100 / Math.sqrt(65),
      abs: 0.0005,
      slips: [
        {
          value: 100 / 65,
          feedback:
            'The reciprocal of 65 is a power ratio. The required voltage magnitude uses its square root.',
        },
      ],
      prompt:
        'A 100 mV peak tone is at twice the cutoff of an ideal third-order Butterworth low-pass with unity DC gain. Find the residual peak in mV to three decimals.',
      hint: 'Raise the frequency ratio to twice the filter order.',
      solution: [{ text: 'The squared gain is 1/(1 + 2⁶) = 1/65. The peak is 100/√65 ≈ 12.403 mV.' }],
      check:
        'At twice cutoff, a third-order filter is already near its high-frequency approximation of one eighth in amplitude.',
    },
  ],
  assignment: {
    title: 'Choose the lowest order that survives cutoff tolerance',
    brief:
      'A paper test specifies 1000 samples per second, a desired band from DC through 120 Hz with amplitude ratio at least 0.99 and a single 950 Hz spur of 500 mV peak. The spur may contribute at most 1 mV peak in the sampled record. Compare ideal unity-gain Butterworth filters of orders 2, 4 and 6. Each nominal cutoff is 200 Hz with a possible ±5% shift. Other components are ideal.',
    deliverables: [
      'Find the folded frequency and explain why preserving that frequency in the desired band matters.',
      'Tabulate the passband minimum and residual spur for each nominal design. Repeat at the worst cutoff for each requirement.',
      'Recommend the lowest listed order meeting both limits over tolerance. Specify a separate check for a failure mode outside this calculation.',
    ],
    review: [
      {
        text: 'The 950 Hz spur folds to 50 Hz within the desired band. The required analog rejection is M(950 Hz) ≤ 1/500 = 0.002. Removing the folded line digitally would also remove a real 50 Hz component from the passband. At nominal cutoff the gains at 120 Hz are approximately 0.94089, 0.99171 and 0.99891 in order. The residuals are about 22.139, 0.982 and 0.044 mV.',
      },
      {
        text: 'The worst passband gains occur at 190 Hz cutoff and are about 0.92883, 0.98758 and 0.99799. Residuals are largest at 210 Hz cutoff and are approximately 24.403, 1.194 and 0.058 mV.',
      },
      {
        text: 'Order 4 passes at nominal values but misses both worst-case tests. Choose order 6 among the candidates. A separate test should establish channel delay, the effect of broadband interference and adequate headroom across all analog stages.',
      },
    ],
  },
  readings: [
    {
      title: 'NI · Anti-aliasing filters',
      url: 'https://www.ni.com/en/shop/data-acquisition/measurement-fundamentals/analog-fundamentals/anti-aliasing-filters-and-their-usage-explained..html',
      lookFor:
        'Follow a signal through the input filter to the sample clock and identify which frequencies can overlap.',
    },
    {
      title: 'Baraniuk et al. · Continuous-time filter design',
      url: 'https://eng.libretexts.org/Bookshelves/Electrical_Engineering/Signal_Processing_and_Modeling/Signals_and_Systems_%28Baraniuk_et_al.%29/11%3A_Laplace_Transform_and_Continuous_Time_System_Design/11.09%3A_Continuous_Time_Filter_Design',
      lookFor: 'Locate the magnitude conditions for a low-pass approximation and examine the role of order.',
    },
    {
      title: 'Analog Devices MT-001 · Quantization and ideal converter signal-to-noise ratio',
      url: 'https://www.analog.com/media/en/training-seminars/tutorials/MT-001.pdf',
      lookFor:
        'Trace the quantization error argument and identify the assumptions behind its RMS approximation.',
    },
  ],
} satisfies Week
