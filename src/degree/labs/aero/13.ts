import drawing from '../../figures/labs/aero/13'
import type {Investigation} from '../types'
import {text as t,numerical as num,decide,assignment,reading} from '../../instruction'

export default {
  drawing,
  title:'Does a paper glider trim where the balance says it should?',
  question:'A virtual paper glider has a zero pitching moment at one support position. Can a second balance reference move that zero into the target loading range while preserving a restoring moment?',
  predict:'Predict what moving the moment reference aft along the chord does to the moment produced by a positive upward normal force. Would zero moment at one angle alone demonstrate stability?',
  context:[
      t('The glider is held at fixed angles in a simulated low-speed classroom tunnel. Let h be chordwise position divided by chord, increasing aft from the leading edge. Normal force coefficient Cₙ is positive upward. Positive pitching moment coefficient Cₘ is nose-up. Both reference points lie on the chord line. Use the same force and moment scales at both.'),
      t('Changing the moment reference leaves the aerodynamic force unchanged. For this two-dimensional balance model, translate the measured moment along the chord. Where Cₙ increases linearly with angle, the fixed-control neutral point hₙ is the reference for which the pitching-moment slope vanishes.',String.raw`C_m(h)=C_m(h_0)+(h-h_0)C_N,\qquad h_n=h_0-\frac{dC_m(h_0)}{dC_N}`),
      t('For a candidate center of gravity at h, the static margin is hₙ − h. The exercise calls a state moment-trimmed when Cₘ about that point is zero. A small positive angle perturbation must then generate a negative moment to be statically restoring. Ignore support interference and hold the paper shape fixed.'),
    ],
  record:{
    title:'Normal force and two moment references',
    method:'Synthetic balance coefficients were generated from a linear segment plus a high-angle departure. Use displayed values as exact in this exercise. Fit the 0° and 6° rows at h = 0.25. Reserve intermediate and endpoint angles, and all moments at h = 0.27, for checking.',
    columns:['Angle (°)', 'Cₙ', 'Cₘ at 0.25', 'Cₘ at 0.27'],
    rows:[
      [-2,0.04,0.048,0.0488],
      [0,0.2,0.032,0.036],
      [2,0.36,0.016,0.0232],
      [4,0.52,0,0.0104],
      [6,0.68,-0.016,-0.0024],
      [8,0.84,-0.032,-0.0152],
      [10,0.91,-0.052,-0.0338],
    ]
  },
  tasks:[
    num('Estimate hₙ from the 0° and 6° readings about the quarter chord. Give its position as a fraction of chord from the leading edge.',
      'Neutral point as a chord fraction','',0.35,0.0005,
      'Divide the change in moment coefficient by the change in normal force coefficient. Correct for the current reference position.',[
      t('Across the two calibration angles, Cₙ increases by 0.48 and the quarter-chord moment changes by −0.048.'),
      t('The slope is −0.10. Subtracting it from 0.25 puts the neutral point at hₙ = 0.35.'),
    ],'The reference shift to 0.27 should make the moment slope less negative by 0.02. The second moment column can test this independently.',[
      [0.1,'That is the distance from the balance reference to the neutral point. Give the location from the leading edge.'],
      [0.15,'The slope is negative. Moving the reference aft adds a positive contribution to that slope.']
    ]),
    num('From the quarter-chord fit alone, predict the normal force coefficient at zero moment for h = 0.27.',
      'Trimmed normal coefficient','',0.65,0.001,
      'First find the intercept of moment versus normal force. Shifting along the chord changes the slope while preserving that intercept.',[
      t('At h = 0.25 the fitted relation is Cₘ = 0.052 − 0.10 Cₙ. The 0.02 chord shift changes it to 0.052 − 0.08 Cₙ.'),
      t('Setting that expression to zero gives Cₙ = 0.65. The static margin is 0.08 chord.'),
    ],'The withheld second column changes sign between Cₙ of 0.52 and 0.68. Linear interpolation places its zero inside that bracket.',[
      [0.52,'This is the zero for the original quarter-chord reference. The moment about the new position differs at that same load.'],
      [0.433333,'This result makes the slope more negative after moving aft. Check the sign of the translation.']
    ]),
    num('Linearly interpolate the two readings that bracket zero moment at h = 0.27. At what angle in degrees does that line cross zero?',
      'Interpolated angle','°',5.625,0.005,
      'The angle fraction between the bracketing points is the positive moment divided by the full moment drop.',[
      t('At 4° the second moment coefficient is 0.0104. At 6° it is −0.0024. The fractional distance from 4° to the zero is 0.0104/0.0128 = 0.8125.'),
      t('The angle is 4 + 2 times 0.8125 = 5.625°. The local slope is −0.0064 per degree and therefore restoring.'),
    ],'Interpolating normal force over the same interval gives 0.52 + 0.8125 times 0.16 = 0.65, in agreement with the translated fit.',[
      [4,'The first moment column is zero there. The second still shows a nose-up moment.'],
      [4.375,'This measures the shorter fraction from the wrong end. The smaller moment magnitude occurs at 6°.']
    ]),
    decide('The exercise requires a trimmed normal coefficient between 0.60 and 0.70 inclusive, a static margin of at least 0.07 chord and a measured bracket around trim. Which reference qualifies as a candidate center of gravity?',[
      ['Only h = 0.25 qualifies because it has a larger static margin.','Its margin is 0.10 chord, but the zero occurs at Cₙ of 0.52, below the specified range.'],
      ['Only h = 0.27 because its bracketed trim load is in range.','Its margin is 0.08 chord and the measured sign change brackets the predicted trim load of 0.65.'],
      ['Both qualify because both moment columns cross zero.','A zero moment can occur at a load outside the design interval.']
    ],1,
      'Evaluate trim load, restoring slope and static margin separately. A steeper restoring slope alone does not satisfy the load requirement.',[
      t('The 0.27 reference meets all three requirements. At 10° the linear model would predict Cₙ = 1.00 and a second moment coefficient of −0.028. The record gives 0.91 and −0.0338.'),
      t('That discrepancy limits extrapolation. A reference shift still transforms the two 10° moments correctly because it follows from force geometry.'),
    ],'Moment trim and initial static response alone do not settle force equilibrium, damping or free-flight behavior.'),
  ],
  report:assignment('Check a balance location tolerance',
    'The paper model’s center of gravity could lie anywhere from 0.265 to 0.275 chord. Keep the fitted aerodynamic coefficients unchanged. Check whether the complete interval passes the static and trim-load conditions.',
    ['Compute the limiting static margins.', 'Bound the trim coefficient and its angle.', 'State which direction of further displacement would first violate the upper load criterion.'],[
      t('The margins range from 0.075 to 0.085 chord, all above 0.07. The trim coefficient is 0.052 divided by the margin, giving approximately 0.6118 through 0.6933.'),
      t('The local normal-force law is 0.20 + 0.08 times the angle in degrees. The trim angles range from about 5.15° to 6.17°, within the sampled range and bracketed by the surrounding observations.'),
      t('Moving farther aft raises the required trim load. The upper coefficient of 0.70 is reached at h = 0.35 − 0.052/0.70, about 0.2757 chord. Beyond that point the load requirement fails before the static margin reaches 0.07.'),
    ]),
  readings:[
    reading('Cornell MAE 5070, Static Longitudinal Stability and Control','https://courses.cit.cornell.edu/mae5070/StaticLongitudinal.pdf#page=4','Follow the fixed-control neutral-point definition and the relation between a change of reference and a change in moment slope.'),
  ]
} satisfies Investigation
