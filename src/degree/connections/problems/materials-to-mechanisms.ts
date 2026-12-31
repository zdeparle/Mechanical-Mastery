import drawings from '../../figures/connections/materials-to-mechanisms'
import type {Pair} from '../types'

export default {
  drawings,
  from:'materials', before:'10', to:'mechanisms', after:'10',
  title:'A moving bending load on a burnishing spindle',
  setup:'A burnishing spindle runs inside a rotating pressure head. At one marked shaft surface point the bending stress varies sinusoidally with the angle between the mark and the head’s load direction. There is one stress cycle per relative revolution. Use steady rotation without vibration.',
  compare:'What must you know about the load and the spindle before converting cycles to running hours?',
  reason:'Track the material point relative to the load direction. Because both turn the same way, the point gains 1200 − 900 = 300 revolutions per minute on the load. One bending cycle per relative turn gives 18,000 cycles per operating hour.',
  recall:{
    kind:'choice',
    prompt:'A calibration record shows a steady tensile stress of 20 MPa plus a sinusoidal bending component of amplitude 70 MPa. Which pair gives the stress range and stress ratio R = minimum divided by maximum?',
    options:[
      {text:'140 MPa and R = −5/9', feedback:'The difference is twice the amplitude. The compressive minimum makes the ratio negative.'},
      {text:'70 MPa and R = −5/9', feedback:'The ratio fits. Seventy MPa is the distance from the mean to one extreme.'},
      {text:'140 MPa and R = +5/9', feedback:'Taking absolute values discards the compressive part of the cycle. The minimum is negative.'},
      {text:'70 MPa and R = +5/9', feedback:'The amplitude is half the range, and the minimum stress lies below zero.'},
    ],
    correct:0,
    hint:'Write the two endpoints of the recorded stress before taking either a difference or a ratio.',
    solution:[
      {text:'The tensile offset shifts both endpoints equally.', math:'\\sigma_{\\max}=20+70=90\\ \\mathrm{MPa},\\quad \\sigma_{\\min}=20-70=-50\\ \\mathrm{MPa}'},
      {text:'The range spans both sides of zero. Use signed endpoints in the ratio.', math:'\\Delta\\sigma=90-(-50)=140\\ \\mathrm{MPa},\\qquad R=-50/90=-5/9'},
    ],
    check:'A zero mean would give R = −1 at this amplitude. The positive mean moves R closer to zero while leaving the range unchanged.',
  },
  apply:{
    kind:'number',
    prompt:'In service the spindle turns at 1200 rpm and the head’s load direction turns at 900 rpm in the same sense. The fitted reference life for this local waveform is 1.08 million cycles. Starting at zero usage, how many running hours bring linear fatigue usage to 0.60?',
    label:'Running time', unit:'h', value:36, abs:0.02,
    slips:[
      {value:9, feedback:'This duration would fit a load direction fixed to the housing. The head turns in the same sense as the shaft.'},
      {value:5.142857142857143, feedback:'Adding the two speeds would describe opposite directions of rotation. Here the load follows the spindle.'},
    ],
    hint:'Track the marked point relative to the rotating load. Divide the allocated cycle count by the cycles per operating hour.',
    solution:[
      {text:'The marked point gains 300 revolutions on the head every minute. This produces 18,000 stress cycles per hour.', math:'f_{\\rm cycles}=60(1200-900)=18\\,000\\ \\mathrm{h^{-1}}'},
      {text:'Linear usage counts a fraction of the reference cycles.', math:'t=\\frac{0.60(1.08\\times10^6)}{18\\,000}=36.0\\ \\mathrm h'},
    ],
    check:'At matching speeds this particular stress would be steady at each material point. The cycle model does not identify other damage mechanisms or guarantee an operating life.',
  },
} satisfies Pair
