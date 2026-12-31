import drawing from '../../figures/labs/fea/13'
import type {Investigation} from '../types'
import {text as t,numerical as num,decide,assignment,reading} from '../../instruction'

export default {
  drawing,
  title:'Did the solver follow the loaded branch?',
  question:'Several nonlinear solve attempts at the same applied force report a tiny final displacement change. Which candidates represent stable force-controlled equilibria, and which one follows the original unloaded branch?',
  predict:'Imagine a force-displacement curve with two positive-slope branches and a negative-slope middle segment. Predict whether a zero force residual alone establishes stability.',
  context:[
      t('A one-coordinate elastic element has displacement x in mm and normalized coordinate u equal to x divided by 10 mm. Its internal resisting force is 1,000 times the cubic shown below, in newtons. A dead load of 192 N acts toward increasing x. Use internal minus external force for the residual.',String.raw`R=1000u(1-u)(2-u)-192,\qquad K_t=\frac{dR}{dx}=100(3u^2-6u+2)\ \mathrm{N/mm}`),
      t('Under this force-controlled conservative model positive tangent stiffness at a root gives a local potential minimum. For a quasi-static path starting at u equal to zero, the first limit point occurs where the positive tangent first vanishes. Assume no external disturbance can trigger a jump before that point.'),
    ],
  record:{
    title:'Final states from independent nonlinear solves',
    method:'Synthetic terminal iterates were selected near different branches of the stated cubic. Last step magnitudes represent a solver with variable step damping. Use the printed coordinates as exact candidates. Require a step at most 1 μm, residual magnitude at most 0.50 N and positive tangent for a local stability screen.',
    columns:['Run ID', 'x (mm)', 'Last step (μm)'],
    rows:[
      [1,1,0.2],
      [2,1.15,0.5],
      [3,8,0.2],
      [4,8.2,0.3],
      [5,20.85,0.8],
      [6,21,0.2],
    ]
  },
  tasks:[
    num('Compute all six force residuals. Which absolute magnitude is largest despite the small last steps?',
      'Largest residual magnitude','N',39,0.02,
      'Convert every displacement to the dimensionless coordinate before evaluating the cubic.',[
      t('The residuals in order are approximately −21.000, −0.154, 0, −17.832, +0.289 and +39.000 N.'),
      t('Run six has the largest magnitude even though its last change is only 0.2 μm.'),
    ],'All six last steps satisfy their own limit. A step-only convergence test would miss three substantial force imbalances.',[
      [21,'That is the magnitude of the first residual. The highest displacement lies on a steeper branch.']
    ]),
    num('Among candidates satisfying the force residual limit, find the smallest signed tangent stiffness.',
      'Least tangent at a force-balanced candidate','N/mm',-88,0.05,
      'Keep only runs two, three and five, then differentiate with respect to x in millimeters.',[
      t('The three accepted coordinates correspond to u of 0.115, 0.800 and 2.085.'),
      t('Their tangent stiffnesses are about +134.97, −88.00 and +253.17 N/mm. Run three gives the minimum.'),
    ],'At the exact middle root a small positive displacement makes internal resistance smaller than the applied load, encouraging further displacement.',[
      [-880,'This slope is per unit of normalized u. A unit change of u spans ten millimeters.']
    ]),
    num('Calculate the first positive displacement where the unloaded branch loses positive tangent stiffness.',
      'First limit-point displacement','mm',4.226497,0.002,
      'Solve the tangent quadratic and choose the smaller of its two positive roots.',[
      t('Set the tangent to zero and complete the square to obtain (u − 1)² = 1⁄3.'),
      t('The smaller root is one minus the reciprocal square root of three. Multiplying by 10 mm gives 4.2265 mm.'),
    ],'The resisting force there is about 384.90 N, above the 192 N test load.',[
      [15.7735,'This is the second crossing. The initial path has already reached a limit at the smaller displacement.']
    ]),
    decide('Which candidate should represent an undisturbed slow loading from zero to 192 N?',[
      ['Run three, because its residual is exactly zero.','This equilibrium has negative tangent under the specified dead load.'],
      ['Run two, on the original stable branch.','Its displacement remains below the first limit point at a load that can be reached continuously.'],
      ['Run five, because its tangent is largest.','It lies on a different stable branch. A local tangent alone provides no transition history.']
    ],1,
      'Check residual, local stability and continuity with the initial state as three separate conditions.',[
      t('Runs two and five are close to separate locally stable roots. Only run two stays on the branch connected to zero before its first fold.'),
      t('Selecting the largest displacement or the smallest residual ignores the physical loading history.'),
    ],'Under imposed displacement a controller could visit the negative tangent section. The force-controlled stability conclusion would need revision.'),
  ],
  report:assignment('Inspect energy and path history',
    'Integrate the resisting force minus the dead load to obtain potential relative to x equal to zero. Compare the energies of runs two, three and five under the supplied test load. Use a path-based selection for the requested response.',
    ['Give the potential as a function of normalized displacement.', 'Compare the three candidate values and the barrier from run two to run three.', 'Specify what a continuation log must contain to demonstrate branch tracking.'],[
      t('In joules the potential is ten times the quantity u to the fourth over four minus u cubed plus u squared minus 0.192u. The factor ten converts 1,000 N acting through 10 mm to joules.'),
      t('The candidate values are about −0.1033, +0.7680 and −3.9247 J. The barrier from the near minimum to the intermediate maximum is about 0.8713 J.'),
      t('The high-displacement branch has lower potential but is separated by a barrier. A slow undisturbed load path can remain in the first local minimum. Retain each load step, initial guess, accepted coordinate, residual and tangent sign.'),
    ]),
  readings:[
    reading('MIT 2.092, nonlinear solid mechanics','https://ocw.mit.edu/courses/2-092-finite-element-analysis-of-solids-and-fluids-i-fall-2009/resources/mit2_092f09_lec10/','Relate equilibrium iterations to tangent stiffness and the assumed history of loading.'),
  ]
} satisfies Investigation
