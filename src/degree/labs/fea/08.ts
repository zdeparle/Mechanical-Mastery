import drawing from '../../figures/labs/fea/08'
import {reported} from '../../discrete'
import type {Investigation} from '../types'
import {text as t,numerical as num,decide,assignment,reading} from '../../instruction'

export default {
  drawing,
  title:'Is a factor of two a failed element or a mislabeled shear column?',
  question:'A constant-strain triangle export gives a shear entry of 1,000 με and a shear stress of 160 MPa. Can both values describe the same affine displacement test?',
  predict:'Predict the difference between the off-diagonal component of the small-strain tensor and the change in a right angle. Also identify a displacement gradient that rotates the body without straining it.',
  context:[
      t('The synthetic patch has two adjacent rectangular bays, each divided into linear triangles. Use nodes 1, 2 and 3 as the first triangle. For a second check use nodes 4, 5 and 6. The tabulated displacements u and v act along x and y. Every linear triangle interpolates an affine displacement exactly.'),
      t('The symmetric part of the displacement gradient gives strain and the antisymmetric part gives small rotation. Derivatives are dimensionless. One micrometer of displacement per millimeter corresponds to 0.001 strain or rotation.',String.raw`\gamma_{xy}=u_{,y}+v_{,x}=2\varepsilon_{xy},\qquad \omega_z=(v_{,x}-u_{,y})/2`),
      t('Use isotropic shear modulus G of 80 GPa and the elastic relation τ equal to G times engineering shear. Assume the export describes this exact patch with no thermal or initial strain.'),
    ],
  record:{
    title:'Patch displacements in global coordinates',
    method:'Synthetic nodal values are exact samples of an affine field plus rigid translation. Use the first triangle for reconstruction, the remaining three nodes for verification, then compare with the separately supplied export. No stress averaging is needed.',
    columns:['Node ID', 'x (mm)', 'y (mm)', 'u (μm)', 'v (μm)'],
    rows:[
      [1,0,0,10,-5],
      [2,20,0,30,-25],
      [3,0,10,40,-10],
      [4,20,10,60,-30],
      [5,40,0,50,-45],
      [6,40,10,80,-50],
    ]
  },
  tasks:[
    reported(num('Find engineering shear strain on the first triangle from the two required directional displacement differences.',
      'Engineering shear','με',2000,0.1,
      'Use the vertical edge for change of u with y and the horizontal edge for change of v with x.',[
      t('The vertical edge gives u increasing 30 μm over 10 mm, or +0.003. The horizontal edge gives v decreasing 20 μm over 20 mm, or −0.001.'),
      t('The sum is +0.002 engineering shear, or 2,000 με.'),
    ],'The diagonal strain entries are 1,000 and −500 με. Neither translation affects any strain component.',[
      [1000,'This is the symmetric tensor component. The angular change uses the sum without halving.'],
      [4000,'The v gradient along x is negative. Keep its sign when adding the cross terms.']
    ]),'length ratio'),
    num('Use the same first triangle to compute the local small rotation about z. Positive rotation is counterclockwise.',
      'Rigid rotation','mrad',-2,0.002,
      'The antisymmetric part uses a difference of cross derivatives.',[
      t('The signed rotation is half of −0.001 minus 0.003 inside the parentheses.'),
      t('This yields −0.002 rad, or −2 mrad. The local rotation is clockwise.'),
    ],'Adding a pure rigid rotation would change this result while leaving both normal strains and engineering shear fixed.',[
      [1,'This is the numerical value of tensor shear in thousandths, which uses the sum.']
    ]),
    num('Recompute shear using nodes 4, 5 and 6 only. What shear stress does the material law predict?',
      'Shear stress on the check triangle','MPa',160,0.02,
      'Nodes five to six form a vertical edge. Nodes four to six form the horizontal edge.',[
      t('The u difference from nodes five to six is +30 μm over 10 mm. The v difference from nodes four to six is −20 μm over 20 mm.'),
      t('Engineering shear again equals 0.002. Multiplying by 80,000 MPa gives 160 MPa.'),
    ],'Agreement across separate triangles is expected because each interpolates the same linear displacement gradients.',[
      [80,'This uses the tensor component directly in a law written for engineering shear.']
    ]),
    decide('How should the reported pair of 1,000 με shear and 160 MPa stress be interpreted?',[
      ['The values agree for tensor shear strain.','Twice the tensor shear gives the engineering strain used by the stress law.'],
      ['The element stiffness is half its required value.','The independently reconstructed stress already equals the reported value.'],
      ['Subtract the rigid rotation from the reported strain.','The symmetric strain definition already removes the antisymmetric rotation.']
    ],0,
      'Test both definitions of the shear strain entry before changing any element code.',[
      t('The displacement field predicts 1,000 με tensor shear and 2,000 με engineering shear. Either convention is usable when its stress relation is consistent.'),
      t('If the export promises engineering shear, its label or value is inconsistent with this test. Review field metadata and a pure-shear benchmark before changing the solver.'),
    ],'The patch checks a constant strain state. It does not certify performance in bending or severe distortion.'),
  ],
  report:assignment('Design a rigid-motion regression',
    'Superpose a small positive rotation of 2 mrad about node one on the tabulated displacement field. Add the corresponding first-order displacements to every node.',
    ['Calculate the new u and v at node six.', 'Recompute both cross derivatives and the local rotation.', 'Specify the expected stress outcome and a failure criterion.'],[
      t('The added displacement at node six is −20 μm in x and +80 μm in y. The revised pair is +60 and +30 μm.'),
      t('The u gradient with y decreases by 0.002 to +0.001. The v gradient with x increases by 0.002 to +0.001. Rotation becomes zero and engineering shear stays at 0.002.'),
      t('The linearized shear stress must remain 160 MPa. A stress change beyond numerical precision in this exact affine test would warrant investigation of shape gradients, conventions or rigid-motion contamination.'),
    ]),
  readings:[
    reading('University of Alberta, triangular elements','https://engcourses-uofa.ca/books/introduction-to-solid-mechanics/finite-element-analysis/two-dimensional-solid-elements/triangular-elements/','Check the constant spatial gradients in a linear triangular element.'),
    reading('University of Alberta, element requirements','https://engcourses-uofa.ca/books/introduction-to-solid-mechanics/finite-element-analysis/two-dimensional-solid-elements/general-requirements-for-an-element/','Identify the requirements to reproduce rigid motion and constant strain.'),
  ]
} satisfies Investigation
