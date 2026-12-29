import type {StudyCase} from '../types'
import {text as t, numerical as num, decide} from '../../instruction'

export default {
  title:'Two settings for the same optical power',
  weeks:['01','04','06','07'],
  setup:'A focusing slide produces less light at either end of its travel than near the centre. How would you search for a requested power without discarding a valid setting or returning the wrong side of focus?',
  main:{
    brief:'A synthetic calibration record gives slide position in mm and received power in W. The pairs are (1, 8.86), (2, 11.83), (3, 13.60), (4, 13.87) and (5, 12.34). Fit all five readings by an ordinary least-squares quadratic in the dimensionless coordinate z = (x − 3 mm)/(1 mm). Treat position as exact and give equal weight to power errors. Use this fitted curve only from x = 1 to 5 mm. The controller requests 13.78 W and requires a small increase in position to raise power locally. Do not constrain the curve to pass through the largest reading.',
    math:String.raw`P(z)=a+bz+cz^2,\qquad \min_{a,b,c}\sum_i(P_i-P(z_i))^2`,
    tasks:[
      num('Find the fitted coefficient c, including its sign.','Quadratic coefficient','W',-.75,.001,
        'The centred coordinates are −2, −1, 0, 1, 2. Odd powers sum to zero. Use the normal equations for the constant and quadratic terms together.',
        [t('The power sum is 60.50 W and the sum weighted by z² is 110.50 W. The even columns are coupled.',String.raw`5a+10c=60.50,\qquad10a+34c=110.50,\qquad c=-0.750\ \mathrm W`)],
        'The second derivative is negative. A positive coefficient would make the interior stationary point a minimum.',
        [[.75,'Keep the sign of the curvature. The data rise toward an interior maximum.'],[110.5/34,'This division assumes that the constant column is orthogonal to z². Their dot product is ten.']]),
      decide('A search program rejects this request after testing only the two ends of travel. Which correction gives a defensible search?',[
        ['Reject the target whenever both endpoint residuals are negative.','A continuous residual can have two crossings and return to the original sign.'],
        ['Test the peak and search each monotone branch separately.','This accounts for a double root at the peak as well as separate crossings. Apply the slope condition to each result.'],
        ['Start Newton iteration at the stationary point to favour the nearest root.','At that point the derivative is zero. The usual Newton step cannot select the required branch.']
      ],1,'Sketch the sign of fitted power minus target on either side of the stationary point. A tangent contact needs a separate test.',
        [t('The odd normal equation is 10b = 9 W. With a = 13.60 W and b = 0.90 W, the fitted maximum is 13.87 W at z = 0.60. Both travel endpoints are below the target.')],
        'Lowering the target slightly below the maximum creates two nearby roots with opposite slope signs.'),
      num('Which slide position satisfies both the power request and the local direction requirement?','Selected position','mm',3.2535898384862247,.0006,
        'Complete the square around the fitted peak. Interpret each candidate in millimetres, then differentiate to check the sign.',
        [t('The fitted power is 13.87 − 0.75(z − 0.60)² W. Solving the target equation gives positions 3.25359 and 3.94641 mm.',String.raw`\frac{dP}{dz}=0.90-1.50z`),
         t('The derivative is positive only at the smaller of these two positions.')],
        'Substitute the chosen position and one slightly larger one into the polynomial. The first gives 13.78 W and the second should be higher.',
        [[3.9464101615,'This is a valid power root on the falling side. The control requirement rules it out.']])
    ],
    defend:'Why might a linear interpolation between the two nearest measured powers select a different setting? Explain which model the controller request actually specifies.',
    review:[
      t('The residuals of the fitted quadratic, observations minus fit, are +0.06, −0.12, 0, +0.12 and −0.06 W. They sum to zero but individual values need not vanish.'),
      t('A straight segment from the 3 mm reading to the 4 mm reading would reach the target at 3.667 mm. That position is already on the falling branch of the fitted quadratic.'),
      t('Use the specified equal-weight model for the command. Check new observations near the chosen root before treating its derivative as a property of the actual instrument.')
    ]
  },
  transfer:{
    brief:'A new operating mode drops the slope requirement. The power must now remain at least 13.68 W despite any symmetric positioning error of magnitude at most d about a chosen nominal position. An independent qualification assumption allows an additional power error of ±0.15 W anywhere on the fitted curve. The adverse errors can coincide. Keep the entire position interval inside the calibrated travel.',
    tasks:[
      num('What is the largest permissible error magnitude d if the nominal position can be chosen freely?','Position bound','mm',.23094010767585033,.0005,
        'For a concave quadratic, the farther endpoint from the peak gives the lower power. Centre the interval to make the worst endpoint as good as possible.',
        [t('Centre at 3.60 mm. After reserving 0.15 W for power error, only 0.04 W of curvature loss is available.',String.raw`13.87-0.75(d/\mathrm{mm})^2-0.15\ge13.68,\qquad d\le0.23094\ \mathrm{mm}`)],
        'At zero positioning error even the adverse output is only 0.04 W above the requirement.',
        [[Math.sqrt(.19/.75),'This spends the full power margin on position and leaves nothing for the separate power error.']]),
      decide('The supplier offers ±0.25 mm. Could an offset from the peak rescue that offer under the same bounds?',[
        ['Yes, move toward the branch with the smaller local slope.','The two symmetric endpoints have equal slope magnitudes at the centred setting. An offset worsens the farther endpoint.'],
        ['No, even the centred interval has an endpoint below the requirement in the adverse case.','At the best centre the guaranteed power is about 13.6731 W. Moving the centre cannot raise its minimum.'],
        ['Yes, because the derivative vanishes at the peak.','First-order sensitivity vanishes at the peak. The quadratic term still matters over a finite travel interval.']
      ],1,'Consider the greater of the two endpoint distances to the stationary point.',
        [t('For nominal offset e the larger distance is |e| + 0.25 mm. Its smallest possible value occurs at zero offset.')],
        'A bound of ±0.20 mm would instead leave 13.69 W in the worst case.')
    ],
    defend:'Could the largest calibration residual alone justify the new ±0.15 W assumption? What would you check independently?',
    review:[
      t('The residuals describe five points used to estimate the curve. They do not bound errors between those positions or under a different optical alignment.'),
      t('Check new positions throughout the proposed interval under the intended operating conditions. Keep response uncertainty separate from the numerical tolerance used to locate a root.')
    ]
  },
  rubric:[
    'Did I fit all five points and check which pairs of fitted coefficients are coupled?',
    'Did I locate both power roots and choose by the requested direction of change?',
    'Did I account for simultaneous position and power errors without treating the fit residuals as a guarantee?'
  ]
} satisfies StudyCase
