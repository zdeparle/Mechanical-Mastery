import drawing from '../../figures/labs/vibrations/06'
import type {Investigation} from '../types'
import {text as t,numerical as num,decide,assignment,reading} from '../../instruction'

export default {
  drawing,
  title:'Can two rotor planes be balanced independently?',
  question:'A simulated rotor has two correction planes and two displacement probes. Does correcting each probe with its nearest plane eliminate the synchronous response at both ends?',
  predict:'Predict what a trial in the first plane should do to the distant probe if the two ends are truly independent. Decide whether amplitude alone can reveal the direction of a correction.',
  context:[
      t('All trials are numerical at one fixed speed with a common phase reference. Represent once-per-turn vibration by signed cosine and sine components. A trial entry gives a signed cosine-axis unbalance in g·mm. Every row starts from the same baseline rotor.'),
      t('Test whether the response changes caused by the two planes add linearly at each probe. In this dataset single-plane cosine trials leave both sine readings unchanged. Under a linear phase-invariant model the resulting real influence matrix H acts separately on cosine and sine correction vectors.',String.raw`\mathbf v_{\rm new}=\mathbf v_0+H\mathbf u,\qquad H_{ij}=\Delta v_i/\Delta u_j`),
      t('Treat these as ideal synthetic coordinates. A physical correction would need verified phase convention, speed dependence, trial uncertainty and an independent residual test.'),
    ],
  record:{
    title:'Synchronous probe components',
    method:'Synthetic probe displacements are in μm. Plane inputs are cosine components only, with no sine trial input. Use the first three rows to identify H. Check row four, then hold out the last row as an independent superposition test. Treat printed values as exact for the numerical screen.',
    columns:['Plane 1 (g·mm)', 'Plane 2 (g·mm)', 'A cos (μm)', 'A sin (μm)', 'B cos (μm)', 'B sin (μm)'],
    rows:[
      [0,0,8,1,7,-4],
      [2,0,12,1,9,-4],
      [0,2,10,1,11,-4],
      [-1,1,7,1,8,-4],
      [1,1,11.3,1.4,9.7,-3.6],
    ]
  },
  tasks:[
    num('What is the influence of plane one on the cosine displacement of probe B?',
      'Cross-influence','μm/(g·mm)',1,0.002,
      'Subtract B’s baseline component before dividing by the first-plane trial.',[
      t('The probe B cosine reading rises from 7 to 9 μm for a positive 2 g·mm input in plane one.'),
      t('The cross-influence is 2 divided by 2, or 1 μm per g·mm. The direct influence at A is twice as large.'),
    ],'The second-plane trial gives the reversed pair of responses. Off-diagonal coupling is substantial.',[
      [4.5,'This divides the full response by the trial input and retains the original unbalance.']
    ]),
    num('Solve for the signed plane-one cosine component that would cancel both baseline cosine readings under the fitted model.',
      'Plane-one cosine correction','g·mm',-3,0.01,
      'The two equations have right sides of −8 and −7 μm. Both corrections appear in both equations.',[
      t('The equations are twice the first input plus the second equal to −8, and the first plus twice the second equal to −7.'),
      t('Eliminating the second gives three times the first equal to −9. The required pair is −3 and −2 g·mm.'),
    ],'For the fourth row the predicted cosine response is 7 μm at A and 8 μm at B, matching the separate check.',[
      [-4,'This cancels A using its own plane while ignoring the second plane’s influence.'],
      [3,'This quantity would reproduce a positive contribution. The correction opposes it.']
    ]),
    num('Predict the final row’s complete A response and calculate the magnitude of measured minus predicted displacement in the cosine-sine plane.',
      'Final probe A residual magnitude','μm',0.5,0.002,
      'Use the row’s actual two trial inputs. Compare the two signed components separately before finding a magnitude.',[
      t('With both trial inputs equal to +1 g·mm the predicted A components are 11 and 1 μm.'),
      t('The actual components are 11.3 and 1.4 μm. The residual pair of 0.3 and 0.4 μm gives a 0.5 μm magnitude.'),
    ],'Probe B has the same residual magnitude with a negative cosine difference.',[
      [0.3,'This is only the cosine discrepancy.'],
      [0.7,'The two orthogonal errors combine by a square root of squared components.']
    ]),
    decide('Residual magnitude must be at most 0.40 μm at each independent check probe. What should the analyst do?',[
      ['Repeat the combined trial before accepting the correction model.','The final residual magnitude is 0.50 μm at both probes despite agreement in the earlier check.'],
      ['Accept on the ±0.40 μm component limits.','The acceptance region is circular in the component plane. Two in-range components can have excessive combined length.'],
      ['Ignore cross-coupling and correct the ends separately.','The single-plane trials directly establish nonzero cross-influence.']
    ],0,
      'Distinguish an algebraic cancellation on the fit from a successful independent prediction.',[
      t('The calibrated matrix solves its own equations exactly. That does not resolve the final superposition discrepancy.'),
      t('Repeat the baseline, phase reference and combined trial in simulation before claiming prediction accuracy. A speed or phase change could alter the apparent influence.'),
    ],'The record has no sine-axis trial, so extending the fitted gain to quadrature also remains a model assumption.'),
  ],
  report:assignment('Audit the proposed vector correction',
    'Complete the calculation for both quadratures even though release of the model is on hold. Compare the coupled solution with using only the diagonal influence on the cosine components.',
    ['Report signed cosine and sine corrections for both planes.', 'Calculate the predicted residual cosine components for independent diagonal corrections.', 'Propose a missing trial that would challenge the quadrature assumption.'],[
      t('The sine equations have right sides −1 and +4 μm. They give −2 and +3 g·mm. The combined correction vectors are (−3, −2) and (−2, +3) g·mm, respectively.'),
      t('Diagonal-only cosine corrections are −4 and −3.5 g·mm. Their cross-terms leave cosine responses of −3.5 and −4 μm at A and B.'),
      t('A numerical sine trial of +2 g·mm in plane one should add 4 and 2 μm to the two sine readings while leaving both cosine readings unchanged. Check that prediction independently.'),
    ]),
  readings:[
    reading('Texas A&M, rotor balancing tutorial','https://rotorlab.tamu.edu/me459/Rotor%20Balancing/2016%20TPS%20Tut%20ROTOR%20BALANCING%20Pavelek.pdf','Examine why balancing uses phase-referenced changes and an influence from each plane to each probe.'),
    reading('Michigan State ME 461, harmonically excited vibration','https://www.egr.msu.edu/classes/me461/feeny/forcedCompWfigs.pdf','Identify which components of a synchronous harmonic response require a common phase reference.'),
  ]
} satisfies Investigation
