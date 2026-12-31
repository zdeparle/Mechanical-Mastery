import drawing from '../../figures/labs/statics/06'
import type {Investigation} from '../types'
import {text as t,numerical as num,decide,assignment,reading} from '../../instruction'

export default {
  drawing,
  title:'Why does the load total agree while the support moment misses?',
  question:'A spreadsheet integrates a line load and its moment with the same trapezoid formula. Can it reproduce both reactions on a supported strip?',
  predict:'A linearly varying load makes a trapezoid in a load-versus-position plot. Predict the degree of the polynomial obtained when you multiply that load by position.',
  context:[
      t('A weightless strip spans a pin at x of zero and a roller at x of 1.00 m. Use positive q for downward load per length. Compute the positive magnitude M of the clockwise load moment about the pin. For each interval of width h the load varies linearly from q₀ to q₁.'),
      t('Integrate with local distance from the interval start x₀. The exact first moment includes a term for the load gradient, or equivalently the contributions of a rectangle and a triangle.',String.raw`W_j=\frac h2(q_0+q_1),\qquad M_j=x_0 W_j+\frac{h^2}{6}(q_0+2q_1)`),
    ],
  record:{
    title:'Load profile across the strip',
    method:'Synthetic nodal loads define an exact piecewise-linear profile with uneven station spacing. Use all intervals. Hold out the independent reaction benchmark of 24.25 N upward at the roller until both integrations are complete.',
    columns:['x (m)', 'Downward q (N per m)'],
    rows:[
      [0,0],
      [0.1,100],
      [0.3,100],
      [0.5,50],
      [0.8,50],
      [1,0],
    ]
  },
  tasks:[
    num('What downward force magnitude is equivalent to the distributed load?',
      'Total load','N',60,0.01,
      'Use the actual station spacings for all five trapezoids.',[
      t('From left to right the interval widths are 0.10, 0.20, 0.20, 0.30 and 0.20 m.'),
      t('The interval forces are 5, 20, 15, 15 and 5 N. Their sum is 60 N.'),
    ],'Dividing by the one-meter strip length gives a mean intensity of 60 N per meter, below the plateau of 100.',[
      [50,'A single average of the tabulated ordinates weights unequally spaced stations as though they represent equal lengths.']
    ]),
    num('Use the piecewise-linear load assumption to obtain the exact clockwise moment magnitude about the left pin.',
      'Exact load moment magnitude','N·m',24.25,0.003,
      'Integrate the product of position and intensity on each interval before adding.',[
      t('The first triangular load contributes 5 N at two thirds of the first 0.1 m interval, giving about 0.3333 N·m. The next rectangle contributes 4 N·m.'),
      t('The remaining interval moments are about 5.8333, 9.7500 and 4.3333 N·m. Adding before rounding gives 24.25 N·m.'),
    ],'This places the resultant at about 0.40417 m, toward the end with the stronger loading.',[
      [23.75,'The endpoint trapezoids of the moment density miss curvature within intervals where the load slopes.']
    ]),
    num('Apply endpoint trapezoids directly to x times q at the listed stations. What signed roller reaction error follows, spreadsheet minus exact?',
      'Roller prediction error','N',-0.5,0.001,
      'First form moment-density values, then use their mean over each interval. Divide the resulting moment error by the support spacing.',[
      t('Moment densities are 0, 10, 30, 25, 40 and 0 N. The five trapezoids sum to 23.75 N·m.'),
      t('The resulting roller reaction is 23.75 N instead of 24.25 N. Prediction error is −0.50 N.'),
    ],'The spreadsheet can still report exact vertical equilibrium by shifting an extra 0.50 N to the pin.',[
      [0.5,'The direct moment trapezoids predict a smaller clockwise moment overall.']
    ]),
    decide('Which change gives exact reactions for the stated interpolation without adding new measured stations?',[
      ['Use the overall sample mean on each interval.','This changes both the force distribution and the weighting of station spacing.'],
      ['Place each resultant at its load centroid.','This preserves the first moments of the linear profiles and their total force.'],
      ['Place each resultant at its interval midpoint.','That position works for a constant load, while a sloping trapezoid has an off-center centroid.']
    ],1,
      'Preserve the original linear load law and integrate its first moment consistently.',[
      t('Static equivalence requires equal force and moment. A load centroid preserves both.'),
      t('The exact roller estimate matches the independent benchmark. The pin therefore carries 35.75 N.'),
    ],'A correct load total and plausible reaction sum alone did not test the moment computation.'),
  ],
  report:assignment('Quantify the spreadsheet refinement',
    'Subdivide each existing interval into two equal halves, interpolating new midpoint loads from the same linear laws. Predict the remaining roller error and check it against an allowed absolute error of 0.10 N.',
    ['Show how midpoint insertion affects integrated force.', 'Recalculate moment and reaction error with one and two uniform subdivisions by halves.', 'Describe a limitation if the physical load between stations were unknown.'],[
      t('Every inserted point lies on an existing straight load segment, so the total force stays 60 N.'),
      t('On each original interval x times q is at most quadratic. Halving integration step quarters the total trapezoid error for that quadratic. The first refined moment is 24.125 N·m and roller error is −0.125 N.'),
      t('A second halving gives 24.21875 N·m and error −0.03125 N, within the required limit. Exact centroid integration avoids both refinements.'),
      t('Interpolation cannot expose a narrow physical peak between readings. A separate measurement-density study would be needed for a real load field.'),
    ]),
  readings:[
    reading('Engineering Statics, 7.8, Distributed Loads','https://engineeringstatics.org/distributed-loads.html','Trace why the resultant acts through the area centroid of the loading diagram.'),
    reading('Engineering Statics, 7.5, Centroids using Composite Parts','https://engineeringstatics.org/composite-parts.html','Combine rectangle and triangle contributions to a composite first moment.'),
  ]
} satisfies Investigation
