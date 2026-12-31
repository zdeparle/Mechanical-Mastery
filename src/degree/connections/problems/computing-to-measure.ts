import type {Pair} from '../types'

export default {
  from:'computing', before:'07', to:'measure', after:'13',
  title:'Did the vacuum gripper shorten pickup time?',
  setup:'A vacuum gripper logs cycle starts and pressure-threshold events on the same millisecond clock. Match by cycle identifier. A missing event has no timestamp. Shorter elapsed time is better.',
  compare:'Why does a missing timestamp matter even when the other measurements look consistent?',
  reason:'Cycle B supplies no elapsed time, so 24 ms describes only the matched cycles. The fourth head supplies a bound. It lost at least 9 ms with the new valve, limiting the four-head mean saving to at most 4 ms. Even a net slowdown remains possible.',
  recall:{
    kind:'number',
    prompt:'Cycles A, B, C and D start at 0, 80, 160 and 240 ms. The event file lists D at 260 ms, A at 28 ms and C at 184 ms. What is the mean elapsed time among cycles with both records?',
    label:'Mean recorded delay', unit:'ms', value:24, abs:0.01,
    slips:[
      {value:18, feedback:'Dividing by four silently gives the missing record a duration of zero.'},
      {value:72, feedback:'This is the sum of the complete durations. Divide by the number of matched cycles.'},
    ],
    hint:'Match by identifier before subtracting time. Keep a separate list of incomplete cycles.',
    solution:[
      {text:'A takes 28 ms, C takes 184 − 160 = 24 ms and D takes 260 − 240 = 20 ms. B has no usable stop time.'},
      {text:'Use only the three complete durations in both numerator and denominator.', math:'\\bar t=(28+24+20)/3=24\\ \\mathrm{ms}'},
    ],
    check:'Sorting by the order of arrival would pair different cycles. The average should fall between 20 and 28 ms.',
  },
  apply:{
    kind:'number',
    prompt:'In a new paired study, four heads take 50, 49, 53 and 51 ms with the old valve. The new valve takes 42, 40 and 45 ms on the first three. The recorder stops at 60 ms. The fourth event could occur at that instant or later. Find the upper endpoint for the mean saving across all four heads, old minus new.',
    label:'Largest mean saving', unit:'ms', value:4, abs:0,
    slips:[
      {value:8.333333333333334, feedback:'Excluding the slow record changes which heads the mean describes. Its missing value carries a known bound.'},
      {value:6.25, feedback:'A zero saving would mean the last head takes 51 ms on both valves. The new valve takes at least 60 ms.'},
      {value:8.5, feedback:'The final head is slower on the new valve. Its contribution to old minus new is negative.'},
    ],
    hint:'Use the smallest compatible delay on the fourth head. The comparison concerns all four heads, including the slowest record.',
    solution:[
      {text:'The three known savings are 8, 9 and 8 ms. The final head loses at least 60 − 51 = 9 ms.'},
      {text:'The largest possible saving occurs at the 60 ms boundary.', math:'\\bar d_{\\max}=\\frac{8+9+8-9}{4}=4.00\\ \\mathrm{ms}'},
    ],
    check:'A claim of at least 5 ms mean improvement across these four heads fails even in the most favorable compatible case.',
    context:'specified limit',
    limitFeedback:{
      below:'A larger saving is attainable. Recheck the four differences with the last event exactly at the recording cutoff.',
      above:'This mean needs the fourth event before the cutoff. Solve for that delay from your total saving and check it against the stop time.',
    },
  },
} satisfies Pair
