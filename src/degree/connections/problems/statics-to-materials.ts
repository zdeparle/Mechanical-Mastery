import drawings from '../../figures/connections/statics-to-materials'
import type {Pair} from '../types'

export default {
  drawings,
  from:'statics', before:'07', to:'materials', after:'14',
  title:'A removable tie for a weighing tray',
  setup:'A weighing tray hangs from a pin P, 600 mm to the right of a wall. Two pin-ended members meet at P. One runs horizontally back to the wall. A diagonal tie runs to an anchor 450 mm above the horizontal member on the wall. Model both as weightless two-force members. All applied loads act at P.',
  compare:'How would substituting the tray’s vertical load for tie tension affect the predicted margins and the choice of stock?',
  reason:'Only 60% of the tension acts vertically. The tie therefore carries 4.00 kN. Using 2.40 kN directly would understate both stress and extension by 40%. A would still be lighter, but its predicted extension would look like 0.286 mm instead of 0.476 mm against a 0.50 mm limit.',
  recall:{
    kind:'number',
    prompt:'A test applies 1.80 kN down and 0.35 kN right at P. Find the signed axial force in the horizontal member, positive for tension.',
    label:'Horizontal member force', unit:'kN', value:-2.05, abs:0.002,
    slips:[
      {value:2.05, feedback:'This is the magnitude of the rightward push. Under the stated convention a push from the member is compressive.'},
      {value:-2.4, feedback:'This balances the tie’s horizontal component alone. The external rightward force also acts on the joint.'},
    ],
    hint:'Isolate P. Only the diagonal can supply a vertical component. Draw the horizontal member in assumed tension toward the wall.',
    solution:[
      {text:'The tie has length 750 mm. Vertical balance fixes its tension.', math:'T(450/750)=1.80\\quad\\Rightarrow\\quad T=3.00\\ \\mathrm{kN}'},
      {text:'The tie pulls left. The external horizontal test force cancels only a small part of that pull.', math:'0.35-3.00(600/750)-N=0\\quad\\Rightarrow\\quad N=-2.05\\ \\mathrm{kN}'},
    ],
    check:'The horizontal member pushes P to the right. Its 2.05 kN and the 0.35 kN test force together balance the tie’s 2.40 kN horizontal component.',
  },
  apply:{
    kind:'choice',
    prompt:'The service load is now 2.40 kN downward only. Stock tie A has area 90 mm², E = 70 GPa and density 2700 kg/m³. Tie B has area 36 mm², E = 200 GPa and density 7800 kg/m³. For both, limit axial stress to 120 MPa and elastic tie extension to 0.50 mm. With ideal pins, negligible joint compliance and small displacements, which is the lighter eligible tie?',
    options:[
      {text:'Only A meets both requirements.', feedback:'B has the higher stress, but 4000 N divided by 36 mm² still falls below 120 MPa.'},
      {text:'Only B meets both requirements.', feedback:'A has a smaller modulus but more area. Its axial rigidity is enough to stay within the extension limit.'},
      {text:'Both qualify and B is lighter.', feedback:'The smaller area reduces volume. B’s higher density more than offsets that reduction.'},
      {text:'Both qualify and A is lighter.', feedback:'Both stock areas meet both limits. A carries more volume per unit length but has the smaller mass per unit length.'},
    ],
    correct:3,
    hint:'Isolate P and balance the vertical forces. What fraction of the tie’s tension acts vertically? Use the full tension for both stress and extension before comparing masses.',
    solution:[
      {text:'The vertical component is 60% of the tie tension. Divide that tension by each area.', math:'T=4000\\ \\mathrm N,\\quad (\\sigma_A,\\sigma_B)=(44.4,111.1)\\ \\mathrm{MPa}'},
      {text:'Use the full 750 mm length with each modulus in N/mm². Both elongations satisfy the extension limit.', math:'\\delta=\\frac{TL}{EA},\\qquad(\\delta_A,\\delta_B)=(0.476,0.417)\\ \\mathrm{mm}'},
      {text:'Convert areas to m² and multiply by length and density. A is lighter.', math:'(m_A,m_B)=(0.18225,0.21060)\\ \\mathrm{kg}'},
    ],
    check:'A needs 85.7 mm² for the extension limit alone, close to its 90 mm² stock size. The comparison screens only the tie body.',
  },
} satisfies Pair
