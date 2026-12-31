import drawings from '../../figures/connections/thermo-to-fluids'
import type {Pair} from '../types'

export default {
  drawings,
  from:'thermo', before:'06', to:'fluids', after:'07',
  title:'Where is power lost in the wash loop?',
  setup:'A test loop circulates water at 2.00 L/s with density 1000 kg/m³. Treat each trial as steady. Use g = 9.81 m/s² and uniform velocity at every measurement section.',
  compare:'Which measurements distinguish heat transfer in the pump from mechanical energy loss in the pipe?',
  reason:'Use flow rate, pressure drop, elevation and speed for the pipe. Of the 96 W released by pressure, 39.24 W raises the water and 15 W speeds it up, leaving 41.76 W dissipated. In the pump trial, shaft power exceeds the enthalpy gain by 100 W. That difference leaves as heat.',
  recall:{
    kind:'number',
    prompt:'A pump receives 400 W through its shaft. Specific enthalpy rises by 150 J/kg from inlet to outlet. Speed and elevation stay unchanged. What signed heat rate enters the pump control volume?',
    label:'Heat rate into pump', unit:'W', value:-100, abs:0.1,
    slips:[
      {value:100, feedback:'That is the magnitude of heat rejected. The sign convention asks for heat entering.'},
      {value:700, feedback:'Adding the shaft power here treats the pump as a device exporting shaft work.'},
    ],
    hint:'Convert the volume flow to mass flow. Enthalpy already includes pressure work at the ports.',
    solution:[
      {text:'The flowing mass is 2.00 kg/s. The outlet therefore carries 300 W more enthalpy than the inlet.'},
      {text:'The shaft supplies more than this increase. Positive heat in would raise the outgoing energy further.', math:'\\dot Q_{\\rm in}=\\dot m(h_2-h_1)-P_{\\rm shaft,in}=300-400=-100\\ \\mathrm W'},
    ],
    check:'The extra 100 W must leave as heat if the control volume stores no energy.',
  },
  apply:{
    kind:'number',
    prompt:'A separate pipe run contains no shaft device. Static pressure falls 48.0 kPa as the water climbs 2.00 m and speeds up from 1.00 to 4.00 m/s. What mechanical power is dissipated in this run? Report a positive loss.',
    label:'Mechanical power loss', unit:'W', value:41.76, abs:0.01,
    slips:[
      {value:96, feedback:'This counts every pascal of pressure drop as a loss. The outlet also carries greater speed and elevation.'},
      {value:56.76, feedback:'This omits the rate at which the flow gains kinetic energy.'},
      {value:81, feedback:'The water climbs. Its gravitational energy gain accounts for part of the pressure power.'},
    ],
    hint:'Part of the pressure drop pays for elevation and speed. Subtract those gains before calling the remainder a loss.',
    solution:[
      {text:'Convert the pressure release to energy per unit mass and subtract the other mechanical gains.', math:'e_L=\\frac{48000}{1000}-9.81(2)-\\frac{4^2-1^2}{2}=20.88\\ \\mathrm{J/kg}'},
      {text:'Multiply by the mass crossing the pipe each second.', math:'\\dot E_L=(1000)(0.00200)(20.88)=41.76\\ \\mathrm W'},
    ],
    check:'The released pressure power is 96 W. Elevation uses 39.24 W and acceleration uses 15 W, leaving the dissipated part.',
  },
} satisfies Pair
