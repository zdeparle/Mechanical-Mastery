import drawing from '../../figures/labs/graphics/06'
import {discrete,reported} from '../../discrete'
import type {Investigation} from '../types'
import {text as t,numerical as num,decide,assignment,reading} from '../../instruction'

export default {
  drawing,
  title:'Can these six bores and pins be released as interchangeable parts?',
  question:'A kit supplier proposes selecting one pin for each bore after inspection. Would a successful assembly of every kit also establish that a spare pin fits every bore?',
  predict:'Predict the two unfavorable pairings for minimum and maximum diametral clearance. Then consider which pairing should minimize the spread of clearances.',
  context:[
      t('The synthetic inspection record lists signed diameter deviations from 8.000 mm. Each row shows a bore and a separately numbered pin at intake. A pin can be reassigned exactly once. Assume round features, common temperature and no relevant form or alignment error.'),
      t('Diametral clearance is bore diameter minus pin diameter. Require 12 through 20 μm inclusive. Each diameter has an independent hard error bound of ±1.5 μm. Use the complete error interval for every decision, allowing the two errors to act in opposite directions.',String.raw`c=d_h-d_p,\qquad c_{\rm true}\in[c_{\rm read}-3,c_{\rm read}+3]\ \mathrm{\mu m}`),
    ],
  record:{
    title:'Incoming kit inspection',
    method:'Synthetic deviations were chosen to represent matched size classes delivered out of order. Use the printed values as reading centers and the stated error bound for each. Inspect all six pairs before evaluating an independent spare in the report.',
    columns:['Bore ID', 'Bore (μm)', 'Pin ID', 'Pin (μm)'],
    rows:[
      [1,20,101,20],
      [2,26,102,33],
      [3,31,103,4],
      [4,36,104,27],
      [5,43,105,10],
      [6,49,106,15],
    ]
  },
  tasks:[
    num('If any pin can be installed in any bore, what is the smallest possible true clearance across these inspected parts?',
      'Least possible clearance','μm',-16,0.01,
      'Find the smallest indicated bore and largest indicated pin across all rows, then apply both unfavorable errors.',[
      t('The smallest indicated bore is 20 μm above nominal and the largest pin is 33 μm above nominal.'),
      t('The indicated difference is −13 μm. Subtracting 3 μm gives a lower bound of −16 μm.'),
    ],'The negative sign means interference is possible even though every feature exceeds the shared nominal size.',[
      [-13,'This uses the extreme readings but leaves out both diameter error allowances.']
    ]),
    reported(num('How wide is the interval of indicated clearances that guarantees the full tolerance for a proposed pair?',
      'Eligible reading-band width','μm',2,0,
      'Move the lower decision threshold up by 3 μm and the upper threshold down by 3 μm.',[
      t('The indicated difference must be at least 15 μm and at most 17 μm.'),
      t('Subtracting the two decision limits gives a width of 2 μm.'),
    ],'An indicated difference of 16 μm leaves one micrometer of reserve at both tolerance boundaries.',[
      [8,'This is the drawing width before reserving any uncertainty margin.']
    ]), 'length limit'),
    discrete(num('How many complete kits can be guaranteed if you can reassign pins without duplication?',
      'Maximum guaranteed pair count','',6,0.01,
      'Sort pins by diameter independently of their intake rows, then test the resulting differences.',[
      t('The ascending pin deviations are 4, 10, 15, 20, 27 and 33 μm. Match them to ascending bores.'),
      t('All six resulting differences equal 16 μm. Their full error intervals are 13 to 19 μm, within the specified range.'),
    ],'A seventh pair would require another bore and pin. A feasible assignment using all six proves the maximum.',[
      [0,'None of the intake pairings clears the guarded band. The supplier can reorder the pins.']
    ]),{count:['kit','kits','pair','pairs','complete kit','complete kits','guaranteed pair','guaranteed pairs']}),
    decide('The six kits pass after selection. What can be claimed about service replacement?',[
      ['Match each replacement to its recorded mate.','Only a restricted subset of combinations has been shown to meet the clearance requirement.'],
      ['Approve any of the six pins for any of the bores.','The smallest bore paired with the largest pin can interfere.'],
      ['Use the pin nearest the mean size as a common spare.','A common replacement would need to satisfy incompatible clearance intervals at the two extreme bores.']
    ],0,
      'Compare the selected pairing with the extreme combinations in inventory.',[
      t('At the largest bore and smallest pin the indicated difference is 45 μm. It can reach 48 μm with error.'),
      t('The original inventory permits both excessive gap and interference. A selected assembly can work while arbitrary interchangeability fails.'),
    ],'A service instruction identifying a size class is part of this proposed assembly strategy.'),
  ],
  report:assignment('Specify a spare for bore five',
    'A replacement pin reads 25 μm above nominal with the same ±1.5 μm bound. Decide whether it can replace the matched pin in bore five. Record the six matched pin IDs in bore order.',
    ['Give the one-to-one assignment and the range of possible arbitrary pair clearances.', 'Derive the permitted replacement pin readings for bore five.', 'Evaluate the offered spare and identify which claim would require a change to the manufacturing limits.'],[
      t('The matched pin IDs are 103, 105, 106, 101, 104 and 102. Arbitrary combinations span potential clearances from −16 to 48 μm.'),
      t('Bore five reads 43 μm above nominal. A guaranteed indicated difference of 15 to 17 μm allows a pin reading between 26 and 28 μm above nominal.'),
      t('The 25 μm offer gives an indicated difference of 18 μm and true clearance from 15 to 21 μm. The upper limit cannot be guaranteed.'),
      t('To claim unrestricted interchangeability, bound both production diameter ranges so every extreme combination meets the drawing. A successful selected lot is insufficient evidence.'),
    ]),
  readings:[
    reading('Mechanical assembly · Limits and fits','https://www.tce.edu/sites/default/files/PDF/Mech-Assembly-Engineering.pdf#page=24','Examine how opposite diameter limits control minimum clearance and maximum interference.'),
  ]
} satisfies Investigation
