import drawing from '../../figures/labs/machine/03'
import type {Investigation} from '../types'
import {text as t,numerical as num,decide,assignment,reading} from '../../instruction'

export default {
  drawing,
  title:'Did a spring turn leave the active stack?',
  question:'A designer extrapolates the first few spring readings to size the drive for the full stroke. Can one spring rate explain the load record, or is there evidence of a change in active turns?',
  predict:'Predict what happens to spring rate if a closely wound turn touches its neighbor and stops contributing elastic travel. Would the spring force itself jump at first contact?',
  context:[
      t('The simulated compression spring has round wire of diameter d equal to 2.00 mm, outside diameter 22.00 mm and shear modulus G of 80,000 MPa. Let D be mean coil diameter and N the effective active turn count. Travel x begins at the preloaded installed position.'),
      t('For each linear region estimate rate k from changes in measured force and travel. The ideal close-coiled model relates effective count to compliance. At a transition assume force is continuous.',String.raw`k=\frac{\Delta F}{\Delta x}=\frac{Gd^4}{8D^3N}`),
      t('For a separate nominal stress screen use index C equal to D divided by d and the stated Wahl correction. This estimate has no allowance for local coil contact.',String.raw`\tau=\left(\frac{4C-1}{4C-4}+\frac{0.615}{C}\right)\frac{8FD}{\pi d^3}`),
    ],
  record:{
    title:'Installed compression record',
    method:'Synthetic forces follow a continuous piecewise-linear law at the listed travel points. Treat values as exact. Fit the first five rows, then test the remaining three against that initial fit before fitting a second slope.',
    columns:['Travel (mm)', 'Load (N)'],
    rows:[
      [0,12],
      [2,20],
      [4,28],
      [6,36],
      [8,44],
      [10,54],
      [12,64],
      [14,74],
    ]
  },
  tasks:[
    num('How many active turns are implied by the initial force increment through 8 mm?',
      'Initial active turns','active turns',5,0.01,
      'Use the increment above installed preload and subtract one wire diameter from outside diameter.',[
      t('The rise from 12 to 44 N across 8 mm gives 4 N/mm. The mean coil diameter is 20 mm.'),
      t('The geometry contributes 80,000 times 2 to the fourth power divided by eight times 20 cubed, or 20 N/mm. Dividing by the measured rate gives five active turns.'),
    ],'The inferred installed compression before this record begins is 12 divided by 4, or 3 mm under the initial law.',[
      [3.63636,'Dividing the total force at 8 mm by additional travel charges the preload to the new stroke.']
    ]),
    num('What effective active count follows from the slope between 8 and 14 mm?',
      'Late active turns','active turns',4,0.01,
      'Use the same material and mean diameter. Fit the late region without forcing it through the unloaded origin.',[
      t('A continuation of the initial line predicts 68 N at 14 mm. The recorded endpoint is 74 N.'),
      t('The late slope is 30 N divided by 6 mm, or 5 N/mm. The implied active count is four.'),
    ],'A 25 percent rate increase corresponds to reducing active count by 20 percent under this reciprocal law.',[
      [5,'The first five points fit that count, but the remaining force increments are larger.']
    ]),
    num('Using the largest recorded force, estimate peak corrected wire shear under the supplied convention.',
      'Maximum nominal shear','MPa',539.3294,0.15,
      'The change in active turns affects force at fixed travel. Use the measured force directly in the stress equation.',[
      t('Index C is 10, giving a correction factor of about 1.14483.'),
      t('The uncorrected shear at 74 N is about 471.10 MPa. Multiplying by the factor gives about 539.33 MPa.'),
    ],'Adding another direct shear term to this particular correction would count that effect twice.',[
      [495.6,'The extrapolated 68 N omits the measured late stiffness change.']
    ]),
    decide('A design note predicts compliance with a 500 MPa nominal screen over 14 mm. Which assessment follows?',[
      ['Approve because five initial readings fit exactly.','The extrapolated line underestimates final force by 6 N.'],
      ['Reject because final force implies excess stress.','The endpoint force implies nominal stress above 500 MPa. A shorter active wire length could account for the slope change. The readings do not locate a contact or a crack.'],
      ['The data prove a wire fracture at 8 mm.','A rise in stiffness does not establish a crack, and the count is inferred from a simplified model.']
    ],1,
      'Compare the fitted early line with the force actually reached at full travel.',[
      t('The initial extrapolation predicts about 495.6 MPa. The recorded peak exceeds the limit by about 39.3 MPa.'),
      t('Compare individual coil gaps with force at the transition. Also check the seating geometry and whether another part contacts the mechanism.'),
    ],'An effective integer turn loss is useful evidence for a hypothesis. Only a direct observation can locate the contact.'),
  ],
  report:assignment('Bound travel under the revised law',
    'A candidate stop can be positioned at 12 or 13 mm additional travel. Keep the exercise limit of 500 MPa and use piecewise-linear interpolation.',
    ['Find the largest force allowed by the nominal stress screen.', 'Locate the travel where it is reached and compare both stops.', 'Request a check independent of the wire-stress calculation.'],[
      t('The force corresponding to 500 MPa is about 68.604 N. The continuing late law is 44 N plus 5 N/mm for each millimeter beyond eight.'),
      t('The crossing occurs at about 12.921 mm. At 12 mm the force is 64 N and stress about 466.45 MPa. At 13 mm the 69 N force exceeds the model allowance.'),
      t('Only the 12 mm setting clears this screen. Verify remaining coil gaps, solid height and local contact stress separately before treating any setting as physically qualified.'),
    ]),
  readings:[
    reading('University of Washington ME 356, helical springs','https://faculty.washington.edu/vkumar/me356/helical_sp.pdf','Connect effective active wire length with the measured spring rate.'),
    reading('Fairfield University MEEG 3311, mechanical springs','https://www.faculty.fairfield.edu/wdornfeld/ME311/MEEG3311MachineDesignNotes10.pdf','Inspect which stress contributions are covered by the stated spring correction factor.'),
  ]
} satisfies Investigation
