import drawings from '../../figures/connections/calc2-to-thermo'
import type {Pair} from '../types'

export default {
  drawings,
  from:'calc2', before:'07', to:'thermo', after:'04',
  title:'How much energy stays in a dosing cylinder?',
  setup:'Gas pushes a frictionless dosing piston of area 0.00300 m² outward against a spring and a 100 kPa atmosphere. At displacement x in meters the spring resists with 60 + 900x + 27000x² newtons. Assume slow motion and negligible piston weight.',
  compare:'Why would integrating just the spring force over the piston stroke overestimate the energy left in the gas?',
  reason:'The spring receives only part of the work. The gas also moves the atmosphere through the swept volume. On the second stroke that costs 9 J, so leaving it out overstates the stored energy by 9 J.',
  recall:{
    kind:'number',
    prompt:'Over the first 40 mm of travel from x = 0, what constant force would absorb the same work as the spring alone?',
    label:'Equivalent constant force', unit:'N', value:92.4, abs:0.02,
    slips:[
      {value:139.2, feedback:'The spring reaches that force only at the end. Integrate its resistance over the travel.'},
      {value:99.6, feedback:'An endpoint average is exact for linear force. This spring curve bows below the straight chord.'},
      {value:32.4, feedback:'The 60 N preload also consumes work on every part of the stroke.'},
    ],
    hint:'Divide the area under the spring force curve by the full travel. Include the preload throughout.',
    solution:[
      {text:'Integrate the three terms separately with distance in meters.', math:'W_s=\\int_0^{0.040}(60+900x+27000x^2)\\,dx=\\left[60x+450x^2+9000x^3\\right]_0^{0.040}'},
      {text:'The contributions are 2.400, 0.720 and 0.576 J. Dividing their sum of 3.696 J by 0.040 m gives a constant resistance of 92.4 N.'},
    ],
    check:'The mean lies between the endpoint forces of 60 and 139.2 N. It falls below their average because the curve lies below its chord.',
  },
  apply:{
    kind:'number',
    prompt:'In another stroke the trapped gas receives 60.0 J of heat as x increases from 20 to 50 mm. No work other than piston work crosses the gas boundary. Ignore kinetic and potential energy changes of the gas. Find its signed change in internal energy.',
    label:'Internal energy change', unit:'J', value:47.202, abs:0.002,
    slips:[
      {value:56.202, feedback:'This counts only the work delivered to the spring. The moving piston also displaces the atmosphere.'},
      {value:72.798, feedback:'Positive expansion work leaves the chosen gas system. Adding it treats the stroke as compression.'},
      {value:51, feedback:'This accounts for atmospheric pressure but leaves out the spring resistance.'},
    ],
    hint:'The gas supplies two external forces. Include both when counting work out of the closed system.',
    solution:[
      {text:'The atmosphere adds a constant 300 N. Integrate the total force over this stroke only.', math:'W_{\\rm out}=\\left[360x+450x^2+9000x^3\\right]_{0.020}^{0.050}=12.798\\ \\mathrm J'},
      {text:'Heat received raises stored energy while expansion work draws it down.', math:'\\Delta U=Q_{\\rm in}-W_{\\rm out}=60.0-12.798=+47.202\\ \\mathrm J'},
    ],
    check:'Moving the atmosphere takes 9 J. Another 3.798 J goes into the spring, leaving just over 47 J in the gas.',
  },
} satisfies Pair
