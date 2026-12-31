import drawings from '../../figures/connections/circuits-to-measure'
import type {Pair} from '../types'

export default {
  drawings,
  from:'circuits', before:'04', to:'measure', after:'05',
  title:'How much does the recorder load a valve sensor?',
  setup:'A valve stem moves the wiper of a 5.00 kΩ resistive track. An ideal voltage source excites the top and the bottom is grounded. Neglect contact resistance. During each electrical test the stem stays fixed.',
  compare:'How does the wiper resistance affect the reading once the cable is attached?',
  reason:'The wiper and the recorder form a voltage divider that retains 80% at low frequency. As frequency rises, the cable draws more current through the wiper resistance. At 1 kHz only about 67.74% of the open-circuit amplitude remains.',
  recall:{
    kind:'number',
    prompt:'The wiper splits the track into 4.00 kΩ above and 1.00 kΩ below. With the recorder disconnected, what is the Thévenin resistance from the wiper to ground?',
    label:'Source resistance', unit:'kΩ', value:0.8, abs:0.002,
    slips:[
      {value:5, feedback:'That is the end-to-end track resistance. The measurement starts at the wiper.'},
      {value:1, feedback:'The lower segment gives one path. The upper segment also returns to ground through the suppressed source.'},
    ],
    hint:'Suppress the independent voltage source and trace both current paths from the wiper.',
    solution:[
      {text:'Replacing the ideal voltage source by a short puts both ends of the track at ground. The two segments are now in parallel.'},
      {text:'A 1.00 V test signal at the wiper would draw 0.250 mA through the upper segment and 1.00 mA through the lower.', math:'R_s=\\frac{1.00\\ \\mathrm V}{1.25\\ \\mathrm{mA}}=0.800\\ \\mathrm{k\\Omega}'},
    ],
    check:'Both current paths conduct, so the result must be less than the smaller 1.00 kΩ segment.',
  },
  apply:{
    kind:'number',
    prompt:'At midtravel the segments are equal. The recorder input has 5.00 kΩ of resistance and its cable adds 100 nF of capacitance, both from wiper to ground. For a 1.00 kHz sinusoidal excitation in steady state, what percentage of the open-circuit wiper amplitude reaches the recorder?',
    label:'Amplitude retained', unit:'%', value:67.73864127718643, abs:0.01,
    slips:[
      {value:80, feedback:'That is the DC ratio. The capacitor also conducts at 1.00 kHz.'},
      {value:84.67330159648304, feedback:'This fraction is relative to the loaded DC response. The requested reference is the unloaded wiper.'},
    ],
    hint:'Separate the DC loading factor from the additional attenuation due to capacitance. Include the recorder resistance when finding the time constant.',
    solution:[
      {text:'At midtravel the source resistance is 1.25 kΩ. A 5.00 kΩ load retains 0.800 at DC. The capacitor sees 1.00 kΩ in parallel combination, giving τ = 100 μs.'},
      {text:'Use the magnitude of the resulting first-order response at the excitation frequency.', math:'100|H|=\\frac{80}{\\sqrt{1+(2\\pi\\,1000\\,10^{-4})^2}}\\approx67.74'},
    ],
    check:'Even at low frequency the recorder retains only 80%. Cable capacitance can reduce the amplitude further.',
  },
} satisfies Pair
