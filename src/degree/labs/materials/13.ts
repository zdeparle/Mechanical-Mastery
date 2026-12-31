import drawing from '../../figures/labs/materials/13'
import {discrete} from '../../discrete'
import type { Investigation } from '../types'
import { text as t, numerical as num, decide, assignment, reading } from '../../instruction'
export default {
  drawing,
  title: 'How many plies should face the long axis?',
  question:
    'A ten-ply panel must meet two in-plane stiffness requirements. Does any symmetric 0° and 90° layup meet both, and how closely do the held coupons follow a scalar prediction?',
  predict:
    'Assume each ply is stiffer along its fibers than across them. A mirrored pair turns from 0° to 90° in a model that averages the two axial moduli separately. What happens to the long-axis and short-axis stiffnesses? Could both rise?',
  context: [
    t(
      'All plies have the same thickness. A 0° ply points along x and a 90° ply points along y. Mirror the stack about its midplane, so the number n of 0° plies is even. The reference strips use ten identical plies pointing along x.',
    ),
    t(
      'Assume perfect bonding and common axial strain for a uniaxial test. Ignore Poisson coupling, shear and bending. Use reference slopes E₁ along the ply direction and E₂ across it. In this scalar comparison a rotated ply exchanges those slopes.',
      String.raw`E_x=\frac{n E_1+(10-n)E_2}{10},\qquad E_y=\frac{n E_2+(10-n)E_1}{10}`,
    ),
    t(
      'Require Eₓ at least 50 GPa and Eᵧ at least 35 GPa. Choose an even n from 0 through 10. For the selected n also require the observed slope in each direction to differ from its prediction by at most 5% of that prediction. Assume straight lines through zero over the tested strain range.',
    ),
  ],
  record: {
    title: 'Reference and cross-ply coupon readings',
    method:
      'Synthetic tensile stress and strain pairs with exact printed values. Axis 1 means x and axis 2 means y. One microstrain is 10⁻⁶ strain. Use n = 10 for calibration and reserve all other rows. After choosing a count, use its two axis pairs for validation and compare the neighboring counts.',
    columns: ['0° plies', 'Axis', 'Microstrain', 'Stress (MPa)'],
    rows: [
      [10, 1, 500, 40],
      [10, 1, 1000, 80],
      [10, 2, 500, 5],
      [10, 2, 1000, 10],
      [6, 1, 500, 25.5],
      [6, 1, 1000, 51],
      [6, 2, 500, 18.25],
      [6, 2, 1000, 36.5],
      [4, 1, 500, 18.25],
      [4, 1, 1000, 36.5],
      [4, 2, 500, 25.5],
      [4, 2, 1000, 51],
      [8, 1, 500, 32.5],
      [8, 1, 1000, 65],
      [8, 2, 500, 12],
      [8, 2, 1000, 24],
    ],
  },
  tasks: [
    num(
      'Calculate the ratio of along-ply to across-ply modulus from differences within each reference pair.',
      'Modulus ratio',
      '',
      8,
      0.005,
      'Find the slope between the two strain levels separately for each axis. Both span 500 microstrain.',
      [
        t(
          'The along-ply stress increment is 40 MPa over 0.0005 strain, giving 80 GPa. Across the plies it is 5 MPa over 0.0005, giving 10 GPa.',
        ),
        t('Their ratio is 80/10 = 8.'),
      ],
      'Using the stress divided by strain at any single reference point gives the same two moduli.',
      [[0.125, 'The numerator is the along-ply modulus. Both slopes are positive.']],
    ),
    discrete(num(
      'Using only the reference slopes and the two stiffness requirements, find the allowed number of 0° plies.',
      '0° plies',
      '',
      6,
      0.0001,
      'Write both inequalities using n. Each rotated ply trades 7 GPa in one direction for the same amount in the other.',
      [
        t(
          'The scalar equations give Eₓ = 10 + 7n and Eᵧ = 80 − 7n in GPa. Thus n must be at least 40/7 and no more than 45/7.',
        ),
        t(
          'The only integer in this interval is six, which also permits a mirrored stack. Predicted moduli are 52 and 38 GPa.',
        ),
      ],
      'The modulus sum remains 90 GPa in this model. A very high x stiffness necessarily consumes the y allowance.',
      [[8, 'Eight 0° plies give only 24 GPa in y. Check both inequalities before rounding.']],
    ),{count:['ply','plies','layer','layers']}),
    num(
      'For the selected count, what is the larger absolute relative discrepancy between observed and predicted directional slopes? Express it as a percentage of the corresponding prediction.',
      'Largest discrepancy',
      '%',
      150 / 38,
      0.0055,
      'Compute the held slope in each direction and compare to the model at the chosen count.',
      [
        t(
          'The held x increment is 25.5 MPa across 500 microstrain, giving 51 GPa. The y increment is 18.25 MPa, giving 36.5 GPa.',
        ),
        t('The relative misses are 1/52 = 1.92% and 1.5/38 = 3.95%. The larger is 3.95%.'),
      ],
      'The larger percentage comes from the less stiff direction even though both observations are close to the predictions.',
      [
        [
          150 / 36.5,
          'The specified denominator is the model prediction. The observed value belongs in the difference.',
        ],
      ],
    ),
    decide(
      'What should the panel screening record say?',
      [
        [
          'Six 0° plies plus four 90° plies pass the stiffness screen.',
          'Both measured slopes clear the lower limits with relative discrepancies under 5%. Strength and coupled response remain open.',
        ],
        [
          'The measured slopes determine the order of plies.',
          'The scalar sums depend on counts. They cannot distinguish mirrored stacks with identical counts but different layer order.',
        ],
        [
          'Use the all-0° panel for its higher modulus.',
          'The reference x modulus is high, but its y modulus of 10 GPa fails the transverse requirement.',
        ],
      ],
      0,
      'Check the two observed lower limits as well as the relative discrepancies. Separate the count from the order of plies.',
      [
        t(
          'The observed x and y margins are 1.0 and 1.5 GPa. The two-axis test passes at the reported conditions. Four 0° plies give only 36.5 GPa in x while eight give only 24 GPa in y.',
        ),
        t(
          'One possible stack has a half-stack of three 0° and two 90° plies mirrored about the center. The record cannot establish a particular bending stiffness or damage threshold.',
        ),
      ],
      'Swapping x and y would exchange the predicted responses and fail the larger x requirement.',
    ),
  ],
  report: assignment(
    'Challenge the narrow stiffness margins',
    'Suppose a later calibration assigns an additive bound of ±2 GPa to each fitted coupon modulus. Keep the original predictions fixed. Check whether the full observed intervals still satisfy the lower limits and the 5% discrepancy rule.',
    [
      'Record the predicted and observed modulus pairs.',
      'Give the worst lower values and largest relative discrepancies by direction.',
      'Recommend the next evidence needed before a stronger claim.',
    ],
    [
      t(
        'The predictions are 52 and 38 GPa. The observed values of 51 and 36.5 GPa now represent intervals from 49 to 53 and from 34.5 to 38.5 GPa.',
      ),
      t(
        'Both lower endpoints fall below their respective requirement. The largest possible misses are 3/52 = 5.77% and 3.5/38 = 9.21%. Neither direction is guaranteed to satisfy the discrepancy gate.',
      ),
      t(
        'Request a tighter calibration or further coupon evidence for both directions. Carry the actual layup order and lateral strain measurements into a coupled analysis before drawing conclusions about a complete panel.',
      ),
    ],
  ),
  readings: [
    reading(
      'DoITPoMS · Mechanics of Fibre-reinforced Composites',
      'https://www.doitpoms.ac.uk/tlplib/fibre_composites/index.php',
      'Trace how a common strain produces a sum of directional load contributions.',
    ),
    reading(
      'DoITPoMS · Introduction To Anisotropy',
      'https://www.doitpoms.ac.uk/tlplib/anisotropy/index.php',
      'Check why rotating the loading direction changes the observed stiffness.',
    ),
  ],
} satisfies Investigation
