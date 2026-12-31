import drawings from '../../figures/connections/physics1-to-thermo'
import type {Pair} from '../types'

export default {
  drawings,
  from:'physics1', before:'05', to:'thermo', after:'07',
  title:'Can the air hoist maintain its lift speed?',
  setup:'A small air turbine drives a vertical test hoist through a lossless transmission. Neglect energy storage in the cable and drive. Take g = 9.81 m/s².',
  compare:'Which parts of the turbine’s enthalpy drop are unavailable to lift the carrier?',
  reason:'The enthalpy drop releases 66 W. The casing loses 4 W and the faster exhaust carries away an extra 2.625 W of kinetic energy. That leaves 59.375 W for the shaft, just 0.515 W above the steady lifting demand.',
  recall:{
    kind:'number',
    prompt:'A 3.00 kg carrier rises 2.00 m over 2.50 s. It starts at rest and finishes at 1.60 m/s. Ignore air resistance. What average mechanical power reaches the carrier through the cable?',
    label:'Average cable power', unit:'W', value:25.08, abs:0.01,
    slips:[
      {value:23.544, feedback:'That covers elevation alone. The carrier is still moving when this interval ends.'},
      {value:47.088, feedback:'Weight times final speed is a rate at one instant. The question asks for the mean cable power over the rise.'},
      {value:62.7, feedback:'This is the numerical value of the cable work in joules. Convert work over the interval to a rate.'},
    ],
    hint:'Find the energy gained by the carrier and Earth together, then divide by the whole travel time.',
    solution:[
      {text:'The cable supplies both elevation and speed gains.', math:'W=3(9.81)(2)+\\tfrac12(3)(1.60)^2=58.86+3.84=62.70\\ \\mathrm J'},
      {text:'Average power uses the elapsed time, even when the instantaneous speed changes.', math:'\\bar P=62.70/2.50=25.08\\ \\mathrm W'},
    ],
    check:'At the same rise with zero final speed the mean demand would fall by 1.536 W.',
  },
  apply:{
    kind:'choice',
    prompt:'Compare the power required to lift 5.00 kg steadily at 1.20 m/s with output in a separate steady turbine test. Air flows through the turbine at 1.50 g/s with a specific enthalpy drop of 44.0 kJ/kg. Inlet and exit speeds are 10 and 60 m/s. The casing loses 4.00 W of heat. Ignore air elevation change. Take the carrier’s weight as the only load opposing the steady lift. What is the signed margin, available shaft power minus required lift power?',
    options:[
      {text:'+3.140 W.', feedback:'This ignores the additional kinetic energy carried out in the faster exhaust.'},
      {text:'+0.515 W.', feedback:'Jet energy and casing loss leave just enough shaft power for the lift.'},
      {text:'−0.515 W.', feedback:'This is demand minus supply. The question puts available power first.'},
      {text:'+5.765 W.', feedback:'The faster outlet carries energy away. Reversing that term incorrectly credits it to the shaft.'},
    ],
    correct:1,
    hint:'A carrier rising at steady speed still gains gravitational energy. Compare that rate with the turbine output after accounting for the exit speed.',
    solution:[
      {text:'The enthalpy drop supplies 66 W. Subtract the casing loss and the increase in air kinetic energy rate.', math:'P_s=66-4-\\tfrac12(0.00150)(60^2-10^2)=59.375\\ \\mathrm W'},
      {text:'At constant speed the hoist needs only the gravitational rate.', math:'P_s-mgv=59.375-5(9.81)(1.20)=+0.515\\ \\mathrm W'},
    ],
    check:'The positive margin is under 1% of demand. An unmodeled transmission loss of 1 W would reverse the result.',
  },
} satisfies Pair
