import drawings from '../../figures/cases/diffeq/14'
import type {StudyCase} from '../types'
import {text as t, numerical as num, decide} from '../../instruction'

export default {
  drawings,
  title:'A warm strip with one silent sensor',
  weeks:['08','11','12','13'],
  setup:'A warm strip cools between two fixed-temperature clamps. How could two different starting profiles give identical readings at the centre, even if the sensor there were perfect?',
  main:{
    brief:'An ideal uniform strip has length L = 120 mm. Position x increases from the left clamp. Both ends are held at 20 °C. Let θ be temperature above 20 °C in kelvins. Initially ignore all heat exchange along the sides. The diffusivity α is positive and constant. A heater prepares exactly two spatial sine modes with initial amplitudes 15 K and B, where −5.5 K ≤ B ≤ 5.5 K. Time t is in seconds. A centre probe reads 30 °C at t = 105 s. Treat all supplied readings as exact synthetic data. The process requires a rise no larger than 8.00 K at x = L/4 at that same time.',
    math:String.raw`\theta_t=\alpha\theta_{xx},\qquad \theta(x,0)=15\sin\frac{\pi x}{L}+B\sin\frac{2\pi x}{L}`,
    tasks:[
      num('Infer the diffusivity under the insulated-side model. Give the result in square millimetres per second.','Diffusivity','mm²/s',5.634130927431451,.004,
        'Evaluate both sine factors at the centre before using the logarithm of an amplitude ratio.',
        [t('The first sine equals one and the second vanishes. The initial rise is 15 K and the recorded rise is 10 K.',String.raw`10=15e^{-\alpha\pi^2(105)/L^2},\qquad \alpha=\frac{120^2\ln(15/10)}{105\pi^2}=5.6341\ \mathrm{mm^2/s}`)],
        'The inferred rate is positive and gives a first-mode time constant greater than 105 s, consistent with retaining more than half the initial amplitude.',
        [[5.634130927431451e-6,'This value uses square metres per second. Square the length conversion or attach m²/s explicitly.'],[1.40853273186,'Assigning the observed decay to the second mode introduces a factor of four. Check the shape at the probe.']]),
      num('Over the stated range of B, how large can the quarter-point rise be at 105 s?','Largest rise','ΔK',8.157487564951895,.003,
        'Twice the spatial frequency gives four times the decay rate. At the quarter point the two shapes have different weights.',
        [t('The surviving first amplitude is 10 K and the second is B(2/3)⁴. At x = L/4 both shape factors are positive, so choose the largest B.',String.raw`\theta_{\max}=10/\sqrt{2}+5.5(2/3)^4=8.1575\ \mathrm{K}`)],
        'Opposite values of B produce equal and opposite departures from 10/√2 at this point.',
        [[10/Math.sqrt(2),'This is the field with B set to zero. The centre reading leaves B undetermined.']]),
      decide('Which follow-up observation can determine whether this run meets the quarter-point requirement?',[
        ['A second centre reading at a later time','The same spatial node removes the second mode at every time.'],
        ['A temperature reading at the left clamp','The prescribed boundary forces both modes to vanish there.'],
        ['A simultaneous reading at x = 3L/4','The first mode has the same value on the two sides. The second mode changes sign.']
      ],2,'Look for a location where the missing mode contributes a nonzero coefficient and the first mode is already known.',
        [t('The two quarter-point rises sum to 10√2 K regardless of B. Subtract the measured right-hand rise to recover the left-hand one.')],
        'For B = 0 the two quarter points must agree. With B positive the left one is warmer.')
    ],
    defend:'What does the centre record establish about diffusivity and the quality limit? Construct two compatible profiles that would force different process decisions.',
    review:[
      t('Each sine vanishes at the clamps. Two derivatives in x return the same shape times a negative squared wave number. Linearity therefore permits independent exponential decays.'),
      t('The centre tracks the first amplitude throughout. Even perfect time resolution cannot reveal the second amplitude at a spatial node.'),
      t('Choose B = 0 and B = 5.5 K. Their quarter-point rises are 7.071 K and 8.157 K at 105 s. The centre gives exactly the same record for both. A single-mode fit could support an unjustified pass.')
    ]
  },
  transfer:{
    brief:'Repeat the preparation with B = 4.5 K known. A thin coating now permits a uniform side loss proportional to local temperature excess, with an unknown constant β ≥ 0 in inverse seconds. Treat α as unknown in this trial. Keep the end temperatures and length. The centre again reads 30 °C after 105 s. At the same instant the left quarter point is 2.40 K warmer than the right quarter point.',
    math:String.raw`\theta_t=\alpha\theta_{xx}-\beta\theta`,
    tasks:[
      num('Using both observations, what diffusivity fits this coated strip?','Revised diffusivity','mm²/s',4.244098812068267,.004,
        'Subtract the two measured modal decay rates. The uniform loss term contributes the same rate to each.',
        [t('The second amplitude falls from 4.5 to 1.20 K because the quarter-point difference is twice that amplitude. Use each initial-to-final ratio to find a decay rate.',String.raw`r_1=\frac{\ln(15/10)}{105},\quad r_2=\frac{\ln(4.5/1.2)}{105},\quad\alpha=\frac{(r_2-r_1)L^2}{3\pi^2}=4.2441\ \mathrm{mm^2/s}`)],
        'A positive side loss explains part of the centre decay. Less longitudinal diffusion is needed than in a fit that omits the loss.',
        [[4.59160684091,'This uses only the second mode and assigns all its decay to axial diffusion.']]),
      decide('Does the pair of observations support the proposed uniform, nonnegative loss law?',[
        ['Yes, because positive values of both coefficients fit the readings.','The second rate lies between the first rate and four times that rate. Both inferred coefficients have the required signs.'],
        ['No, any side loss would lower the centre reading below its previous value.','The longitudinal diffusivity was left free in this trial. Different pairs can give the same centre reading.'],
        ['No, because simultaneous readings cannot identify the side loss.','Each observed amplitude has its own known initial value. That supplies two independent rates.']
      ],0,'Write the two rates as the sum of a common loss and a wave-number-dependent part. Isolate the common term.',
        [t('Write r₁ = d + β and r₂ = 4d + β. Then β = (4r₁ − r₂)/3 ≈ 0.000953 s⁻¹. Both signs are admissible.')],
        'As β tends to zero with diffusivity fixed the ratio r₂/r₁ tends to four.')
    ],
    defend:'Why can these two observations fit the two coefficients but still leave the loss law unverified? Specify an additional measurement that could falsify it.',
    review:[
      t('The known starting amplitudes make the two logarithms interpretable as rates. Symmetry of the quarter points isolates the second mode. The fitted parameters exhaust those two independent observations.'),
      t('For a fresh check at 210 s the predicted quarter-point difference is 2 × 4.5 × (1.2/4.5)² = 0.64 K. A different exact value would challenge constant coefficients, the assumed modes or the boundary conditions.')
    ]
  },
  rubric:[
    'Did I show why a centre probe is blind to one of the permitted starting shapes?',
    'Did I use two admissible starting amplitudes to test whether the process decision follows uniquely?',
    'Did I separate the common side loss from axial diffusion and propose a check outside the fitted observations?'
  ]
} satisfies StudyCase
