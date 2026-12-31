import type {Pair} from '../types'

export default {
  from:'calc2', before:'01', to:'statistics', after:'04',
  title:'An optical sorter times a pulse',
  setup:'A sorter bench records a calibration light pulse and then measures delays until a part is detected. Time t is entered in seconds. The pulse shape and the random detection delay have separate models.',
  compare:'What happens to the time weighting when the sorter records every late event at the cutoff?',
  reason:'The light-pulse average uses only energy inside its time window. The logger keeps every detection. All delays at or beyond 0.50 s contribute their full probability at that one time, adding 0.50 exp(−1.5) seconds to the mean.',
  recall:{
    kind:'number',
    prompt:'Calibration power is P(t) = 4 exp(−2t) W from t = 0 to 1. Find the energy-weighted time within this window, defined as the integral of tP divided by the integral of P.',
    label:'Energy-weighted time', unit:'s', value:0.3434823572503344, abs:0.0005,
    slips:[
      {value:0.5, feedback:'The full exponential tail would give this mean time. The one-second cutoff removes late energy.'},
      {value:0.29699707514508095, feedback:'That denominator uses the energy of an exponential continued indefinitely. Normalize the time moment by the energy inside the measured window.'},
    ],
    hint:'Differentiate t and integrate the exponential. Keep the boundary term at one second.',
    solution:[
      {text:'The pulse energy in the window is 2(1 − exp(−2)) J. Integration by parts gives its first time moment.', math:'\\int_0^1 4te^{-2t}\\,dt=[-2te^{-2t}]_0^1+2\\int_0^1 e^{-2t}\\,dt=1-3e^{-2}'},
      {text:'Divide by the captured energy to get a time.', math:'\\bar t=\\frac{1-3e^{-2}}{2(1-e^{-2})}\\simeq0.3435\\ \\mathrm s'},
    ],
    check:'Power decreases throughout the window, so the energy-weighted time should precede the midpoint.',
  },
  apply:{
    kind:'number',
    prompt:'During production the raw delay T has density 3 exp(−3t) for t ≥ 0 and zero otherwise. The logger stores 0.50 s for every delay at or above 0.50 s and records shorter delays exactly. Find the mean stored value over all cycles.',
    label:'Mean stored delay', unit:'s', value:0.2589566132838567, abs:0.0004,
    slips:[
      {value:0.3333333333333333, feedback:'This is the uncapped mean. The logger shortens every reading above its cap.'},
      {value:0.14739153320964182, feedback:'This accounts for short readings alone. Every late event contributes the full displayed cap.'},
    ],
    hint:'How much probability sits exactly at the maximum stored value?',
    solution:[
      {text:'The raw tail probability becomes a point mass at 0.50 s.', math:'P(T\\ge0.50)=e^{-1.5}'},
      {text:'Add its contribution to the time moment of the uncapped portion. The two endpoint terms cancel.', math:'\\int_0^{0.5}3te^{-3t}\\,dt+0.50e^{-1.5}=\\frac{1-e^{-1.5}}{3}\\simeq0.2590\\ \\mathrm s'},
    ],
    check:'The recorded mean is below both 0.50 s and the uncapped mean of one third of a second.',
  },
} satisfies Pair
