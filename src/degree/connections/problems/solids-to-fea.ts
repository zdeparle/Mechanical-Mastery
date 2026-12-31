import drawings from '../../figures/connections/solids-to-fea'
import type {Pair} from '../types'

export default {
  drawings,
  from:'solids', before:'10', to:'fea', after:'08',
  title:'A shear check across a triangular bracket mesh',
  setup:'Two constant-strain triangles in a thin bracket share a straight 50 mm edge. The bracket is 3 mm thick. The edge normal from element A toward B is n = (0.6, 0.8) in common x and y axes. Use symmetric in-plane stresses with tension positive.',
  compare:'How does the role of the shared edge change from the stress reading to the mesh check?',
  reason:'The shared edge faces out of A along n and out of B along −n. A uniform stress on both sides would then give equal and opposite tractions. Here their sum is (12,9) MPa. That mismatch gives 1125 N at each endpoint from this edge alone.',
  recall:{
    kind:'number',
    prompt:'At one calibration load, A reports σₓ = 50 MPa, σᵧ = −10 MPa and τₓᵧ = +20 MPa. Find the signed normal stress acting across this edge.',
    label:'Normal stress', unit:'MPa', value:30.8, abs:0.02,
    slips:[
      {value:11.6, feedback:'This uses only the diagonal stresses. A shear traction also projects onto the inclined normal.'},
      {value:21.2, feedback:'One off-diagonal contribution is missing. The same shear component enters both rows of the symmetric stress tensor.'},
    ],
    hint:'First apply the stress tensor to the unit normal. Then project the resulting traction vector onto the same normal.',
    solution:[
      {text:'Use positive shear toward +y on the positive x face to form the two traction components.', math:'\\mathbf t=(50(0.6)+20(0.8),\\ 20(0.6)-10(0.8))=(46,4)\\ \\mathrm{MPa}'},
      {text:'Project along n to obtain the tensile normal stress.', math:'\\sigma_n=0.6(46)+0.8(4)=30.8\\ \\mathrm{MPa}'},
    ],
    check:'Reversing the plane normal reverses the traction vector as well. Their dot product keeps the same sign.',
  },
  apply:{
    kind:'number',
    prompt:'Under a second load the trial element stresses are given below in MPa. Add their outward tractions along the shared edge. Using linear edge shape functions, what magnitude of unbalanced force does that edge alone contribute at each endpoint? There is no applied line load on the edge.',
    math:'\\sigma_A=\\begin{bmatrix}40&15\\\\15&10\\end{bmatrix},\\qquad \\sigma_B=\\begin{bmatrix}40&0\\\\0&10\\end{bmatrix}',
    label:'Edge contribution per endpoint', unit:'N', value:1125, abs:0.1,
    slips:[
      {value:2250, feedback:'This is the total imbalance along the edge. The two linear shapes share it equally.'},
      {value:4875, feedback:'Using the same outward normal twice adds the stress actions in the wrong sense. The two elements face opposite ways.'},
    ],
    hint:'Use opposite outward normals. A constant traction mismatch gives each endpoint half of the force integrated over the edge area.',
    solution:[
      {text:'Apply n to A and −n to B. The uniform tractions do not cancel.', math:'\\mathbf t_A=(36,17),\\qquad\\mathbf t_B=(-24,-8)\\quad(\\mathrm{MPa})'},
      {text:'The sum is (12, 9) MPa. Each linear endpoint shape integrates to half of the 150 mm² edge area.', math:'|\\mathbf f|=\\frac{50(3)}{2}\\sqrt{12^2+9^2}=1125\\ \\mathrm N'},
    ],
    check:'Both endpoints together account for 2250 N of mismatch. Determining the full assembled nodal residual would also require contributions from the other edges and loads.',
  },
} satisfies Pair
