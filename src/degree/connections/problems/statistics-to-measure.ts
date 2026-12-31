import drawings from '../../figures/connections/statistics-to-measure'
import type {Pair} from '../types'

export default {
  drawings,
  from:'statistics', before:'05', to:'measure', after:'03',
  title:'Do both sides of the clamp carry their share?',
  setup:'Two force buttons measure the left and right reactions of a clamping jaw. Their sum gives total grip. Their difference measures imbalance. Treat all listed uncertainties as standard deviations unless a multiplier is specified.',
  compare:'When does subtracting the two channels remove the effect of their common reference?',
  reason:'A common shift cancels only when the two channels have equal sensitivity to it. Otherwise the difference retains the shared error scaled by the difference in sensitivities.',
  recall:{
    kind:'number',
    prompt:'The left and right errors have standard deviations 2.00 N and 3.00 N and correlation +0.250. Find the standard uncertainty in total grip.',
    label:'Grip uncertainty', unit:'N', value:4, abs:0.005,
    slips:[
      {value:3.605551275463989, feedback:'That would fit uncorrelated errors. Include the positive covariance.'},
      {value:3.1622776601683795, feedback:'This uses the variance of a difference. Both reactions enter grip with the same sign.'},
      {value:5, feedback:'Adding the standard deviations directly corresponds to perfectly correlated errors of the same sign.'},
    ],
    hint:'Add the two variances and include the covariance twice before taking a square root.',
    solution:[
      {text:'The positive correlation gives a covariance of 0.250 × 2 × 3 = 1.50 N².'},
      {text:'Both measurements have coefficient +1 in the grip model.', math:'u_G=\\sqrt{2^2+3^2+2(1.50)}=4.00\\ \\mathrm N'},
    ],
    check:'The result exceeds the independent value of about 3.61 N and stays below 5 N for perfect positive correlation.',
  },
  apply:{
    kind:'choice',
    prompt:'After a readout change, the left and right errors are r + a and 2r + b. The three independent terms r, a and b have standard uncertainties 3, 2 and 2 N respectively. The measured left-minus-right difference is +18 N. Pass only if the entire interval formed with multiplier 2 lies within ±27 N. Which upper endpoint and decision follow?',
    options:[
      {text:'32.56 N, hold.', feedback:'This treats the two appearances of r as independent. Collect the common term before combining uncertainties.'},
      {text:'36.87 N, hold.', feedback:'Adding the reference sensitivities would describe total grip. The decision concerns the difference.'},
      {text:'23.66 N, pass.', feedback:'Complete cancellation of the reference would require equal sensitivities. The right channel responds twice as strongly.'},
      {text:'26.25 N, pass.', feedback:'One copy of r remains in the difference. The expanded interval just fits inside the acceptance limits.'},
    ],
    correct:3,
    hint:'Subtract the two error models symbolically. Combine the independent terms left in the result.',
    solution:[
      {text:'Subtracting gives −r + a − b. The shared contribution is reduced, yet still present.', math:'u_D=\\sqrt{3^2+2^2+2^2}=\\sqrt{17}\\ \\mathrm N'},
      {text:'The required interval runs from about 9.75 N to 26.25 N. Both endpoints lie inside the allowed range.'},
    ],
    check:'The upper endpoint clears the limit by about 0.75 N. Assuming complete cancellation would overstate that margin.',
  },
} satisfies Pair
