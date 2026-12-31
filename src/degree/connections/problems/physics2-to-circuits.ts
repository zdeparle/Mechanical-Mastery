import drawings from '../../figures/connections/physics2-to-circuits'
import type {Pair} from '../types'

export default {
  drawings,
  from:'physics2', before:'04', to:'circuits', after:'05',
  title:'What changes first in a sheet gauge?',
  setup:'A sheet gauge uses an ideal parallel-plate air capacitor. The grounded plate is fixed. The sensing plate moves without tilting. Ignore fringing, leakage and stray capacitance. Voltages refer to the sensing plate relative to ground.',
  compare:'What changes when you connect the sensing plate to the rest of the circuit?',
  reason:'With the lead open, plate charge stays fixed as the gap changes. In the separate test the resistor gives charge a path to leave the plate. At the fixed gap, finite current keeps the voltage continuous, so the initial +8 V drives 100 μA toward the −2 V source.',
  recall:{
    kind:'number',
    prompt:'With a 0.45 mm gap the gauge is charged to +10.0 V and then the sensing plate is disconnected from the source. The gap closes to 0.30 mm. Find the final voltage.',
    label:'Isolated plate voltage', unit:'V', value:6.666666666666667, abs:0.005,
    slips:[
      {value:15, feedback:'This multiplies the voltage by the capacitance ratio. Their product must stay fixed.'},
      {value:10, feedback:'That would require a source still connected during the motion.'},
    ],
    hint:'Hold charge fixed through the motion. How does capacitance scale with gap?',
    solution:[
      {text:'The plate area and dielectric stay fixed. Closing the gap increases capacitance.', math:'\\frac{C_f}{C_i}=\\frac{0.45}{0.30}=1.50'},
      {text:'The isolated sensing plate keeps its charge. The voltage therefore falls.', math:'V_f=V_i\\frac{C_i}{C_f}=\\frac{10}{1.50}=6.667\\ \\mathrm V'},
    ],
    check:'For fixed charge the field between ideal plates is unchanged. A shorter gap gives a smaller voltage difference.',
  },
  apply:{
    kind:'choice',
    prompt:'In another run the gap stays fixed. The sensing plate starts at +8.0 V and connects through 100 kΩ to a −2.0 V source. Count current from the source toward the sensing plate as positive. What is the current immediately after connection?',
    options:[
      {text:'+100 μA.', feedback:'That magnitude fits the full voltage difference. Current initially flows away from the higher-potential sensing plate.'},
      {text:'−80 μA.', feedback:'That would be the discharge current into a zero-volt source. The actual source sits below ground.'},
      {text:'+80 μA.', feedback:'This treats the resistor as connected to ground and reverses the reference current direction.'},
      {text:'−100 μA.', feedback:'The sensing plate initially remains 10 V above the source, driving current opposite the positive arrow.'},
    ],
    correct:3,
    hint:'The finite series resistance prevents an impulsive change of charge. Use the two resistor terminal potentials at the switching instant.',
    solution:[
      {text:'The capacitance is fixed and current is bounded, so the sensing plate still reads +8 V just after switching.'},
      {text:'Subtract the sensing plate voltage from the source voltage along the chosen current arrow.', math:'i(0^+)=\\frac{-2-8}{100000}=-100\\ \\mathrm{\\mu A}'},
    ],
    check:'The negative current reduces the positive plate charge. Later the current decays toward zero as the plate approaches −2 V.',
  },
} satisfies Pair
