import type {Pair} from '../types'

export default {
  from:'thermo', before:'11', to:'energy', after:'04',
  title:'What power should the process compressor draw?',
  setup:'A compressor supplies a glass-forming line. Treat the compressor as steady and adiabatic. Use stagnation enthalpy, negligible elevation change and no mechanical loss between the shaft and the gas. The map reports compressor isentropic efficiency.',
  compare:'Where do you need corrected flow and where do you need actual mass flow?',
  reason:'Corrected flow selects the efficiency from the map, while actual mass flow carries the enthalpy increase.',
  recall:{
    kind:'number',
    prompt:'At a benchmark pressure ratio the inlet enthalpy is 290 kJ/kg and the isentropic outlet would be 374 kJ/kg. Efficiency is 75.0% and actual flow is 0.400 kg/s. What shaft input power is required?',
    label:'Shaft input', unit:'kW', value:44.8, abs:0.02,
    slips:[
      {value:25.2, feedback:'Multiplying the reversible rise by efficiency makes the required work smaller than the reversible minimum.'},
      {value:33.6, feedback:'This is the ideal power. Use the measured efficiency for the actual shaft requirement.'},
    ],
    hint:'At the same outlet pressure an actual compressor needs a larger enthalpy rise than its reversible reference.',
    solution:[
      {text:'The reversible rise is 84 kJ/kg. The compressor efficiency compares this rise to the actual rise.', math:'\\Delta h=\\frac{374-290}{0.750}=112\\ \\mathrm{kJ/kg}'},
      {text:'Each second 0.400 kg passes through, so the shaft supplies 0.400 × 112 = 44.8 kW.'},
    ],
    check:'The reversible power is 33.6 kW. It is 75% of the predicted shaft input.',
  },
  apply:{
    kind:'number',
    prompt:'At another operating point the actual flow is 0.440 kg/s. Inlet stagnation conditions are 432 K and 96.0 kPa absolute. On the applicable corrected speed line the efficiency varies linearly from 72% at 0.400 kg/s corrected to 80% at 0.600 kg/s corrected. The isentropic rise is 93.6 kJ/kg. What shaft power is required? Use the map correction below.',
    math:'\\dot m_c=\\dot m\\frac{\\sqrt{T_t/(300\\ \\mathrm K)}}{p_t/(100\\ \\mathrm{kPa})}',
    label:'Mapped shaft input', unit:'kW', value:52.8, abs:0.02,
    slips:[
      {value:66, feedback:'The corrected flow locates the point on the map. Only 0.440 kg crosses the stage each second.'},
      {value:55.95652173913043, feedback:'Using actual flow as the map coordinate misreads the efficiency. Correct the inlet conditions first.'},
      {value:32.12352, feedback:'The efficiency is ideal rise divided by actual rise. Compression requires extra work.'},
    ],
    hint:'Locate the operating point using the corrected coordinate, interpolate efficiency, then return to the physical flow rate.',
    solution:[
      {text:'The correction multiplies 0.440 by 1.20/0.96, giving 0.550 kg/s. This is three quarters of the way along the measured segment.', math:'\\eta=0.72+\\frac{0.550-0.400}{0.600-0.400}(0.80-0.72)=0.780'},
      {text:'The gas gains 120 kJ/kg. Use the actual rate crossing the compressor.', math:'P_s=0.440(93.6)/0.780=52.8\\ \\mathrm{kW}'},
    ],
    check:'The corrected point lies inside the measured interval. Using corrected flow again for energy transport would count more gas than is present.',
  },
} satisfies Pair
