import drawings from '../../figures/connections/chemistry-to-materials'
import type {Pair} from '../types'

export default {
  drawings,
  from:'chemistry', before:'09', to:'materials', after:'05',
  title:'A diffusion window in a vapor sensor',
  setup:'A dense membrane separates a chamber from a sensor. A dilute tracer diffuses through it. Within 500 to 625 K, tests support a single Arrhenius law with constant prefactor and activation temperature Q/R = 4000 K. The diffusivity at 500 K is 1.20 × 10⁻⁹ m²/s.',
  compare:'Where does the temperature measurement enter your prediction of tracer flow?',
  reason:'The temperature law sets the diffusivity that multiplies the concentration gradient through the sensor window.',
  recall:{
    kind:'number',
    prompt:'By what factor does the diffusivity change when the window warms from 500 K to 550 K? Report the warmer value divided by the cooler one.',
    label:'Diffusivity ratio', unit:'', value:2.0694290071569568, abs:0.001,
    slips:[
      {value:0.4832250811898253, feedback:'This is the cooler-to-warmer ratio. Compare the sign of each Arrhenius exponent.'},
      {value:0.7272727272727275, feedback:'This is a logarithmic change. The requested quantity is the ratio itself.'},
    ],
    hint:'Write one Arrhenius expression at each absolute temperature. Their common prefactor cancels in a ratio.',
    solution:[
      {text:'Take a logarithm to isolate the effect of reciprocal temperature.', math:'\\ln\\frac{D(550)}{D(500)}=4000\\left(\\frac1{500}-\\frac1{550}\\right)=0.72727'},
      {text:'Exponentiate to recover the factor.', math:'D(550)/D(500)\\approx2.06943'},
    ],
    check:'The exponent becomes less negative on warming. A positive activation energy therefore predicts a factor above one.',
  },
  apply:{
    kind:'number',
    prompt:'At 625 K the membrane is 0.80 mm thick with exposed area 2.40 cm². Within the membrane, tracer concentrations at the chamber and sensor faces are held at 18 and 8 mol/m³ respectively. How many mmol reach the sensor in one hour of steady one-dimensional diffusion? Take D uniform and neglect reaction and edge losses.',
    label:'Tracer amount', unit:'mmol', value:0.06419130022016066, abs:0.00004,
    slips:[
      {value:0.01296, feedback:'This amount follows from keeping D at its 500 K value. Use the temperature of this run.'},
      {value:0.006419130022016066, feedback:'Check the area conversion. One square centimeter is 10⁻⁴ square meters because both side lengths change units.'},
    ],
    hint:'Evaluate the material property at the operating temperature. Then convert the concentration difference to a gradient before using the face area.',
    solution:[
      {text:'The operating diffusivity is higher than the 500 K reference.', math:'D=1.20\\times10^{-9}e^{4000(1/500-1/625)}=5.944\\times10^{-9}\\ \\mathrm{m^2/s}'},
      {text:'Concentration decreases toward the sensor. The positive flux in that direction is D times the concentration drop per meter.', math:'J=D(18-8)/(8.0\\times10^{-4})=7.430\\times10^{-5}\\ \\mathrm{mol/(m^2\\,s)}'},
      {text:'Multiply by the exposed area and the elapsed seconds. Each mole contains 1,000 mmol.', math:'n=J(2.40\\times10^{-4})(3600)(1000)\\approx0.06419\\ \\mathrm{mmol}'},
    ],
    check:'At fixed face concentrations, doubling the membrane thickness would halve this steady transfer. A startup transient would need its own time model.',
  },
} satisfies Pair
