import drawings from '../../figures/cases/circuits/14'
import type {StudyCase} from '../types'
import {text as t, numerical as num, decide} from '../../instruction'

export default {
  drawings,
  title:'A vibration channel that reads low',
  weeks:['08','09','11','13'],
  setup:'A sampled sine wave looks unexpectedly small. How could another frequency alter its amplitude without creating a separate peak?',
  main:{
    brief:'A synthetic vibration sensor produces a +6.0 mV offset, a desired 22 Hz sinusoid of 14.0 mV peak amplitude and interference at 978 Hz of 95.0 mV peak amplitude. The two sinusoidal phases are arbitrary. An ideal unity-DC-gain first-order low-pass with corner frequency 92 Hz acts on this signal first. An amplifier then multiplies the filtered voltage by 48 and adds 1.650 V. It is linear from 0.100 to 3.200 V inclusive and clips outside that interval. Use the steady response, ideal instantaneous sampling at exactly 1000 samples/s, a one-second record and negligible quantization and noise. All sinusoidal amplitudes are peak values. The detector fits a constant plus sine and cosine terms at 22 Hz.',
    math:String.raw`H(f)=\frac{1}{1+j f/(92\ \mathrm{Hz})}`,
    tasks:[
      num('What is the largest possible analogue output voltage just before sampling, allowing the two phases to vary?','Upper excursion','V',3.018644637594902,.001,
        'Use the magnitude of the filter at each physical frequency before sampling. The offset experiences unity filter gain.',
        [t('After the filter the two amplitudes are 13.616 mV and 8.897 mV. The output centre is 1.650 + 48 × 0.006 = 1.938 V.',String.raw`V_{\max}=1.938+48(0.01361610+0.00889733)\approx3.01864\ \mathrm V`),
         t('The phases can align at one instant. Even that limiting voltage is inside the amplifier range.')],
        'The lower extreme is 0.857 V, so the linear response assumed for the spectral analysis is consistent at both ends.',
        [[2.73064463759,'The DC sensor offset also gets multiplied by 48. The filter passes it.']]),
      num('Across all phase choices, what is the smallest possible peak amplitude reported by the 22 Hz fit?','Smallest fitted amplitude','mV',226.50139278863165,.15,
        'At integer sample indices, write 978 Hz as the sample rate minus 22 Hz. The corresponding sampled phasor can point opposite to the desired one.',
        [t('The two output amplitudes before addition are 653.573 and 427.072 mV. Their sampled frequencies coincide, with a reflected phase on the interference.',String.raw`\cos(2\pi\,978n/1000+\phi)=\cos(2\pi\,22n/1000-\phi)`),
         t('The smallest magnitude is the absolute difference, 226.501 mV. The phases can also add constructively.')],
        'The maximum fitted amplitude is about 1080.645 mV. The centre voltage does not enter either sinusoidal coefficient.',
        [[653.573015192,'That is the response to the desired tone alone. Sampling folds another tone onto the same basis.'],[1080.64463759,'This is the aligned limit. Rotate one sampled phasor through half a turn to minimize the sum.']]),
      decide('Without changing the sampling clock, which proposal can recover the original 22 Hz component in this model?',[
        ['Extend the sampled record to ten seconds and refit both frequencies.','The two sampled basis pairs remain linearly dependent for every integer sample index.'],
        ['Use a synchronized interference reference for calibrated subtraction.','A known complex amplitude supplies information absent from the original samples. Its phase and the analogue transfer both matter.'],
        ['Apply a digital notch at the folded interference frequency.','The desired component occupies exactly the same discrete frequency. The notch would suppress both.']
      ],1,'Ask whether the proposal adds any new information capable of distinguishing two different physical inputs with the same sequence.',
        [t('With an independent reference, propagate the disturbance through the measured analogue response and subtract both quadrature components. Correct the remaining phasor for the known 22 Hz gain and phase.')],
        'An interference reference with the right amplitude but unknown phase still leaves the decomposition ambiguous.')
    ],
    defend:'Why is the rail check based on a sum while the lowest recorded amplitude uses a difference? Explain whether one fixed phase pair must attain both extrema.',
    review:[
      t('The rail check protects against constructive addition in continuous time. It must include the amplified DC bias.'),
      t('The sampled fit groups two physical tones at a common discrete frequency. Opposing phases can make the fitted magnitude small even with a large true vibration.'),
      t('Each bound ranges over permitted phases independently. The same run need not realize both. Absence of clipping establishes linearity here, while frequency separation requires a different check.')
    ]
  },
  transfer:{
    brief:'A redesign raises the sampling rate to 1250 samples/s. To share an input amplifier, the designer also moves the same filter after that amplifier. The unfiltered sensor voltage now enters a variable positive gain G followed by the same 1.650 V addition and the original amplifier swing limits. The later filter has unity DC gain. Use the same input and one-second record.',
    tasks:[
      num('Estimate the upper bound on voltage gain that keeps the first amplifier linear for every phase pair. Report the bound in V/V to five decimal places.','Gain ratio','V/V',13.478260869565217,.000005,
        'Check the largest positive and negative unfiltered signals against the distances from 1.650 V to the two swing limits.',
        [t('The input extremes are +115 mV and −103 mV. Both output directions have 1.550 V available, so the larger magnitude controls.',String.raw`G\le\min\left(\frac{1.550}{0.115},\frac{1.550}{0.103}\right)=\frac{310}{23}\approx13.47826`)],
        'At the exact bound the upper peak reaches 3.200 V. A setting of 13.478 V/V stays inside the range. At 13.479 V/V the upper peak clips.',
        [[1.55/.103,'This checks only the negative extreme. The positive DC offset consumes additional headroom on the other side.']]),
      decide('Which configuration lets a linear fit separate both tones without amplifier clipping?',[
        ['Fit 22 and 272 Hz at gain 12.','Both tones arrive through linear stages and occupy distinct sampled frequencies. Correct the filter response at the original physical frequencies.'],
        ['Fit 22 and 272 Hz at gain 48.','The later filter cannot repair clipping that occurs before it.'],
        ['Fit both components at 22 Hz using gain 12.','The new sampling clock folds 978 Hz to 1250 − 978 = 272 Hz.']
      ],0,'Check the first nonlinear boundary before reasoning about the frequency content of the samples.',
        [t('A gain of 12 respects the input swing. A one-second record contains whole cycles at both 22 and 272 Hz, so their sampled sine and cosine pairs can be separated.')],
        'Although the interference appears at 272 Hz digitally, it encountered the analogue filter at 978 Hz.')
    ],
    defend:'What would you measure during a bench review to distinguish clipping from aliasing after this redesign?',
    review:[
      t('Inspect the amplifier output ahead of the filter and compare the extrema with the permitted swing. Reducing gain should restore proportional amplitude scaling in a linear chain.'),
      t('Then vary only the sampling clock with a known injected pair. The apparent high-frequency component moves with the clock. An analogue overload remains present at the earlier circuit node.')
    ]
  },
  rubric:[
    'Did I apply each analogue transfer at the physical frequency before folding the sampled spectrum?',
    'Did I use phase-dependent bounds and distinguish the amplifier centre from sinusoidal amplitude?',
    'Did I recheck the upstream swing when the filter moved and explain why a later filter cannot restore clipped information?'
  ]
} satisfies StudyCase
