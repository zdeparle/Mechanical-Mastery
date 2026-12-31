import drawing from '../../figures/labs/fea/03'
import type {Investigation} from '../types'
import {text as t,numerical as num,decide,assignment,reading} from '../../instruction'

export default {
  drawing,
  title:'Can a balanced axial model fail virtual work?',
  question:'A finite-element result satisfies the global support reaction check. Is its displacement vector an equilibrium solution of the listed nodal loads?',
  predict:'Predict what happens to a global force sum if two equal and opposite load errors occur at different free nodes. Choose a virtual motion that could reveal them.',
  context:[
      t('A straight six-node axial bar uses five linear elements joining each adjacent node. The left node is fixed at zero displacement and all other nodes are free. Every element has axial rigidity EA of 20,000 kN. Take rightward forces and displacements as positive. There are no element body loads or initial strains.'),
      t('An element with end displacements uᵢ and uⱼ has tensile force N. It contributes negative N at its left node and positive N at its right node to the internal force vector. Sum contributions at shared nodes before subtracting applied forces.',String.raw`N=EA\frac{u_j-u_i}{x_j-x_i},\qquad \mathbf r=\mathbf f_{\rm int}-\mathbf f_{\rm ext}`),
      t('At equilibrium the free residuals vanish. A residual at a fixed node gives its reaction. For any compatible virtual displacement, the dot product of that displacement and the residual must vanish. One kN·mm equals one joule.'),
    ],
  record:{
    title:'Axial solver export and independent load list',
    method:'Synthetic exact displacements are continuous at all six nodes. The load column is an independently specified external load list that may differ from the solver input. No support reaction is included there. Use all five elements in the reconstruction.',
    columns:['Node ID', 'x (mm)', 'u (mm)', 'External (kN)'],
    rows:[
      [1,0,0,0],
      [2,100,0.05,0],
      [3,220,0.11,-8],
      [4,300,0.19,10],
      [5,500,0.29,-12],
      [6,600,0.39,20],
    ]
  },
  tasks:[
    num('Find N in the element joining nodes three and four.',
      'Third element tension','kN',20,0.01,
      'Use the actual distance between these nodes, since the mesh is nonuniform.',[
      t('The displacement difference is 0.19 minus 0.11, or 0.08 mm. The element length is 300 minus 220, or 80 mm.'),
      t('The axial strain is 0.001. Multiplying by 20,000 kN gives 20 kN tension.'),
    ],'The shorter element carries twice the tension of the preceding element despite a similar displacement increment.',[
      [16,'A 100 mm element length would give this result. These nodes are closer together.']
    ]),
    num('Assemble the internal contributions from both elements meeting node three. What is the residual there?',
      'Signed residual at node three','kN',-2,0.002,
      'The incoming element contributes its right-end force and the outgoing element contributes its left-end force.',[
      t('The second element extends 0.06 mm over 120 mm for 10 kN of tension. The third element carries 20 kN.'),
      t('The assembled internal force is 10 minus 20, or −10 kN. Subtracting the −8 kN external force gives −2 kN.'),
    ],'A fixed-support reaction cannot absorb a nonzero residual on an independently free interior node.',[
      [-10,'This is the assembled internal force before subtracting the prescribed external force.']
    ]),
    num('Choose a virtual displacement of +0.10 mm at node three and −0.10 mm at node five, zero elsewhere. Find internal minus external virtual work.',
      'Signed virtual work residual','J',-0.4,0.001,
      'The two nonzero residuals enter with opposite virtual displacements.',[
      t('Element forces across the bar are 10, 10, 20, 10 and 20 kN. Node five therefore has internal force −10 kN against an external −12 kN, leaving +2 kN.'),
      t('The virtual work is −2 times 0.10 plus 2 times −0.10, or −0.40 kN·mm. This equals −0.40 J.'),
    ],'The virtual displacement vanishes at the restraint, so the fixed reaction does no virtual work in this test.',[
      [0,'Residual forces can sum to zero while their work against different node motions is nonzero.']
    ]),
    decide('A review accepts a solution only when every free node balances within 0.01 kN. What does the global force sum establish?',[
      ['The displacement vector passes because total force vanishes.','That global sum cannot detect the offsetting residuals on nodes three and five.'],
      ['Only the restrained node fails because its residual is largest.','That residual supplies the required support reaction and the prescribed displacement is satisfied.'],
      ['Reject the vector because the free nodes are out of balance.','Each of two free nodes exceeds its independent tolerance by 1.99 kN.']
    ],2,
      'Check the fixed reaction and the sum of the applied loads before examining local equilibrium.',[
      t('The first element produces a −10 kN reaction. Listed applied forces total +10 kN.'),
      t('The two interior residuals cancel in the net force and add in the selected virtual work test. Both observations are consistent.'),
    ],'Check the assembly and load mapping before choosing which record to revise.'),
  ],
  report:assignment('Reconstruct the model that the displacement vector would satisfy',
    'Preserve all node positions, stiffnesses and displayed displacements. Derive a compatible loading as a diagnostic artifact, keeping the original load record intact.',
    ['List the inferred free-node forces.', 'Calculate twice the stored elastic energy and compare it with the two force-vector dot products against displacement.', 'Name a likely data-handling failure and a way to test it.'],[
      t('The implied loads at nodes two through six are 0, −10, +10, −10 and +20 kN. They differ from the listed loads at two nodes.'),
      t('Sum N times element elongation to obtain twice the strain energy, 5.70 J. The reconstructed load vector dotted with displacement gives 5.70 J. The listed loads instead give 5.34 J.'),
      t('The 0.36 J discrepancy is the residual dotted with actual displacement. Compare the solver’s assembled load vector with the exported force list by persistent node identifiers. A swapped revision or load redistribution could preserve total force.'),
    ]),
  readings:[
    reading('MIT 2.092, virtual work','https://ocw.mit.edu/courses/2-092-finite-element-analysis-of-solids-and-fluids-i-fall-2009/resources/mit2_092f09_lec04/','Test equilibrium with compatible virtual variations that vanish at restrained coordinates.'),
    reading('MIT 2.092, finite element formulation','https://ocw.mit.edu/courses/2-092-finite-element-analysis-of-solids-and-fluids-i-fall-2009/resources/mit2_092f09_lec05/','Follow local axial element forces into a shared global degree of freedom.'),
  ]
} satisfies Investigation
