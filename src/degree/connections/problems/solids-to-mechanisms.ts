import drawings from '../../figures/connections/solids-to-mechanisms'
import type {Pair} from '../types'

export default {
  drawings,
  from:'solids', before:'08', to:'mechanisms', after:'09',
  title:'Alignment of an overhung label cutter',
  setup:'A cutter shaft is carried by radial bearings A and B, 300 mm apart. Both allow rotation and can react vertically in either direction. The blade center C is 100 mm beyond B. Use a uniform Euler–Bernoulli beam with EI = 3000 N·m², positive displacement upward and positive slope rising to the right. The only applied load is a downward radial force at C.',
  compare:'If the bearing does not move vertically, how can the cutting edge still move?',
  reason:'The bearing fixes a point without locking the shaft angle. The measured slope at B lowers the blade by 0.150 mm over the overhang. Bending of the overhang itself adds another 0.050 mm downward.',
  recall:{
    kind:'number',
    prompt:'For a 600 N blade load, find the signed change in slope from A to B, defined as the slope at B minus that at A. Use positive moment for sagging.',
    label:'Slope change', unit:'mrad', value:-3, abs:0.005,
    slips:[
      {value:-6, feedback:'A rectangular diagram at the B moment gives this turn. The moment falls to zero at A.'},
      {value:3, feedback:'The magnitude fits, but the overhang produces hogging between the bearings. The slope decreases to the right.'},
    ],
    hint:'Take a cut just inside B and look toward the blade. Between the bearings there is no distributed load, so the moment varies linearly.',
    solution:[
      {text:'The overhang produces a negative moment at B. The moment at A is zero.', math:'M_B=-600(0.100)=-60\\ \\mathrm{N\\,m}'},
      {text:'The integral of curvature is the area of a triangular moment diagram divided by EI.', math:'\\theta_B-\\theta_A=\\frac{(-60)(0.300)}{2(3000)}=-0.003\\ \\mathrm{rad}'},
    ],
    check:'The mean curvature is −0.010 m⁻¹. Over 300 mm that turns the tangent clockwise by 3 mrad.',
  },
  apply:{
    kind:'number',
    prompt:'During a lighter cut the blade load is 450 N. A calibrated indicator reports a shaft slope of −1.50 mrad at B. How far does C move vertically relative to B, with sign? Include bending between B and C.',
    label:'Blade movement', unit:'mm', value:-0.2, abs:0.0005,
    slips:[
      {value:-0.05, feedback:'This is bending measured from the tangent at B. The bearing allows that tangent to rotate.'},
      {value:-0.15, feedback:'Extending the measured tangent treats the overhang as rigid. The blade force also curves it.'},
    ],
    hint:'Extend the tangent at B to the blade. Then calculate how far the overhang bends away from that tangent.',
    solution:[
      {text:'The tangent drops by 0.150 mm over 100 mm. A simple bearing allows this rotation.', math:'\\Delta y_{\\rm tangent}=(-0.00150)(0.100)=-0.000150\\ \\mathrm m'},
      {text:'After subtracting the tangent, the overhang has zero initial displacement and slope. Its extra tip deflection is the cantilever term.', math:'\\Delta y_{\\rm bend}=-\\frac{450(0.100)^3}{3(3000)}\\ \\mathrm m=-0.050\\ \\mathrm{mm}'},
      {text:'Both contributions point down. The blade center moves −0.200 mm relative to B.'},
    ],
    check:'A rigid overhang with the same measured bearing slope would still move −0.150 mm. Clamping the slope at B would remove that part.',
  },
} satisfies Pair
