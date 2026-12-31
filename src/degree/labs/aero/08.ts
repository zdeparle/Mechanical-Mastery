import drawing from '../../figures/labs/aero/08'
import type {Investigation} from '../types'
import {text as t,numerical as num,decide,assignment,reading} from '../../instruction'

export default {
  drawing,
  title:'Where does a plate stop following the laminar drag law?',
  question:'Two simulated runs use the same flat plate. One includes a disturbance to the approaching flow. A large shear force on the first strip looks suspicious. Does it identify where the two runs begin to differ?',
  predict:'Predict how much of the total laminar drag accumulates over the first half of a plate when local wall shear decreases with the inverse square root of distance.',
  context:[
      t('Use a representative 0.200 m wide strip along one face of a long-span plate. The leading edge is at x = 0. Speed is 10.0 m/s, density 1.20 kg/m³ and kinematic viscosity 1.50 × 10⁻⁵ m²/s. Assume zero streamwise pressure gradient. Ignore side edges and pressure drag.'),
      t('For a smooth plate with an attached laminar boundary layer, use the supplied local skin-friction coefficient at positive x. The dynamic pressure q is one half of density times speed squared. Integrate the shear from each strip’s start to end to predict force.',String.raw`Re_x=\frac{Ux}{\nu},\qquad c_f(x)=\frac{\tau_w(x)}{q}=\frac{0.664}{\sqrt{Re_x}},\qquad D_{ab}=w q\int_a^b c_f(x)\,dx`),
      t('Here w denotes the sampled width. The local ideal formula diverges at the leading edge but its integral is finite. Report the mean coefficient over a length using total drag divided by q times the sampled area.'),
    ],
  record:{
    title:'Integrated shear force on successive strips',
    method:'Synthetic run A follows the integrated laminar law. Run B changes the downstream shear history. Treat each recorded force as having a total bound of ±0.03 mN including rounding. Use A and the first three B strips as checks before evaluating the last three B strips.',
    columns:['Start (m)', 'End (m)', 'A (mN)', 'B (mN)'],
    rows:[
      [0,0.1,6.17,6.17],
      [0.1,0.2,2.56,2.56],
      [0.2,0.3,1.96,1.96],
      [0.3,0.4,1.65,4.8],
      [0.4,0.5,1.46,5.4],
      [0.5,0.6,1.32,5.3],
    ]
  },
  tasks:[
    num('Integrate the local law from the leading edge to 0.30 m. What force should the first three strips contribute together under the laminar model?',
      'Laminar first-half force','mN',10.690194,0.01,
      'The integral of one over the square root of x is twice the square root of x. Keep the sampled width in the force calculation.',[
      t('For an interval starting at zero the drag is 1.328 times q times width times the square root of νx/U. The dynamic pressure is 60 Pa.'),
      t('At x of 0.30 m the prediction is 0.0106902 N or about 10.690 mN. Both measured sums are 6.17 + 2.56 + 1.96 = 10.69 mN.'),
    ],'The first half contributes the square root of one half, about 70.71 percent, of the full laminar drag.',[
      [5.3451,'This applies the local coefficient at 0.30 m to the entire first half. The upstream shear is larger.'],
      [7.5591,'The first half of the length carries more than half the laminar drag. Use the square-root dependence.']
    ]),
    num('Find the mean skin-friction coefficient of the final strip in run B.',
      'Last-strip mean coefficient','',0.004416667,0.000004,
      'Use the difference of the two recorded strip coordinates to get its length. Convert millinewtons to newtons.',[
      t('The final strip spans 0.50 to 0.60 m, so the sampled area is 0.020 m². Its reference force is 60 times 0.020 = 1.20 N.'),
      t('Dividing 0.00530 N by 1.20 N gives a mean coefficient of about 0.004417.'),
    ],'The corresponding strip in A gives 0.00110. Comparing equal-area integrals avoids treating either observation as a point value.',[
      [0.001049876,'This is the laminar local prediction at the trailing station. Use the observed force integrated over the final strip.'],
      [0.0036375,'This is the mean over the entire disturbed plate. Use only the final strip’s force and area.']
    ]),
    num('By what percentage does total one-face shear drag in B exceed A, using the displayed values?',
      'Added plate drag','%',73.214286,0.03,
      'Sum all six forces for each run. Use A as the reference and keep the unchanged upstream strips.',[
      t('The A total is 15.12 mN, close to the full laminar prediction of 15.118 mN. The B total is 26.19 mN.'),
      t('The added 11.07 mN divided by 15.12 mN gives about 73.21 percent.'),
    ],'Every bit of the displayed excess occurs downstream of 0.30 m, even though the leading strip has the highest individual force in both records.',[
      [173.21429,'This is total B drag as a percentage of A. Subtract the baseline contribution to obtain the increase.'],
      [42.26804,'The requested percentage uses the smooth run in the denominator. Keep the reference fixed.']
    ]),
    decide('Mark the first strip whose B minus A excess exceeds 0.20 mN even after adverse force errors. What location and interpretation should be reported?',[
      ['Investigate a change in boundary layer over 0.30 to 0.40 m.','The displayed excess is 3.15 mN. Its lower bound of 3.09 mN still exceeds the threshold.'],
      ['Start with the leading strip for its largest absolute force.','The smooth model predicts high shear near the leading edge and the two leading observations agree.'],
      ['Record an exact transition point at x = 0.300 m.','The interval contains an integrated force. The data cannot distinguish a sharp transition there from a gradual departure.']
    ],0,
      'Allow the two strip force readings to move in opposite directions. A strip average cannot locate an exact transition point.',[
      t('The first three displayed differences vanish. Their largest possible magnitudes are 0.06 mN. The fourth through sixth differences all clear the rule.'),
      t('The onset of higher shear is consistent with transition, but disturbed pressure, roughness or an instrument artifact could also alter a measured force.'),
    ],'A finer traverse with independent velocity fluctuations could help distinguish transition from another cause.'),
  ],
  report:assignment('Set a bound on the added force',
    'A sensor study can tolerate at most 10.5 mN of added drag. Use the full error bounds on every strip to decide whether run B can meet this limit. Then design a more localized follow-up.',
    ['Bound the two integrated drag totals.', 'Bound their difference and apply the limit.', 'Choose where to refine the spatial sampling.'],[
      t('Six force readings in each run allow a worst-case total error of 6 times 0.03 = 0.18 mN. Run A spans 14.94 to 15.30 mN and run B spans 26.01 to 26.37 mN.'),
      t('The difference therefore spans 10.71 to 11.43 mN. Even the smallest increase exceeds the 10.5 mN allowance.'),
      t('Subdivide the region from 0.20 to 0.40 m to span both sides of the first departure. Preserve force resolution relative to the shorter strips and compare with local velocity data.'),
    ]),
  readings:[
    reading('Purdue ME 308, Laminar Boundary Layers','https://engineering.purdue.edu/~wassgren/teaching/ME30800/NotesAndReading/BoundaryLayer_LaminarBL_LectureNotes.pdf#page=2','Distinguish the local Blasius shear expression from the result of integrating along a plate.'),
    reading('University of Iowa, Turbulent Boundary Layers','https://stern.lab.uiowa.edu/sites/stern.lab.uiowa.edu/files/2025-02/Turbulent_BL_12-02-2015.pdf#page=2','Compare a fully turbulent boundary layer with a plate on which a laminar region precedes transition.'),
  ]
} satisfies Investigation
