import drawings from '../../figures/connections/linear-to-numerical'
import type {Pair} from '../types'

export default {
  drawings,
  from:'linear', before:'09', to:'numerical', after:'06',
  title:'A lens centering gauge warms up',
  setup:'A lens centering gauge watches a fixed reference. Each signed deviation is the displayed center minus the true center in micrometers. Treat calibration times as exact.',
  compare:'How do unequal weights change the condition that makes a residual orthogonal to the fitted model?',
  reason:'In the first fit the residuals sum to zero. In the second, each residual contributes with its weight. The weighted residuals sum to zero and their time-weighted sum vanishes too.',
  recall:{
    kind:'number',
    prompt:'After warm-up three deviations are +3, −4 and +7 μm. Fit a single constant display bias by ordinary least squares. What signed bias does the fit give?',
    label:'Display bias', unit:'μm', value:2, abs:0.002,
    slips:[
      {value:-2, feedback:'That is the correction to add to the display. The bias has the sign of the fitted display error.'},
      {value:3, feedback:'This median minimizes absolute deviations. The problem specifies squared residuals.'},
    ],
    hint:'The design matrix has one column consisting entirely of ones.',
    solution:[
      {text:'The residual must be orthogonal to the constant column.', math:'(3-b)+(-4-b)+(7-b)=0'},
      {text:'The signed readings sum to 6 μm, so b = +2 μm.'},
    ],
    check:'The residuals +1, −6 and +5 μm sum to zero.',
  },
  apply:{
    kind:'number',
    prompt:'In a cold-start trial, deviations at t = 0, 1 and 2 minutes are 2, 5 and 4 μm. Fit b + ct using weights 4, 1 and 1 multiplying the squared residuals. What initial bias b does this model predict?',
    label:'Fitted initial bias', unit:'μm', value:2.1904761904761907, abs:0.003,
    slips:[
      {value:2.8333333333333335, feedback:'This fits a weighted constant with no drift. The slope also participates in the intercept equation.'},
      {value:2.6666666666666665, feedback:'This is the initial bias from the unweighted line. The first reading has four times the weight of either later reading.'},
    ],
    hint:'Set the weighted sums of residuals and of time times residual to zero.',
    solution:[
      {text:'Use one factor of each weight in the two normal equations.', math:'6b+3c=17,\\qquad3b+5c=13'},
      {text:'Five times the first equation minus three times the second removes c.', math:'21b=46,\\qquad b\\simeq2.1905\\ \\mathrm{\\mu m}'},
    ],
    check:'The slope is 9/7 μm per minute. The fit comes closer to the first point than the ordinary line because that point receives more weight.',
  },
} satisfies Pair
