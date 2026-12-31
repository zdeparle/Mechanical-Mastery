import drawings from '../../figures/connections/thermo-to-heat'
import type {Pair} from '../types'

export default {
  drawings,
  from:'thermo', before:'02', to:'heat', after:'11',
  title:'How much vapor reaches the solvent condenser?',
  setup:'A recovery skid handles a pure working fluid at fixed pressure. Its saturated liquid and vapor have specific volumes 0.00100 and 0.0300 m³/kg. The latent heat is 200 kJ/kg. Use 1.50 kJ/(kg·K) for liquid heat capacity.',
  compare:'Why is the visible volume of vapor a poor guide to the condenser duty?',
  reason:'Vapor occupies about 95% of the sample volume yet accounts for only 40% of its mass. Latent heat depends on the mass that condenses. In the separate steady run, condensation takes 11.4 kW and cooling all the liquid takes another 0.6 kW.',
  recall:{
    kind:'number',
    prompt:'An isolated sample of the equilibrium liquid–vapor mixture has mass 2.00 kg and volume 25.2 L. What percentage of its mass is vapor?',
    label:'Vapor mass percentage', unit:'%', value:40, abs:0.02,
    slips:[
      {value:95.23809523809524, feedback:'This is the vapor share of the volume. The two phases have very different mass per liter.'},
      {value:42, feedback:'Dividing by the vapor specific volume alone assigns zero volume to the liquid.'},
    ],
    hint:'Calculate the specific volume of the entire sample before interpolating between the two saturation values.',
    solution:[
      {text:'Divide 0.0252 m³ by 2.00 kg to obtain a specific volume of 0.0126 m³/kg.'},
      {text:'Interpolate on a mass basis.', math:'x=\\frac{0.0126-0.00100}{0.0300-0.00100}=0.400'},
    ],
    check:'The 0.800 kg of vapor occupies 24.0 L. The other 1.20 kg occupies only 1.20 L. The volumes close the original record.',
  },
  apply:{
    kind:'number',
    prompt:'In a separate steady run the condenser removes 12.0 kW from 0.100 kg/s of saturated mixture. All fluid leaves as liquid 4.00 K below saturation. Neglect work, pressure drop, speed and elevation changes. What percentage of the inlet mass was vapor?',
    label:'Inlet vapor percentage', unit:'%', value:57, abs:0.02,
    slips:[
      {value:60, feedback:'Counting the whole duty as latent heat ignores the outlet temperature below saturation.'},
      {value:63, feedback:'The outlet is colder than saturated liquid. Sensible cooling contributes to the measured load and leaves less for condensation.'},
      {value:58.25242718446602, feedback:'That assumes only the original vapor cools below saturation. The liquid that entered the condenser cools too.'},
    ],
    hint:'After condensation, all of the liquid cools. Remove that sensible contribution before estimating vapor flow.',
    solution:[
      {text:'Each kilogram loses 120 kJ in total. Cooling the liquid below saturation takes 1.50 × 4.00 = 6.00 kJ/kg of that amount.'},
      {text:'The remaining 114 kJ per kilogram of mixture is released by its vapor fraction.', math:'x_{\\rm in}=\\frac{120-6}{200}=0.570'},
    ],
    check:'The vapor flow of 0.0570 kg/s releases 11.4 kW. Adding the 0.600 kW liquid cooling load restores the measured 12.0 kW.',
  },
} satisfies Pair
