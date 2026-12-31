import drawing from '../../figures/labs/thermo/05'
import type {Investigation} from '../types'
import {text as t,numerical as num,decide,assignment,reading} from '../../instruction'

export default {
  drawing,
  title:'Can a closed work loop hide a missing pressure reference?',
  question:'A piston simulation exports pressure without its absolute reference. The full-cycle heat and work agree anyway. Can one branch recover the missing pressure and test the other branch independently?',
  predict:'Predict the effect of adding a constant pressure to every sample on expansion work, compression work and net cycle work.',
  context:[
      t('The system is a fixed mass of monatomic ideal gas. Each numbered state is connected to the next by a straight, quasistatic path in pressure and volume. Take heat into the gas and boundary work by the gas as positive. Neglect all other energy transfers and changes in bulk motion and elevation.'),
      t('The logged pressure p is relative to one unknown constant reference b. Absolute pressure is p + b. A kilopascal times a liter equals a joule. Use signed changes in volume, including zero on the constant-volume legs.',String.raw`W=\sum_i\left(\frac{p_i+p_{i+1}}{2}+b\right)(V_{i+1}-V_i)`),
      t('For this gas, internal energy changes with absolute pressure times volume as shown. The last column is accumulated net heat since state 0. Subtract two entries for a branch heat.',String.raw`\Delta U=\frac32\Delta[(p+b)V],\qquad Q=\Delta U+W`),
    ],
  record:{
    title:'A complete indicator cycle and its heat ledger',
    method:'Synthetic states follow a prescribed polygonal path. An ideal-gas balance generated the cumulative heat and a reference pressure was removed from the log. Treat displayed values as exact. Estimate the reference from states 0 through 3 and test it on the return.',
    columns:['State', 'V (L)', 'p (kPa)', 'Heat (J)'],
    rows:[
      [0,1,150,0],
      [1,1.5,160,337.5],
      [2,2.5,120,817.5],
      [3,3,100,997.5],
      [4,3,80,907.5],
      [5,2,90,482.5],
      [6,1.5,110,285],
      [7,1,120,35],
      [8,1,150,80],
    ]
  },
  tasks:[
    num('From state 0 through 3, integrate only the logged pressure against volume. What value would be mistaken for absolute expansion work?',
      'Expansion integral before correction','J',272.5,0.05,
      'The volume intervals differ. Multiply each segment’s average pressure by its own volume change.',[
      t('The first segment gives 155 times 0.5 = 77.5 J. The next gives 140 times 1.0 = 140 J.'),
      t('The last gives 110 times 0.5 = 55 J, for a total of 272.5 J.'),
    ],'The omitted reference contributes b times 2 L. This integral alone cannot determine b.',[
      [250,'This uses one straight chord between the start and end pressures. The supplied path bends twice.'],
      [472.5,'That includes the absolute reference. First isolate the contribution from the recorded channel.']
    ]),
    num('Use the recorded heat into state 3 and the gas energy relation to infer b.',
      'Pressure reference','kPa',100,0.05,
      'The pressure reference changes both the work and the internal energy change. Collect both terms multiplying b.',[
      t('The logged pressure-volume products at states 0 and 3 are 150 and 300 J. Their contribution to the internal energy change is 225 J.'),
      t('With the reference included, heat is 225 + 3b + 272.5 + 2b in joules with b in kPa. Equating it to 997.5 J gives b = 100 kPa.'),
    ],'Corrected work is 472.5 J and corrected internal energy change is 525 J. Their sum reproduces the expansion heat.',[
      [250,'This assigns the entire missing heat to work. Internal energy also uses absolute pressure.'],
      [166.66667,'This attributes the difference only to internal energy. The work includes the pressure reference too.']
    ]),
    num('Complete the signed integral back to state 8. What net work does the gas deliver over one cycle?',
      'Net cycle work','J',80,0.05,
      'The constant-volume segments carry no boundary work. Include the corrected compression pressures.',[
      t('The return work contributions are −185, −100 and −107.5 J. Total compression work is −392.5 J.'),
      t('Adding 472.5 J of expansion gives 80 J of net work. The cumulative heat also ends at 80 J.'),
    ],'Each pressure offset contribution is b times a volume change. The sum vanishes over a closed cycle, so integrating the raw values also gives 80 J.',[
      [-80,'The expansion branch lies above the return branch. The gas delivers positive net work.'],
      [865,'This adds the magnitudes of expansion and compression work. Integration follows the direction of travel.']
    ]),
    decide('A reviewer says that matching full-cycle heat and work verifies the absolute pressure channel. Which check actually tests the recovered reference on unused data?',[
      ['Predict heat from state 4 to state 7 using absolute pressures.','This interval has a nonzero volume change and an independently withheld heat difference.'],
      ['Use only the complete cycle balance.','The pressure correction cancels from net work and the gas returns to its initial state.'],
      ['Use just the constant-volume step from state 7 to state 8.','At equal volume, a constant pressure offset cancels from the change in internal energy as well.']
    ],0,
      'Find a return segment with different endpoint volumes. A constant offset drops out whenever the volumes agree.',[
      t('Between states 4 and 7, absolute pressure-volume products fall from 540 to 220 J. The change in internal energy is −480 J.'),
      t('Adding compression work gives −872.5 J, matching 35 − 907.5 J in the ledger. Using the logged channel alone would miss by 500 J.'),
    ],'The match supports a constant reference within this synthetic model. It does not verify the temperature dependence of a real gas.'),
  ],
  report:assignment('Find a differential pressure drift',
    'Suppose a recording fault adds 4 kPa to each pressure from state 4 through 7 only. All physical states and the independent heat ledger remain unchanged. The analyst still applies the fitted reference. Flag the run if the magnitude of cycle work minus heat exceeds 3 J.',
    ['Predict the change in signed work.', 'Apply the heat comparison.', 'Explain why the drift is visible while a common offset is hidden.'],[
      t('The affected volume-changing segments are all on the return branch. The total volume change there is −2 L. The two adjacent constant-volume legs contribute zero work.'),
      t('The spurious work is 4 kPa times −2 L = −8 J. Estimated net work becomes 72 J, missing the heat ledger by 8 J. Flag the run.'),
      t('A common offset would add equal and opposite expansion and compression contributions. Repeat the comparison with an independent pressure reference on both branches before assigning the discrepancy to any one instrument.'),
    ]),
  readings:[
    reading('Engineering thermodynamics · 4.3 Work','https://pressbooks.bccampus.ca/thermo1/chapter/4-3-work/','Follow boundary work as a signed pressure integral for a prescribed quasistatic path.'),
    reading('Engineering thermodynamics · 4.4 The first law of thermodynamics for closed systems','https://pressbooks.bccampus.ca/thermo1/chapter/4-5-the-first-law-for-closed-system/','Check the closed-system first law and the special simplification over a complete cycle.'),
  ]
} satisfies Investigation
