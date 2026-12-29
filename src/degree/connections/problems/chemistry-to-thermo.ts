import type {Pair} from '../types'

export default {
  from:'chemistry', before:'05', to:'thermo', after:'03',
  title:'How much heat does the calibration bottle take?',
  setup:'A sealed rigid 6.00 L calibration bottle can hold an ideal mixture of nitrogen and argon. Use molar masses 28.0 and 40.0 g/mol respectively and R = 8.314 J/(mol·K). Ignore the bottle’s heat capacity.',
  compare:'Why do the separate mole counts matter when predicting the heat needed for a given temperature rise?',
  reason:'One mole of nitrogen and 0.100 mol of argon contribute different amounts of energy per kelvin. For this rigid bottle, subtract R from each molar constant-pressure heat capacity, weight by moles and integrate the sum over the 100 K rise.',
  recall:{
    kind:'number',
    prompt:'One fill contains 14.0 g of nitrogen and 10.0 g of argon at 300 K. What is the absolute partial pressure of argon?',
    label:'Argon partial pressure', unit:'kPa', value:103.925, abs:0.02,
    slips:[
      {value:311.775, feedback:'This is the total pressure. Argon accounts for one third of the moles in the mixture.'},
      {value:207.85, feedback:'That is the nitrogen contribution. The species have different molar masses.'},
    ],
    hint:'Each ideal gas in the mixture occupies the whole bottle. Count the argon atoms alone for the argon pressure contribution.',
    solution:[
      {text:'Convert the argon mass to 0.250 mol. Its contribution follows from the ideal gas law.', math:'p_{\\rm Ar}V=n_{\\rm Ar}RT=(0.250)(8.314)(300)=623.55\\ \\mathrm J'},
      {text:'One kilopascal times one liter is one joule. Dividing 623.55 J by 6.00 L gives 103.925 kPa.'},
    ],
    check:'There are twice as many nitrogen molecules as argon atoms, so nitrogen contributes twice the partial pressure at the same temperature.',
  },
  apply:{
    kind:'number',
    prompt:'Another fill contains 28.0 g of nitrogen and 4.00 g of argon. It warms from 300 to 400 K with no work transfer. Molar heat capacities at constant pressure in J/(mol·K) are 29.0 + 0.010(T − 300) for nitrogen and 20.8 for argon, with T in kelvin. How much heat enters the gas?',
    label:'Heat input', unit:'J', value:2243.46, abs:0.1,
    slips:[
      {value:3158, feedback:'These constant-pressure heat capacities describe enthalpy change. Subtract the ideal gas contribution to recover internal energy.'},
      {value:2118.6, feedback:'This is the nitrogen contribution alone. Even the smaller argon charge absorbs energy.'},
      {value:2193.46, feedback:'Holding the nitrogen value at its initial level misses the temperature dependence. Average the linear function across the interval.'},
    ],
    hint:'In a rigid bottle the heat changes internal energy. Convert each molar heat capacity to the one appropriate to that energy.',
    solution:[
      {text:'The amounts are 1.00 mol and 0.100 mol. Nitrogen’s linear heat capacity averages 29.5 across the interval. For each ideal species use the molar relation below.', math:'\\bar c_v=\\bar c_p-R'},
      {text:'Apply the 100 K rise to the total constant-volume heat capacity.', math:'Q=100[(29.5-8.314)+0.100(20.8-8.314)]=2243.46\\ \\mathrm J'},
    ],
    check:'The enthalpy increase is 3158 J. It exceeds the internal energy increase by 1.10R times the 100 K rise.',
  },
} satisfies Pair
