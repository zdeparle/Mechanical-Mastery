import drawing from '../../figures/labs/aero/04'
import type {Investigation} from '../types'
import {text as t,numerical as num,decide,assignment,reading} from '../../instruction'

export default {
  drawing,
  title:'Where should a tunnel speed probe sit near a support?',
  question:'A round post in a classroom tunnel disturbs the speed seen by a nearby probe. An ideal flow model predicts identical readings ahead of the post and behind it. Which measurements can that model correct?',
  predict:'Predict the signs of the speed disturbances directly upstream and directly to one side of a circular obstacle. Should the upstream and downstream readings agree if a wake forms?',
  context:[
      t('Place the post center at the origin. The undisturbed stream travels along positive x with speed U. The post is long compared with its radius a. Use a steady two-dimensional, incompressible, irrotational model with zero circulation as a first approximation. Ignore tunnel walls.'),
      t('Superpose a uniform stream with a doublet at the center. In polar coordinates with angle measured from positive x, the resulting potential gives zero radial velocity at r = a. The surface may still have tangential velocity.',String.raw`\phi=U\left(r+\frac{a^2}{r}\right)\cos\theta,\qquad u_r=\frac{\partial\phi}{\partial r}=U\left(1-\frac{a^2}{r^2}\right)\cos\theta`),
      t('The table reports time-averaged x velocity at three points for every radius r. On the x axis the prediction is the same at both signs of x. On the positive y axis use the azimuthal derivative and project onto x.',String.raw`u_{\rm front}=u_{\rm rear}=U\left(1-\frac{a^2}{r^2}\right),\qquad u_{\rm side}=U\left(1+\frac{a^2}{r^2}\right)`),
    ],
  record:{
    title:'Three velocity traverses from the post center',
    method:'Synthetic front and side readings were generated from a symmetric model. A separate downstream profile tests that symmetry. Distances are exact and velocities are rounded to 0.001 m/s. Fit only the front and side readings at 25 and 30 mm. Reserve all remaining readings.',
    columns:['r (mm)', 'Front (m/s)', 'Side (m/s)', 'Rear (m/s)'],
    rows:[
      [20,2.625,9.375,0.1],
      [25,3.84,8.16,1.3],
      [30,4.5,7.5,2.1],
      [45,5.333,6.667,3.6],
      [60,5.625,6.375,4.4],
      [90,5.833,6.167,5.1],
    ]
  },
  tasks:[
    num('Estimate U separately at the two calibration radii. Report the mean of those estimates.',
      'Recovered stream speed','m/s',6,0.002,
      'Add front and side velocities at equal r. The doublet contributions have opposite signs.',[
      t('At 25 mm the front and side sum to 3.84 + 8.16 = 12.00 m/s. At 30 mm they sum to 4.50 + 7.50 = 12.00 m/s.'),
      t('Half each sum gives 6.00 m/s. The two estimates agree, so their mean is also 6.00 m/s.'),
    ],'This recovery uses the predicted symmetry between the front deficit and the side excess. It has not yet tested the downstream profile.',[
      [12,'The disturbance cancels in the sum, leaving two copies of the undisturbed speed.'],
      [4.17,'This averages only the front readings. The disturbance is negative at both upstream locations.']
    ]),
    num('At each calibration radius divide side minus front velocity by their sum. Use these two ratios to infer a and report the mean radius.',
      'Inferred post radius','mm',15,0.005,
      'The ratio eliminates U and equals the square of a divided by the square of r.',[
      t('At 25 mm the ratio is 4.32/12 = 0.36. Its square root times 25 mm gives 15 mm.'),
      t('At 30 mm the ratio is 3/12 = 0.25. Half of 30 mm gives the same radius.'),
    ],'At the withheld 20 mm radius the predicted disturbance magnitude is 6 times (15/20) squared = 3.375 m/s, matching both the front and side readings.',[
      [30,'That is the inferred diameter. The potential uses the radius at which radial flow vanishes.'],
      [8.25,'That uses the ratio directly as a length fraction. The velocity disturbance scales with the square of that fraction.']
    ]),
    num('Apply the ideal axial correction to the downstream reading at 60 mm. What is the inferred free-stream speed minus the calibrated U?',
      'Corrected rear error','m/s',-1.306667,0.002,
      'Solve the axial velocity equation for U. Compare the recovered stream speed with the paired calibration.',[
      t('The model predicts a local axial speed of 6 times (1 − 0.0625) = 5.625 m/s at this radius.'),
      t('The rear reading gives an inferred stream speed of 4.400/0.9375 = 4.6933 m/s. Its error is about −1.3067 m/s.'),
    ],'The front reading at the same radius recovers 6.00 m/s. A common radial correction cannot explain the difference between those two points.',[
      [-1.6,'This compares the uncorrected rear reading to the stream speed. Apply the ideal axial correction first.'],
      [-1.225,'That is the local velocity residual. Convert the measured rear speed back to the implied stream speed.']
    ]),
    decide('Accept a correction only if it recovers U within 0.02 m/s at every withheld radius on that traverse. Which use is supported?',[
      ['Use the same correction for all points with equal r.','The side and axial equations have opposite disturbance signs. The rear data also depart from the predicted symmetry.'],
      ['Retain the corrections at front and side points only.','The front and side errors remain below tolerance. The downstream observations require a different model.'],
      ['Discard corrections at both upstream and downstream points.','The withheld upstream and side data still support a limited use of the fit.']
    ],1,
      'Apply the appropriate sign of the doublet term to each traverse. One failed radius is enough to reject a traverse.',[
      t('At 45 mm the corrected front and side speeds are about 5.9996 and 6.0003 m/s. At 90 mm both again agree within 0.001 m/s. The remaining withheld front and side pairs agree exactly.'),
      t('A viscous wake can reduce the mean downstream speed. Irrotational superposition lacks the mechanism that produces that deficit.'),
    ],'These traverses do not determine a separation angle or the total drag on the post.'),
  ],
  report:assignment('Locate a low-disturbance position',
    'For the ideal front or side model, require an uncorrected speed error no greater than 3 percent of U. Select the closest qualifying sampled radius and test whether that rule also works in the downstream record.',
    ['Derive the minimum center distance.', 'Check the nearest recorded front and side speeds.', 'Compare the downstream error there and identify one neglected effect.'],[
      t('The ideal relative error is (a/r) squared. A 15 mm radius requires r of at least 15 divided by the square root of 0.03, or about 86.60 mm.'),
      t('The nearest qualifying station is 90 mm. The front and side speeds differ from 6 m/s by 0.167 m/s, about 2.78 percent.'),
      t('At 90 mm the downstream speed is 5.10 m/s, a 15 percent shortfall. Check a wider region for wake effects and wall interference before choosing a location for a physical instrument.'),
    ]),
  readings:[
    reading('MIT, Potential Flows, lecture 10','https://web.mit.edu/fluids-modules/www/potential_flows/Lectures/lec10/lecture10.pdf#page=16','Identify how a source and sink combine into the doublet used with a uniform flow.'),
    reading('Stanford AA200, Elements of Potential Flow','https://web.stanford.edu/~cantwell/AA200_Course_Material/AA200_Course_Notes/AA200_Ch_10_Elements_of_potential_flow_Cantwell.pdf#page=22','Follow the no-penetration condition in the potential flow past a circular cylinder.'),
    reading('MIT, Separated Flows and Vortex Induced Vibrations','https://web.mit.edu/13.012/www/handouts/VIV2004.pdf#page=2','Compare a separated cylinder wake with the front-to-rear symmetry assumed in the ideal model.'),
  ]
} satisfies Investigation
