import drawing from '../../figures/labs/statics/03'
import type {Investigation} from '../types'
import {text as t,numerical as num,decide,assignment,reading} from '../../instruction'

export default {
  drawing,
  title:'Can a single vertical ram reproduce this load?',
  question:'A test fixture combines four vertical contacts with two opposed lateral pads. Would one movable vertical ram reproduce the complete external loading on a rigid plate?',
  predict:'Predict which component of moment a vertical force can never produce, even when its application point moves anywhere in the plate.',
  context:[
      t('Use a right-handed frame in the plate with positive z upward. Each contact lies at z equal to zero. The listed forces act on the plate. Positive moments follow the right-hand rule. Sum the forces and the moments about the stated origin independently.'),
      t('A candidate downward ram has force magnitude W. Its first two moment components determine its x and y coordinates. A force pair with zero resultant may leave a remaining couple.',String.raw`\mathbf M_O=\sum_i\mathbf r_i\times\mathbf F_i,\qquad (x,y,0)\times(0,0,-W)=(-yW,xW,0)`),
    ],
  record:{
    title:'Contact loads in the plate plane',
    method:'This synthetic record combines exact vertical point loads and a balanced pair of in-plane forces. Use all six contacts. Positions are in millimeters, so divide moment sums in N·mm by 1,000 for N·m.',
    columns:['x (mm)', 'y (mm)', 'Fx (N)', 'Fy (N)', 'Fz (N)'],
    rows:[
      [0,0,0,0,-60],
      [120,0,0,0,-40],
      [0,60,0,0,-30],
      [80,60,0,0,-20],
      [0,25,40,0,0],
      [0,-25,-40,0,0],
    ]
  },
  tasks:[
    num('What is the x component of the total moment about the origin?',
      'Signed moment about x','N·m',-3,0.002,
      'With every z coordinate zero, only y times vertical force survives in this component.',[
      t('Two downward contacts act at y equal to 60 mm and carry a combined 50 N.'),
      t('Their x moment is −3,000 N·mm, or −3.00 N·m. The lateral pair contributes no x moment.'),
    ],'A 150 N downward resultant would need a positive y offset of 20 mm to reproduce this component.',[
      [3,'A downward force on the positive y side gives a negative x moment.']
    ]),
    num('What x coordinate of a vertical ram with the correct resultant force reproduces the y component of moment?',
      'Required ram x','mm',42.66667,0.005,
      'Sum negative x times Fz, then divide by the full downward force magnitude.',[
      t('Vertical forces sum to −150 N. The lateral forces cancel in the force sum.'),
      t('The y moment is 120 times 40 plus 80 times 20, or 6,400 N·mm. The required x coordinate is 6,400 divided by 150, or 42.667 mm.'),
    ],'The coordinate lies within the range of the four downward load points, as their force-weighted mean should.',[
      [64,'The loads at x equal to zero still contribute to the total vertical force.']
    ]),
    num('After matching the total force and the x and y moments, what signed z moment remains from the original system?',
      'Unmatched z moment','N·m',-2,0.002,
      'Each lateral force contributes negative y times Fx for the specified locations.',[
      t('At positive 25 mm the positive 40 N force contributes −1,000 N·mm. The opposite 40 N force at negative 25 mm also contributes −1,000 N·mm.'),
      t('The pair leaves −2 N·m about z. A downward ram contributes zero about that axis.'),
    ],'The force magnitude of 40 N times the 50 mm separation gives the same couple magnitude.',[
      [0,'The equal and opposite lateral forces cancel in force but have different lines of action.'],
      [-1,'Both lateral contributions have the same moment sense.']
    ]),
    decide('What minimum addition to the proposed vertical loading would reproduce the external force and moment system?',[
      ['A larger downward force on the same line.','This changes the resultant and still creates no z moment.'],
      ['A vertical offset of the ram attachment along its own line.','Sliding a force along its line leaves its moment unchanged.'],
      ['A pure couple about negative z of the missing magnitude.','A couple restores the axial moment without changing any resultant force.']
    ],2,
      'A rigid-body replacement must match the complete resultant and moment about one common point.',[
      t('The ram at the calculated coordinates matches every required component except the z moment.'),
      t('A balanced horizontal pair with a suitable spacing can supply the missing couple. The resulting external system is statically equivalent for a rigid plate.'),
    ],'Local bearing stress and plate flexure still depend on which contacts carry the load.'),
  ],
  report:assignment('Design a force-pair specification',
    'Retain the ram proposal but allow two additional opposite x-directed forces at y equal to +40 and −40 mm. Specify the forces and verify equivalence about a second origin located at (20, 10, 0) mm.',
    ['Give ram coordinates and signed pad forces.', 'Translate the resultant moment to the second origin.', 'Name one measurement for which rigid-body equivalence is inadequate.'],[
      t('Use a downward 150 N ram at x about 42.667 mm and y 20 mm. Add positive 25 N along x at y of +40 mm and negative 25 N at y of −40 mm. The pair supplies −2 N·m about z.'),
      t('Relative to the new origin the ram offsets are about 22.667 and 10 mm. The moment vector in N·m becomes (−1.5, 3.4, −2). Summing the six shifted contact moments gives the same result.'),
      t('The reduced contact count may concentrate pressure under the ram. Check contact area and deformation before using this fixture to study local indentation.'),
    ]),
  readings:[
    reading('Engineering Statics, 4.5, Couples','https://engineeringstatics.org/Chapter_04-couples.html','Trace how the two moments of a force couple add when the force vectors cancel.'),
    reading('Engineering Statics, 4.7, Statically Equivalent Systems','https://engineeringstatics.org/statically-equivalent-systems.html','Identify which resultant components must agree for rigid-body equivalence.'),
  ]
} satisfies Investigation
