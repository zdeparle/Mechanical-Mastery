import drawing from '../../figures/labs/heat/06'
import type {Investigation} from '../types'
import {text as t,numerical as num,decide,assignment,reading} from '../../instruction'

export default {
  drawing,
  title:'Can a mid-depth probe clear a hot core?',
  question:'A cooling plate has a sensor midway from center to face. It reports a temperature below the process limit before the center does. Can the two traces reveal how long to wait?',
  predict:'Predict which part of a temperature profile decays faster under diffusion, a broad central hump or a shorter-wavelength variation. Would a single exponential fitted to early center data capture both?',
  context:[
      t('A homogeneous plate extends from x = −10 mm to +10 mm. Both faces stay at 20 °C. Neglect lateral conduction and heat generation. The supplied initial profile is symmetric and consists of the first and third cosine modes only. Let L = 10 mm denote half-thickness.'),
      t('Define θ as temperature minus 20 °C. Both spatial functions vanish at the prescribed faces. Their amplitudes A and B decay at different rates under the one-dimensional heat equation.',String.raw`\theta(x,t)=A(t)\cos\frac{\pi x}{2L}+B(t)\cos\frac{3\pi x}{2L}`),
      t('Use diffusivity α in mm²/s when L is in mm. At the center the two cosine factors equal one. At x = L/2 they are equal in magnitude and opposite in sign.',String.raw`A=A_0e^{-t/\tau},\qquad B=B_0e^{-9t/\tau},\qquad \tau=\frac{4L^2}{\pi^2\alpha}`),
    ],
  record:{
    title:'Spatially separated temperatures after cooling starts',
    method:'Synthetic temperatures were generated from a two-mode solution and rounded to 0.001 °C. Positions, times and face temperature are exact. Estimate parameters only from 0 and 40 s. Reserve intermediate and later times to test the profile and crossing prediction.',
    columns:['Time (s)', 'Center (°C)', 'Halfway (°C)'],
    rows:[
      [0,100,90.711],
      [5,97.37,80.458],
      [10,92.033,73.273],
      [20,80.056,62.852],
      [30,69.348,54.958],
      [40,60.432,48.6],
      [60,47.107,39.168],
      [80,38.171,32.849],
    ]
  },
  tasks:[
    num('Recover the initial first-mode amplitude A₀ using both sensors.',
      'Initial first-mode amplitude','ΔK',90.00023,0.005,
      'The center excess is A + B. Multiply the halfway excess by the square root of two to recover A − B.',[
      t('At time zero the center excess is 80 K. The halfway excess is 70.711 K, giving A₀ − B₀ of about 100.0005 K.'),
      t('Adding the two combinations and dividing by two gives A₀ ≈ 90.0002 K. The implied B₀ is about −10.0002 K.'),
    ],'A negative third mode reduces the initial center reading while increasing the halfway reading relative to the first mode alone.',[
      [80,'This is the total center excess. A second mode contributes to the initial value.'],
      [100,'This is approximately the difference between the two amplitudes. Combine it with the center excess.']
    ]),
    num('Separate the amplitudes again at 40 s. Infer the diffusivity from the first-mode attenuation over that interval.',
      'Thermal diffusivity','mm²/s',0.81058087,0.0006,
      'Compute the logarithm of the ratio of initial to final A. The exponent uses half-thickness.',[
      t('At 40 s, half the sum of 40.432 and the square root of two times 28.600 gives A ≈ 40.4393 K.'),
      t('The decay time is 40 divided by the logarithm of 90.0002/40.4393, about 50.00 s. Then α = 400 divided by π squared times that decay time, about 0.8106 mm²/s.'),
    ],'The implied third mode at 40 s is about −0.0073 K. Its much faster decay explains why late data look nearly exponential.',[
      [0.691421,'Using only the center readings lets the initial third mode bias the rate. Separate the two spatial contributions.'],
      [3.242324,'Using the full thickness as L increases the inferred diffusivity fourfold. The cosine denominator already contains 2L.']
    ]),
    num('The process limit is 50 °C at the center. Estimate the crossing time using the first mode alone, then check the size of the omitted contribution.',
      'Center threshold time','s',54.929968,0.03,
      'The required excess is 30 K. Solve for the time at which A reaches it.',[
      t('Set A₀ times its decay factor equal to 30 K. The result is the fitted time constant times the logarithm of A₀/30, about 54.93 s.'),
      t('At that time the absolute third-mode contribution is approximately 10 times the ninth power of 30/90, or 0.00051 K.'),
    ],'The omitted contribution is negative. The first mode by itself gives a slightly late estimate of the center crossing in this model.',[
      [37.60153,'This uses the halfway sensor’s first-mode factor. The center factor is one.'],
      [29.389,'This treats 50 °C as a 50 K excess. Subtract the 20 °C face temperature first.']
    ]),
    decide('The process record allows a decision only at one of the listed times and requires both readings at or below 50 °C. What is the earliest qualifying observation?',[
      ['40 s, when the halfway probe first reads below 50 °C.','The simultaneous center reading still exceeds the limit by over 10 K.'],
      ['54.93 s, because the fitted first mode reaches its threshold.','No reading is supplied there. The rule requires a complete observation.'],
      ['60 s, when both reported temperatures meet the limit.','The two readings are 47.107 and 39.168 °C. All earlier sampled center readings exceed the threshold.']
    ],2,
      'Distinguish the estimated crossing between captures from evidence at a recorded time.',[
      t('At 40 s the two readings are 60.432 and 48.600 °C. By 60 s both have crossed.'),
      t('The fitted model gives about 47.11 °C at the center at 60 s. The withheld observation supports the estimate.'),
    ],'Additional modes, a changing face temperature or temperature-dependent properties would require a new validation of the crossing time.'),
  ],
  report:assignment('Test the early transient before simplifying',
    'Use the recovered amplitudes and decay time to predict both sensor temperatures at 10 s. An approximation qualifies for early use only if each prediction is within 0.10 K.',
    ['Report the two-mode predictions.', 'Test the first mode alone.', 'Explain why the center trace alone can hide the faster mode at later times.'],[
      t('At 10 s the amplitudes are about 73.686 and −1.653 K. The center prediction is about 92.033 °C. The halfway prediction is 20 plus their difference divided by the square root of two, about 73.273 °C.'),
      t('Omitting the fast mode gives about 93.686 and 72.104 °C. The errors are about 1.65 and 1.17 K, so the one-mode approximation fails the early test.'),
      t('The ratio of the third to first amplitudes decays with an extra factor of exp(−8t/τ). A late fit can be accurate and still misrepresent the initial profile.'),
    ]),
  readings:[
    reading('University of Toronto, separation of variables for the diffusion equation','https://www.math.toronto.edu/courses/apm346h1/20169/PDE-textbook/Chapter6/S6.1.html','Trace how fixed-temperature boundaries select spatial modes and why shorter wavelengths decay faster.'),
    reading('CU Boulder LearnChemE · Transient conduction in a sphere','https://learncheme.com/quiz-yourself/interactive-self-study-modules/transient-conduction-with-spatial-effects/transient-conduction-with-spatial-effects-intro/','Compare the roles of location and elapsed time in a transient solid with internal temperature gradients.'),
  ]
} satisfies Investigation
