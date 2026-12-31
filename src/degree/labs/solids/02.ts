import drawing from '../../figures/labs/solids/02'
import {reported} from '../../discrete'
import type {Investigation} from '../types'
import {text as t,numerical as num,decide,assignment,reading} from '../../instruction'

export default {
  drawing,
  title:'Which strain gauge is telling the truth?',
  question:'Two longitudinal gauges on opposite faces of a tensile coupon report different strains. Can a single elastic modulus explain the data before and after reseating?',
  predict:'Predict what happens to the mean and half difference of two opposite-face readings when a small bending contribution reverses under the same tensile load.',
  context:[
      t('The simulated coupon has area 200 mm². Axial load is positive in tension. For this test assume a linear variation of longitudinal strain across the thickness, with gauges equally far from the center. A transverse gauge at mid-thickness senses the uniform uniaxial response there.'),
      t('Subtract the zero-load reading of each channel before combining. Write a and b for corrected longitudinal strains and c for corrected transverse strain. Under the stated symmetry the mean isolates axial strain while the half difference measures the signed bending strain at face A.',String.raw`\varepsilon_0=(a+b)/2,\qquad \varepsilon_b=(a-b)/2,\qquad E=\frac{P}{A\varepsilon_0},\quad \nu=-c/\varepsilon_0`),
    ],
  record:{
    title:'Strains across two grip alignments',
    method:'Synthetic readings combine axial strain, an antisymmetric component and constant channel zeros. Values are rounded to whole microstrain and treated as exact for this comparison. Fit alignment 1, including its zero reading. Keep alignment 2 as a check without changing those channel zeros.',
    columns:['Setup ID', 'Load (kN)', 'A (με)', 'B (με)', 'Cross (με)'],
    rows:[
      [1,0,10,-6,4],
      [1,2,70,34,-11],
      [1,4,130,74,-26],
      [1,6,190,114,-41],
      [1,8,250,154,-56],
      [2,6,130,174,-41],
      [2,8,170,234,-56],
    ]
  },
  tasks:[
    num('Estimate E from the change in corrected mean strain between 2 and 8 kN in the first setup.',
      'Axial modulus','GPa',200,0.1,
      'Convert the load difference to nominal stress and use both faces in the strain difference.',[
      t('The tensile stress rises by 6,000 N divided by 200 mm², or 30 MPa.'),
      t('Corrected means rise from 50 to 200 με. Dividing 30 MPa by 0.000150 gives 200,000 MPa, or 200 GPa.'),
    ],'At 4 kN this modulus independently predicts 100 με, matching the corrected average.',[
      [166.66667,'This slope comes from face A alone and includes its positive bending contribution.'],
      [250,'This uses only face B, where the bending contribution reduces tensile strain.']
    ]),
    num('Infer the positive Poisson ratio from the corrected transverse and mean longitudinal strains at 6 kN in setup 1.',
      'Poisson ratio','',0.3,0.001,
      'Subtract the transverse zero as well as both longitudinal zeros.',[
      t('At 6 kN corrected opposite-face strains are 180 and 120 με, so their mean is 150 με.'),
      t('The corrected transverse strain is −41 minus 4, or −45 με. Its negative ratio to 150 is 0.30.'),
    ],'The same ratio follows from −60 με and 200 με at 8 kN.',[
      [-0.3,'The transverse strain is negative in tension. The definition includes a minus sign.']
    ]),
    reported(num('At 8 kN how much does the signed bending strain at A change, setup 2 minus setup 1?',
      'Bending change at face A','με',-80,0.1,
      'The half difference changes sign when the stronger longitudinal reading moves to the opposite face.',[
      t('Setup 1 has corrected strains 240 and 160 με, so bending contributes +40 με at A.'),
      t('Setup 2 has 160 and 240 με, giving −40 με at A. The change is −80 με.'),
    ],'Both means remain 200 με. The two alignments give the same estimated uniform axial strain at this force.',[
      [-40,'This is the second bending component before subtracting the first.']
    ]),'length ratio'),
    decide('At each nonzero load, the magnitude of the bending strain at either face must be at most 10 percent of the mean axial strain. Which disposition follows?',[
      ['Accept setup 2 because A reads less after reseating.','That face reads less because the sign reverses. The magnitude remains large.'],
      ['Reject the elastic modulus because the two face slopes differ.','The prescribed opposing-face model explains unequal slopes with the same axial modulus.'],
      ['Reject both for excessive face bending.','The average remains consistent while the bending component reaches 20 percent of the mean.']
    ],2,
      'Compute the relative contribution at paired loads in both setups.',[
      t('At 6 kN each setup has an absolute bending component of 30 με on a 150 με mean. At 8 kN the ratio is 40 over 200.'),
      t('Every nonzero record gives the same 20 percent magnitude in this model, twice the permissible contribution.'),
    ],'The reversal is diagnostic. A nominally linear single-gauge curve alone would not reveal it.'),
  ],
  report:assignment('Specify an alignment check',
    'Use the first setup to predict mean longitudinal strain and transverse strain in the second. Evaluate the proposed alternative of using only face A for future modulus tests.',
    ['Give two held-out prediction pairs and their residuals.', 'Calculate the apparent modulus from A alone for both alignments.', 'Define a pretest rejection rule at 8 kN that would enforce the bending criterion.'],[
      t('The 6 and 8 kN predictions are respectively (150, −45) and (200, −60) με. All four corrected residuals are zero at displayed precision.'),
      t('At 8 kN the stress is 40 MPa. Dividing by the single-face strains gives about 166.7 GPa in setup 1 and 250 GPa in setup 2.'),
      t('Require half of the absolute corrected face difference to stay within 20 με when the corrected mean is 200 με. In these records the full difference is 80 με against a 40 με allowance. Retest after alignment.'),
    ]),
  readings:[
    reading('University of Illinois, strain measurement','https://mechref.engr.illinois.edu/sol/strain.html','Identify how gauge direction and location affect an inferred strain.'),
    reading('MIT 3.11, constitutive relations','https://ocw.mit.edu/courses/3-11-mechanics-of-materials-fall-1999/resources/mit3_11f99_const/','Check the uniaxial relation between transverse contraction and the imposed tensile stress.'),
  ]
} satisfies Investigation
