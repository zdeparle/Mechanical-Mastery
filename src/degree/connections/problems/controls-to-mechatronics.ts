import type {Pair} from '../types'

export default {
  from:'controls', before:'09', to:'mechatronics', after:'10',
  title:'What did the cutter drive remember?',
  setup:'A cutter servo measures position error e in mm. At each tick it requests current q = Kₚe + z with Kₚ = 1.00 A/mm, then applies a limited current u. The controller then adds (0.20 A/mm)e to the stored current z unless (q − u)e is strictly positive. In that case z stays fixed.',
  compare:'Why might the controller’s last request differ from the value needed to predict the next drive current?',
  reason:'The first machine request is 1.40 A, but the drive reaches only 0.60 A. The next rate window is centered on that delivered value. The same shortfall freezes the stored contribution at 0.90 A, so the next request is 0.80 A and the drive can reach it.',
  recall:{
    kind:'choice',
    prompt:'A bench check applies only a ±2.00 A magnitude limit. The stored current starts at −1.70 A and the error is −0.30 mm. What is stored after this tick?',
    options:[
      {text:'−1.76 A.', feedback:'The request reaches the boundary exactly. With zero clipping difference, the signed increment is allowed.'},
      {text:'−1.70 A.', feedback:'That freezes at equality. Here the product has to be strictly positive for a freeze.'},
      {text:'−1.64 A.', feedback:'The increment has the sign of the error. Negative error reduces the stored current.'},
      {text:'−2.06 A.', feedback:'The proportional part enters the request only. Update the stored contribution from its own old value.'},
    ],
    correct:0,
    hint:'Compute the request before changing the state. Distinguish reaching the limit from exceeding it.',
    solution:[
      {text:'The request is −0.30 − 1.70 = −2.00 A. It passes unchanged through the limiter, so the freeze test gives zero.'},
      {text:'The integral contribution can change on this tick.', math:'z_{\\rm next}=-1.70+0.20(-0.30)=-1.76\\ \\mathrm A'},
    ],
    check:'If the same error persists, the following request would be −2.06 A. That later tick would clip.',
  },
  apply:{
    kind:'number',
    prompt:'On the machine, project each request onto the currents within ±2.00 A and within 0.400 A of the preceding applied value. Start with z = +0.900 A and preceding current +0.200 A. The next two errors are +0.500 and −0.100 mm. What current is applied on the second tick?',
    label:'Second applied current', unit:'A', value:0.8, abs:0.001,
    slips:[
      {value:0.9, feedback:'This allows the first integral increment because the request fits the magnitude limit. The rate limit also enters the freeze test.'},
      {value:0.78, feedback:'This includes the second integral update in the second command. The update belongs after the applied current is chosen.'},
      {value:0.6, feedback:'The first applied command stays in the rate calculation, but it does not replace the stored controller state.'},
    ],
    hint:'Intersect the magnitude and rate limits first. Use the resulting current in the freeze test before moving to the next tick.',
    solution:[
      {text:'The first request is 1.400 A. The allowed interval is −0.200 to +0.600 A. Applying +0.600 A makes the freeze product positive, so z stays at +0.900 A.'},
      {text:'The next allowed range is +0.200 to +1.000 A. The new request lies inside it.', math:'u_2=q_2=-0.100+0.900=+0.800\\ \\mathrm A'},
    ],
    check:'The command can rise while the error is negative because the previous command had been held below the request by the rate limit.',
  },
} satisfies Pair
