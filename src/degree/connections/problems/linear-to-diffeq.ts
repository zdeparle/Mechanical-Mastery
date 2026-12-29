import type {Pair} from '../types'

export default {
  from:'linear', before:'10', to:'diffeq', after:'08',
  title:'A buffered gauge lags its target',
  setup:'A displacement gauge tracks a target returning toward zero. The actual offset x and displayed offset y are in millimeters. For time in seconds, x′ = −3x and y′ = 2x − 2y. Either offset can have either sign.',
  compare:'Why can the display climb even when each individual mode decays?',
  reason:'A single mode keeps a fixed ratio between the readings. In a combination, a fast negative contribution can disappear before a slower positive one, so their sum can rise briefly.',
  recall:{
    kind:'choice',
    prompt:'Which starting pair (x,y) lies on the eigenvector direction with eigenvalue −3 s⁻¹?',
    options:[
      {text:'(1, 2) mm', feedback:'The second rate is −2 mm/s here. The required multiple of the second coordinate is −6 mm/s.'},
      {text:'(0, 1) mm', feedback:'This is a pure mode. Its multiplier is −2 s⁻¹.'},
      {text:'(2, −1) mm', feedback:'The second rate is +6 mm/s. The specified eigenvalue would require +3 mm/s.'},
      {text:'(1, −2) mm', feedback:'The rate vector (−3,6) mm/s is the required multiple of this pair.'},
    ],
    correct:3,
    hint:'The first row already has the specified multiplier. Apply the eigenvector condition in the second row.',
    solution:[
      {text:'Equate the second rate to −3y.', math:'2x-2y=-3y\\quad\\Rightarrow\\quad y=-2x'},
      {text:'A nonzero state on this line maintains its shape. The displayed offset has twice the magnitude of the actual offset and the opposite sign.'},
    ],
    check:'The two rates at (1,−2) have the same signed ratio as the offsets.',
  },
  apply:{
    kind:'number',
    prompt:'The target now starts at x = 6 mm with the display reset to y = 0. At what positive time does the display reach its maximum?',
    label:'Peak time', unit:'s', value:0.4054651081081644, abs:0.0005,
    slips:[
      {value:0.3333333333333333, feedback:'This is the target time constant. The display peaks where its own rate reaches zero.'},
      {value:0.5, feedback:'Using the display time constant alone ignores the time dependence of its input.'},
    ],
    hint:'Solve the target equation first. The display follows a first-order equation with that known forcing.',
    solution:[
      {text:'Multiply the display equation by exp(2t) and integrate from zero.', math:'x=6e^{-3t},\\qquad(e^{2t}y)\'=12e^{-t},\\qquad y=12(e^{-2t}-e^{-3t})'},
      {text:'The display rises while below x. Their unique crossing gives the maximum.', math:'y=x\\quad\\Rightarrow\\quad e^t=3/2,\\qquad t=\\ln(3/2)\\ \\mathrm s\\simeq0.4055\\ \\mathrm s'},
    ],
    check:'The display starts with rate +12 mm/s, stays positive for positive time and eventually returns to zero.',
  },
} satisfies Pair
