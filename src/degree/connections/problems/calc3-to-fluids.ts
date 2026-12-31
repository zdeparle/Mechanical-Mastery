import drawings from '../../figures/connections/calc3-to-fluids'
import type {Pair} from '../types'

export default {
  drawings,
  from:'calc3', before:'09', to:'fluids', after:'05',
  title:'How much air misses the oval outlet?',
  setup:'A drying hood has an elliptical outlet with semiaxes a = 60 mm and b = 25 mm. Write s = (x/a)² + (y/b)², from zero at the center to one at the rim. Normal velocity is positive out of the hood.',
  compare:'When do equally spaced readings represent equal areas of this oval? How does the density profile affect the split between outlets?',
  reason:'Equal increments of s cover equal areas. Equal increments of √s cover larger areas near the rim. Within each ring multiply density by speed first. The fast center is less dense, so multiplying separate averages would overstate the oval flow and understate the side-vent flow.',
  recall:{
    kind:'number',
    prompt:'A traverse gives normal speed 8(1 − s) m/s. What volume flow leaves through this outlet?',
    label:'Volume flow', unit:'L/s', value:18.84955592153876, abs:0.005,
    slips:[
      {value:37.69911184307752, feedback:'This would apply the centerline reading uniformly across the opening.'},
      {value:50.26548245743669, feedback:'The radial map expands outer rings. Include the polar radius in the area factor.'},
    ],
    hint:'Map a unit disk to the ellipse. Include both axis scale factors and the polar radius in the area element.',
    solution:[
      {text:'Set x = ar cos θ and y = br sin θ, so s = r² and the area element is ab r dr dθ.', math:'Q=2\\pi ab\\int_0^1 8(1-r^2)r\\,dr=4\\pi ab'},
      {text:'The semiaxes in meters give 0.006π m³/s, or about 18.850 L/s.'},
    ],
    check:'The area mean speed is 4 m/s, half the centerline speed for this profile.',
  },
  apply:{
    kind:'number',
    prompt:'A different steady run supplies 24.0 g/s to the hood. Air leaves through the oval and a side vent only. At the oval, speed is 6(1 − s) m/s and density is 1.20(1 + 0.30s) kg/m³. Find the mass flow leaving the side vent.',
    label:'Vent mass flow', unit:'g/s', value:5.338939637676628, abs:0.003,
    slips:[
      {value:18.661060362323372, feedback:'This is the oval stream alone. The vent carries the remainder.'},
      {value:4.490709621207387, feedback:'This uses the product of mean density and mean velocity. The faster regions have lower density.'},
      {value:7.035399670615117, feedback:'This assigns the centerline density to the entire flow. Density rises with distance from the center.'},
    ],
    hint:'Integrate the local product of density and speed. A product of separate area averages can bias the balance.',
    solution:[
      {text:'The region inside a contour of constant s has area πab times s. Each increment ds therefore adds area πab ds.', math:'\\dot m_o=7.2\\pi ab\\int_0^1(1+0.30s)(1-s)\\,ds=7.2\\pi ab(0.55)'},
      {text:'The oval carries about 18.661 g/s. Subtract its flow from the measured inlet.', math:'\\dot m_{\\rm vent}=24.0-5.94\\pi\\approx5.339\\ \\mathrm{g/s}'},
    ],
    check:'The faster air near the center is less dense. Multiplying separate averages would overstate the mass leaving the oval.',
  },
} satisfies Pair
