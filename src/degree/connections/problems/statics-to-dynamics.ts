import drawings from '../../figures/connections/statics-to-dynamics'
import type {Pair} from '../types'

export default {
  drawings,
  from:'statics', before:'04', to:'dynamics', after:'09',
  title:'A sorting vane leaves its stop',
  setup:'A rigid 18 kg sorting vane pivots about a fixed frictionless pin in a vertical plane. In its horizontal starting position the mass center lies 0.400 m right of the pin. Use g = 10.0 m/s² and neglect air forces.',
  compare:'When the stop withdraws, which terms in the moment balance change immediately?',
  reason:'The stop’s moment disappears and the drive supplies a new couple. Gravity has the same moment at the instant of release, and the pin still has zero moment about itself. The resultant now accelerates the vane.',
  recall:{
    kind:'number',
    prompt:'A smooth stop 0.600 m right of the pin pushes vertically upward to hold the vane at rest. With no drive torque, find the signed vertical pin force on the vane, upward positive.',
    label:'Vertical pin force', unit:'N', value:60, abs:0.05,
    slips:[
      {value:120, feedback:'This is the upward stop force. The pin carries the remainder of the weight.'},
      {value:180, feedback:'The stop carries part of the load because the weight acts to the right of the pin.'},
    ],
    hint:'Eliminate the stop force by taking moments about its contact point.',
    solution:[
      {text:'The weight acts 0.200 m to the left of the stop. Take counterclockwise moments as positive.', math:'180(0.200)-R_y(0.600)=0'},
      {text:'Solve for the pin reaction.', math:'R_y=60\\ \\mathrm N'},
    ],
    check:'The stop supplies the other 120 N. Its 72 N·m moment about the pin balances gravity.',
  },
  apply:{
    kind:'number',
    prompt:'The stop withdraws without impulse. The vane starts from rest with a counterclockwise drive torque of 18.0 N·m. Its mass moment about the parallel axis through the mass center is 0.720 kg·m². Find the initial angular acceleration, positive counterclockwise.',
    label:'Angular acceleration', unit:'rad/s²', value:-15, abs:0.02,
    slips:[
      {value:-75, feedback:'The moments were taken about the fixed pin. Shift the inertia to the same axis.'},
      {value:-25, feedback:'The motor opposes the gravitational moment. Their magnitudes must be subtracted.'},
    ],
    hint:'Take moments about the fixed pin after release. Which inertia belongs on the right side?',
    solution:[
      {text:'Transfer the central inertia to the pivot axis.', math:'I_O=0.720+18(0.400)^2=3.60\\ \\mathrm{kg\\,m^2}'},
      {text:'The pin provides no couple. Include the drive and weight with their signs.', math:'\\alpha=\\frac{18.0-180(0.400)}{3.60}=-15.0\\ \\mathrm{rad/s^2}'},
    ],
    check:'The mass center starts with 6.0 m/s² downward acceleration. The pin still exerts an upward force.',
  },
} satisfies Pair
