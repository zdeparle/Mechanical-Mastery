import drawings from '../../figures/cases/measure/07'
import type {StudyCase} from '../types'
import {text as t, numerical as num, decide} from '../../instruction'

export default {
  drawings,
  title: 'Is the shaker motion within tolerance?',
  weeks: ['03', '04', '06', '07'],
  setup: 'A probe aimed at a vibrating table shows one strong spectral line. Sketch two different physical signals that could leave the same line in a sampled record. What change to the measurement would distinguish them?',
  main: {
    brief: 'A fictional shaker trial limits the peak displacement at 70 Hz to 0.420 mm. A linear first-order probe has static sensitivity 0.400 V/mm and time constant 2.00 ms. A separate 430 Hz electrical tone enters after the probe. At the converter its peak is bounded by 0.014 V with unknown phase. No other tones occur. Sample at exactly 500 Hz for 1000 points and apply a periodic Hann window whose sum is 500. The raw, unnormalized DFT magnitude at the positive 70 Hz bin is 28.80 V. Both tones are coherent with the record. The window-corrected peak voltage estimate has an additional bounded error of ±0.005 V. Accept only when the full possible displacement interval is within the limit. A wholly excessive interval establishes failure. Otherwise report the comparison as unresolved.',
    tasks: [
      num('Find the combined peak voltage represented by the 70 Hz bin before correcting any probe dynamics.',
        'Sampled peak', 'V', 0.1152, 0.00005,
        'The real signal has positive and negative frequency components. For a coherent tone, account for the window’s sum in the DFT.', [
          t('The positive bin carries half the real sinusoid’s peak times the window sum.', String.raw`|X_k|=\tfrac12 A\sum_n w_n`),
          t('Recover the peak of the sampled line.', String.raw`A=2(28.80)/500=0.1152\ \mathrm V`),
        ], 'The result describes the joint sampled waveform at this frequency. Recovering the table motion needs a source model.', [
          [0.0576, 'A single complex coefficient carries only half the amplitude of a real sinusoid.'],
          [.1152/Math.sqrt(2), 'The specified voltage uses peak amplitude. RMS would introduce a further divisor.'],
        ]),
      num('What is the greatest physical 70 Hz peak displacement compatible with this record and the stated bounds?',
        'Upper displacement', 'mm', .1342*Math.hypot(1,2*Math.PI*70*.002)/.4, 0.0003,
        'Determine the apparent digital frequency of the electrical tone. It can reinforce or partly cancel the mechanical signal.', [
          t('The 430 Hz tone folds to 500 − 430 = 70 Hz. A cancelling tone can conceal probe amplitude. Include the voltage error in the same adverse direction.', String.raw`A_{\rm probe,max}=0.1152+0.005+0.014=0.1342\ \mathrm V`),
          t('At 70 Hz the probe magnitude response relative to static sensitivity is 0.75085.', String.raw`x_{\max}=\frac{0.1342\sqrt{1+(2\pi\,70\,0.002)^2}}{0.400}=0.44683\ \mathrm{mm}`),
        ], 'The electrical disturbance enters downstream. Its stated voltage needs no separate 430 Hz probe correction.', [
          [0.40021557, 'This guards converter error but leaves out a possible cancelling tone at the sampled frequency.'],
          [0.3355, 'Static sensitivity overstates the voltage response at 70 Hz. Include the time constant.'],
        ]),
      decide('Which disposition belongs in the trial record?',
        [
          ['Accept the table because the nominal probe-corrected peak is under the limit.', 'A nominal estimate assumes a particular treatment of the interfering tone. The acceptance rule covers every allowed phase.'],
          ['Fail the table because there is a compatible motion above the limit.', 'A possible excess prevents acceptance. A demonstrated failure requires even the smallest possible motion to exceed the limit.'],
          ['Leave the result open until the mechanical line can be resolved separately.', 'The admissible amplitudes straddle the limit.'],
        ], 2,
        'Compute the other displacement endpoint by allowing the interfering tone to reinforce the measured signal.', [
          t('The smallest compatible probe peak has favorable voltage error and reinforcing interference.', String.raw`A_{\min}=0.1152-0.005-0.014=0.0962\ \mathrm V`),
          t('The possible displacement range is about 0.3203 to 0.4468 mm. It crosses the 0.420 mm requirement.'),
        ], 'The two interval endpoints correspond to different physical phases, each consistent with the observations.'),
    ],
    defend: 'Explain how a larger table motion can give a smaller reported line. Explain whether doubling the record duration at 500 Hz would resolve the ambiguity.',
    review: [
      t('At the sample instants the electrical tone has the same frequency magnitude as the mechanical tone.', String.raw`e^{2\pi\mathrm i430n/500}=e^{-2\pi\mathrm i70n/500}`),
      t('Unknown phase allows the two sampled components to subtract or add. Use the triangle inequality on peak voltages before applying the mechanical sensitivity.'),
      t('Longer acquisition at the same clock narrows the frequency spacing between bins but preserves this exact coincidence. A change in clock or an independently characterized analog filter would test the two-source model.'),
    ],
  },
  transfer: {
    brief: 'In a repeat using the same source model, acquire 1280 points at exactly 640 Hz. The periodic Hann window now sums to 640. The positive 70 Hz DFT magnitude is 33.60 V. The separate electrical tone still occurs at 430 Hz before sampling. The same ±0.005 V error bound applies per window-corrected peak. Keep the original acceptance rule.',
    tasks: [
      num('What guarded upper displacement applies to the 70 Hz motion in this repeat?',
        'Repeat upper displacement', 'mm', .110*Math.hypot(1,2*Math.PI*70*.002)/.4, 0.0003,
        'Locate both lines on the new sampled frequency axis before deciding which terms belong in the bound.', [
          t('Now the electrical line appears at 210 Hz. The two coherent windowed tones are far enough apart that their main bins do not mix.', String.raw`A_{70}=2(33.60)/640=0.1050\ \mathrm V`),
          t('Convert the adverse voltage endpoint through the same probe response.', String.raw`x_{\max}=\frac{0.1050+0.005}{0.400(0.75085)}=0.36625\ \mathrm{mm}`),
        ], 'The 70 Hz line falls at bin 140 in both two-second records.', [
          [0.34960595, 'This is the nominal magnitude before guarding its converter error.'],
        ]),
      decide('What statement is justified by the changed acquisition?',
        [
          ['The repeated trial passes the 70 Hz displacement limit under the two-tone model.', 'The identified mechanical line meets the limit even at its adverse voltage endpoint.'],
          ['The converter now receives no input above 320 Hz.', 'An above-band tone still folds into the measured spectrum.'],
          ['The first trial can now be certified without an assumption about repeatability.', 'A new trial describes the new interval. Source stability across runs would require evidence.'],
        ], 0,
        'Separate the claim about the new 70 Hz line from any claim about other frequencies or trials.', [
          t('The guard leaves about 0.054 mm of displacement margin. The independent electrical component is present at a different digital frequency.'),
          t('The result concerns this repeat under the supplied model. A claim about past motion would require information about its consistency between records.'),
        ], 'A changed clock can separate these two tones without extinguishing the interference.'),
    ],
    defend: 'Describe the spectral feature you would inspect to confirm the predicted clock dependence. Name one record you would keep to check whether the trials shared the same operating conditions.',
    review: [
      t('The electrical line should fold to 210 Hz when the clock becomes 640 Hz. The mechanical tone should remain at its physical frequency. Retain the raw voltage trace and synchronized shaker drive settings.'),
      t('The second guarded upper endpoint is about 0.366 mm. Agreement of timing and drive records helps assess repeatability but cannot reconstruct an unobserved phase in the first trace.'),
    ],
  },
  rubric: [
    'Did I distinguish a windowed DFT magnitude, a peak voltage and the physical displacement?',
    'Did my bounds allow the electrical tone to cancel as well as reinforce motion?',
    'Did I distinguish the result for the repeat from a claim about the first trial?',
  ],
} satisfies StudyCase
