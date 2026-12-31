import drawings from '../../figures/connections/heat-to-energy'
import type {Pair} from '../types'

export default {
  drawings,
  from:'heat', before:'12', to:'energy', after:'07',
  title:'Can a bypass hide a cold spot in an exhaust boiler?',
  setup:'An unfired recovery train uses steady exhaust from a turbine. The full gas stream has heat capacity rate 10.0 kW/K. Ignore external heat loss and pressure changes. A damper can route some gas around the recovery section.',
  compare:'Why can the mixed outlet temperature conceal a problem inside the exchanger?',
  reason:'Mixing the hot bypass stream back in gives a 310 °C reading. The gas that actually crossed the boiling section left at 270 °C. Against water at 250 °C, the local temperature difference was only 20 K even though the mixed reading suggests 60 K.',
  recall:{
    kind:'choice',
    prompt:'With the bypass closed, a counterflow air preheater cools the full exhaust from 440 to 320 °C. Cold air enters at 150 °C with heat capacity rate 6.00 kW/K. What is the exchanger effectiveness to the nearest percent?',
    options:[
      {text:'41%.', feedback:'This uses the gas capacity rate for the maximum possible duty. The cold stream has the smaller rate.'},
      {text:'31%.', feedback:'This is the unused share of the limiting duty. Effectiveness counts heat actually transferred.'},
      {text:'59%.', feedback:'This is the gas outlet excess above the cold inlet divided by the inlet gap. The gas is the larger-capacity stream.'},
      {text:'69%.', feedback:'The gas supplies 1200 kW of a possible 1740 kW set by the cold stream.'},
    ],
    correct:3,
    hint:'Find the actual duty from the measured stream. Bound it using the smaller capacity rate and the two inlet temperatures.',
    solution:[
      {text:'The gas releases 10(440 − 320) = 1200 kW. For the same inlets, the smaller stream limits the possible transfer to 6(440 − 150) = 1740 kW.'},
      {text:'The ratio is about 0.690, giving 69% to the nearest percent.'},
    ],
    check:'The cold stream leaves at 350 °C. Counterflow permits that outlet to exceed the hot outlet because the two outlets lie at opposite ends.',
  },
  apply:{
    kind:'number',
    prompt:'In a boiler test, gas enters at 460 °C and splits. One branch supplies 1500 kW to a section boiling water at 250 °C. The rest bypasses it before remixing. What percentage of the full gas flow must bypass for the active branch to leave exactly 20 K above boiling? Assume equal constant specific heat in both branches.',
    label:'Bypassed gas', unit:'%', value:21.052631578947366, abs:0.01,
    slips:[
      {value:78.94736842105263, feedback:'That share must contact the boiling section. The requested stream takes the other route.'},
      {value:28.57142857142857, feedback:'This lets the active gas cool to the boiling temperature with no remaining approach.'},
    ],
    hint:'Use only the active branch in the heat balance at the evaporator. The mixed exhaust temperature refers to a different location.',
    solution:[
      {text:'The active stream must leave at 270 °C. Its required heat capacity rate follows from a 190 K drop.', math:'C_{\\rm active}=\\frac{1500}{460-270}=7.895\\ \\mathrm{kW/K}'},
      {text:'The bypass carries the rest. Equal specific heats make the capacity ratio a mass-flow ratio.', math:'100\\left(1-\\frac{1500}{190(10)}\\right)=21.05\\ldots'},
    ],
    check:'After remixing, the exhaust is at 460 − 1500/10 = 310 °C. That warmer reading alone cannot verify the local approach.',
  },
} satisfies Pair
