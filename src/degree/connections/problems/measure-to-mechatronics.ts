import drawings from '../../figures/connections/measure-to-mechatronics'
import type {Pair} from '../types'

export default {
  drawings,
  from:'measure', before:'06', to:'mechatronics', after:'04',
  title:'Why does a balancing spindle show a false vibration?',
  setup:'A balancing spindle’s recorder normally alternates between an accelerometer and a drive monitor. Each channel is then sampled uniformly. A separate diagnostic mode can read the same channel repeatedly. Ignore noise, clipping and quantization.',
  compare:'How could you tell a folded frequency from the effect of the previous channel’s voltage?',
  reason:'Changing the sampling frequency can move a folded peak. In the steady-input test there is no peak to fold. If the readings drift toward the input on successive acquisitions, the previous channel left charge on the capacitor.',
  recall:{
    kind:'choice',
    prompt:'A single 2550 Hz sinusoid reaches the accelerometer input. The recorder performs 3600 conversions each second, alternating channels one for one. What positive frequency appears in the accelerometer’s first Nyquist interval?',
    options:[
      {text:'1050 Hz.', feedback:'This uses the full converter rate. Only alternate samples belong to the accelerometer.'},
      {text:'150 Hz.', feedback:'This is the distance to a fold at 2700 Hz. Measure instead from the nearest integer multiple of the sampling rate.'},
      {text:'750 Hz.', feedback:'The nearest multiple of the 1800 Hz channel rate is 1800 Hz itself. The tone is 750 Hz away.'},
      {text:'900 Hz.', feedback:'That is the upper edge of the first Nyquist interval. The tone maps inside the interval.'},
    ],
    correct:2,
    hint:'Separate consecutive converter events from consecutive accelerometer samples. A real tone folds about half the channel rate.',
    solution:[
      {text:'Each channel receives 1800 samples per second. Its first Nyquist interval extends to 900 Hz.'},
      {text:'Subtract one full cycle per channel sample. The remaining frequency is already below 900 Hz.', math:'f_a=|2550-1800|=750\\ \\mathrm{Hz}'},
    ],
    check:'A source at 750 Hz could produce the same real samples with the same phase. Changing the clock helps distinguish the two.',
  },
  apply:{
    kind:'number',
    prompt:'In diagnostic mode, hold the accelerometer at 1.20 V. Start the sampling capacitor at either 3.40 V or 0.20 V from the monitor. Read the accelerometer twice in succession. Each acquisition retains 20% of the preceding voltage error. The capacitor keeps its charge between reads. How far apart are the two possible second readings?',
    label:'Second-reading spread', unit:'mV', value:128, abs:0.1,
    slips:[
      {value:640, feedback:'This is the separation after a single acquisition. The next read starts from that smaller separation.'},
      {value:88, feedback:'This is the high-history error relative to 1.20 V. The low history still has a negative error.'},
      {value:40, feedback:'This is the low-history error magnitude alone. Compare the two capacitor voltages with each other.'},
    ],
    hint:'Follow the difference between two voltage histories. Each acquisition reduces that difference by the same factor.',
    solution:[
      {text:'The two starting voltages differ by 3.20 V. After one acquisition their difference is 0.640 V.'},
      {text:'No other channel intervenes, so the residual shrinks again.', math:'\\Delta V_2=(3.40-0.20)(0.20)^2=0.128\\ \\mathrm V'},
    ],
    check:'The two second readings are 1.288 V and 1.160 V. Their 128 mV separation persists even with no varying signal to alias.',
  },
} satisfies Pair
