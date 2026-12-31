import drawings from '../../figures/connections/measure-to-machine'
import type {Pair} from '../types'

export default {
  drawings,
  from:'measure', before:'03', to:'machine', after:'13',
  title:'Verifying grip force on a carton sealer',
  setup:'A carton sealer uses two load cells under one jaw. Their force readings add to the jaw force. A shared electronic reference can shift both readings in the same direction. The operating requirement concerns the force delivered to the carton during motion.',
  compare:'What must the measurement represent before you can compare its uncertainty interval with the requirement?',
  reason:'The requirement is for peak force during the specified moving closure. The static reading misses that event. The synchronized interval of 99.9 to 102.5 N includes the motion and straddles the limit. The earlier standard uncertainty by itself supplies no hard bound on a peak.',
  recall:{
    kind:'number',
    prompt:'Each load cell has independent repeat noise with standard deviation 0.50 N. One common zero error of standard uncertainty 0.30 N adds equally to both cells and is independent of the repeat noise. Find the standard uncertainty of a single summed reading.',
    label:'Standard uncertainty', unit:'N', value:0.9273618495495703, abs:0.0005,
    slips:[
      {value:0.8246211251235321, feedback:'This treats the two reference offsets as independent. They are the same offset in both channels.'},
      {value:0.7071067811865476, feedback:'The shared reference would cancel in a difference. The jaw force uses the sum.'},
    ],
    hint:'Write one symbol for the common zero error in both readings. What coefficient does this symbol have in their sum?',
    solution:[
      {text:'The two independent repeat terms add in variance. The shared zero error enters the sum twice with the same sign.', math:'u_F^2=2(0.50)^2+(2\\times0.30)^2=0.86\\ \\mathrm{N^2}'},
      {text:'Take the square root to obtain the standard uncertainty.', math:'u_F=0.92736\\ \\mathrm N'},
    ],
    check:'Averaging many readings at an unchanged zero setting could reduce repeat noise, but a 0.60 N shared contribution would remain in the sum.',
  },
  apply:{
    kind:'choice',
    prompt:'For one specified closure at line speed, peak jaw force must be at most 102 N. A static check reads 99.0 N with absolute error at most 0.6 N. During that closure, a synchronized peak measurement gives 101.2 N with a separate total error bound of ±1.3 N including dynamics. Accept only if the whole interval complies, reject only if none does. What should the review record?',
    options:[
      {text:'Accept using the static check’s upper endpoint.', feedback:'The static interval lies below the limit but does not bound force during a moving closure.'},
      {text:'Leave the moving closure unresolved.', feedback:'The relevant interval crosses 102 N. More precise evidence from the required operating condition could resolve it.'},
      {text:'Reject using the moving check’s upper endpoint.', feedback:'This upper endpoint prevents acceptance. Rejection also requires the lower endpoint to exceed the limit.'},
      {text:'Accept using the synchronized peak reading.', feedback:'The indicated peak is below the limit. The agreed rule also accounts for the measurement bound.'},
    ],
    correct:1,
    hint:'Identify the measurement taken under the required condition. Test both endpoints of its stated hard bound without adding a second uncertainty budget.',
    solution:[
      {text:'The static check describes a different state. Use the synchronized measurement for this closure.', math:'F_{\\rm peak}\\in[101.2-1.3,\\ 101.2+1.3]=[99.9,102.5]\\ \\mathrm N'},
      {text:'The interval contains both compliant and excessive values. Record an inconclusive result for the closure.'},
    ],
    check:'A verified error bound no greater than 0.8 N at this same indicated peak would put the upper endpoint at or below 102 N.',
  },
} satisfies Pair
