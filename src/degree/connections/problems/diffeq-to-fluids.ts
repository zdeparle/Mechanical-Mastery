import drawings from '../../figures/connections/diffeq-to-fluids'
import type {Pair} from '../types'

export default {
  drawings,
  from:'diffeq', before:'11', to:'fluids', after:'08',
  title:'Can a coating belt run without viscous drag?',
  setup:'Newtonian oil fills a wide 2.00 mm gap between a fixed bed at y = 0 and a coating belt at y = h. The belt moves along +x at 0.120 m/s. Assume steady fully developed laminar flow, no slip, constant viscosity 0.0600 Pa·s and no streamwise body force.',
  compare:'How can the shear at the belt change when neither wall changes speed?',
  reason:'The wall speeds fix the average slope at 0.120/0.002 = 60 s⁻¹. A pressure drop bends the velocity profile. At −3.60 kPa/m the slope falls from 120 s⁻¹ at the bed to zero at the belt. The belt shear vanishes even though the velocity difference is unchanged.',
  recall:{
    kind:'number',
    prompt:'A prescribed pressure setting gives the boundary problem below with y in meters and u in m/s. What is the oil speed halfway across the gap?',
    math:'u\'\'(y)=40000\\ \\mathrm{m^{-1}s^{-1}},\\qquad u(0)=0,\\quad u(h)=0.120\\ \\mathrm{m/s}',
    label:'Midpoint speed', unit:'m/s', value:0.04, abs:0.0001,
    slips:[
      {value:0.06, feedback:'That is the midpoint of a straight line. The prescribed second derivative gives positive curvature.'},
      {value:0.02, feedback:'The bed fixes the constant term, but a linear term is still needed to match the moving belt.'},
    ],
    hint:'Integrate twice. The bed fixes the additive constant and the moving belt fixes the linear term.',
    solution:[
      {text:'Write the velocity in SI units and impose both endpoint values.', math:'u=20000y^2+Cy,\\qquad C=\\frac{0.120-20000(0.002)^2}{0.002}=20\\ \\mathrm{s^{-1}}'},
      {text:'At y = 0.001 m the linear and quadratic terms each contribute 0.020 m/s. The midpoint speed is 0.040 m/s.'},
    ],
    check:'The positive curvature places the midpoint below the line joining the two endpoint speeds.',
  },
  apply:{
    kind:'choice',
    prompt:'Now adjust the constant signed pressure gradient so the oil exerts zero shear on the belt. With the wall speeds unchanged, what value of dp/dx is required?',
    options:[
      {text:'−3.60 kPa/m.', feedback:'A downstream pressure drop drives the oil fast enough for the profile to flatten at the belt.'},
      {text:'+3.60 kPa/m.', feedback:'This flattens the profile at the fixed bed. The belt and bed impose different conditions.'},
      {text:'−1.80 kPa/m.', feedback:'That magnitude misses a factor of two when integrating the linear velocity gradient over the gap.'},
      {text:'+1.80 kPa/m.', feedback:'A downstream pressure rise impedes the flow. It steepens the velocity gradient at the moving belt.'},
    ],
    correct:0,
    hint:'The velocity derivative at the belt must vanish. Start the first integration there and then enforce the required speed difference.',
    solution:[
      {text:'For Newtonian oil, zero shear means zero slope at h. Call the signed pressure gradient p′.', math:'\\mu u\'\'=p\',\\qquad u\'(y)=\\frac{p\'}{\\mu}(y-h)'},
      {text:'The velocity increase across the gap equals the integral of this slope.', math:'0.120=-\\frac{p\'h^2}{2\\mu},\\qquad p\'=-3600\\ \\mathrm{Pa/m}'},
    ],
    check:'The slope falls from 120 s⁻¹ at the bed to zero at the belt. Its average of 60 s⁻¹ gives the required 0.120 m/s rise.',
  },
} satisfies Pair
