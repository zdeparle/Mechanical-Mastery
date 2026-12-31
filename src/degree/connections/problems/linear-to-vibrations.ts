import drawings from '../../figures/connections/linear-to-vibrations'
import type {Pair} from '../types'

export default {
  drawings,
  from:'linear', before:'14', to:'vibrations', after:'10',
  title:'Two shakers drive a seam tester',
  setup:'A seam tester holds two sliding jaws on separate supports linked by an elastic specimen. Both jaw coordinates point right. Each fixture has its own mass matrix M in kg and stiffness matrix K in N/m. Use linear undamped motion.',
  compare:'How can the jaws vibrate while the difference sensor reads zero?',
  reason:'Equal displacements cancel in x₁ − x₂ at every instant, however far the jaws move together. In the heavy fixture, subtracting the two force equations removes that shared motion. The force difference, with coefficient 8 − (−4) = 12 N, drives the measured motion.',
  recall:{
    kind:'number',
    prompt:'For the light fixture, verify that equal jaw displacements form a free mode and report its natural angular frequency.',
    math:'M=\\begin{bmatrix}1&0\\\\0&2\\end{bmatrix},\\qquad K=\\begin{bmatrix}900&-300\\\\-300&1500\\end{bmatrix}',
    label:'Equal-motion angular frequency', unit:'rad/s', value:24.49489742783178, abs:0.005,
    slips:[
      {value:600, feedback:'This is the generalized eigenvalue, which has units of squared angular frequency.'},
      {value:30, feedback:'A fixed second jaw would leave only the first diagonal equation. In this mode both jaws move.'},
    ],
    hint:'Multiply each matrix by the equal-displacement direction and compare the two resulting vectors.',
    solution:[
      {text:'Take the direction u = (1,1). The coupling spring does not stretch.', math:'Ku=(600,1200)^\\mathsf{T},\\qquad Mu=(1,2)^\\mathsf{T}'},
      {text:'Both components of Ku are 600 times their counterparts in Mu.', math:'Ku=\\omega^2Mu,\\qquad\\omega=\\sqrt{600}\\simeq24.495\\ \\mathrm{rad/s}'},
    ],
    check:'The separate support stiffnesses are 600 and 1200 N/m. Their ratio matches the two masses.',
  },
  apply:{
    kind:'number',
    prompt:'In the heavy fixture the drives exert (8, −4) cos(20t) N on jaws 1 and 2, with t in seconds. In the periodic response with no free motion, what signed coefficient multiplies cos(20t) in the reading x₁ − x₂?',
    math:'M=\\begin{bmatrix}2&0\\\\0&2\\end{bmatrix},\\qquad K=\\begin{bmatrix}1400&-500\\\\-500&1400\\end{bmatrix}',
    label:'Differential coefficient', unit:'mm', value:10.909090909090908, abs:0.01,
    slips:[
      {value:5.454545454545454, feedback:'This is one jaw’s differential-mode displacement. The sensor subtracts the equal and opposite contribution of the other jaw.'},
      {value:6.315789473684211, feedback:'The static differential stiffness omits inertia, which reduces the dynamic stiffness at this frequency.'},
    ],
    hint:'Subtract the two equations of motion. Which linear combination of the drive forces remains?',
    solution:[
      {text:'The equal-motion mode contributes nothing to the reading. Subtraction gives an equation for d = x₁ − x₂.', math:'2\\ddot d+1900d=12\\cos(20t)'},
      {text:'In the forced component, acceleration is −400 times displacement. Convert the resulting meters to millimeters.', math:'d(t)=\\frac{12}{1900-2(400)}\\cos(20t)\\ \\mathrm{m}\\simeq10.91\\cos(20t)\\ \\mathrm{mm}'},
    ],
    check:'The drive lies below the differential-mode frequency of √950 rad/s, so the difference has the same sign as the differential force coefficient.',
  },
} satisfies Pair
