import type {Pair} from '../types'

export default {
  from:'computing', before:'10', to:'numerical', after:'04',
  title:'A tape tensioner finds its balance point',
  setup:'A tape winding machine sets a spring seat at a nonnegative distance x in millimeters. Its force residual R is continuous and strictly increasing, with zero indicating balance. The machine has two interchangeable springs.',
  compare:'What can a bracket tell you about the tensioner that it cannot tell you about the adjustment rule?',
  reason:'A bracket locates a balance point, while a check on the update map tells you whether an iterative adjustment stays in range and approaches it.',
  recall:{
    kind:'number',
    prompt:'For the first spring, readings at x = 1, 2, 2.5 and 3.5 mm are −8, −3, +0.25 and +8.25 N. Treat the seat positions as exact. Each force reading has an error of at most 0.50 N in magnitude. What is the width of the narrowest guaranteed root bracket with two sampled endpoints?',
    label:'Bracket width', unit:'mm', value:1.5, abs:0,
    slips:[
      {value:0.5, feedback:'The small positive reading at 2.5 mm could correspond to a negative true residual.'},
      {value:2.5, feedback:'The outer pair works. The 2 mm sample also guarantees a negative residual and shortens the bracket.'},
    ],
    hint:'Find which readings retain their signs for every allowed measurement error.',
    solution:[
      {text:'The 2 mm reading stays negative and the 3.5 mm reading stays positive. The interval for the middle reading contains zero.', math:'R(2.5)\\in[-0.25,0.75]\\ \\mathrm N'},
      {text:'Use the closest guaranteed opposite signs. Continuity puts a root between them.', math:'3.5-2=1.5\\ \\mathrm{mm}'},
    ],
    check:'The residual at 2.5 mm could have either sign without contradicting the increasing order.',
    context:'length limit',
    limitFeedback:{
      below:'No sampled pair that close guarantees a sign change. Check both extreme errors at each endpoint.',
      above:'Check the spacing of the sampled positions. Look for a closer pair whose signs hold throughout the allowed errors.',
    },
  },
  apply:{
    kind:'choice',
    prompt:'For the second spring an exact model gives R(x) = x² + 4x − 18 N, with numerical x in mm. Use G(x) = x − 0.10R(x), where the correction factor is in mm/N. On 2 ≤ x ≤ 3, what are the exact image interval and the maximum of |G′|?',
    options:[
      {text:'[2.60, 2.70] mm and 0.20.', feedback:'G increases from 2.60 to 2.70 while its slope decreases from 0.20 to zero.'},
      {text:'[2.60, 2.70] mm and 0.10.', feedback:'The image width divided by the starting width gives an average slope. The greatest local slope occurs at the left end.'},
      {text:'[2.00, 3.00] mm and 0.20.', feedback:'The original interval contains the image. Evaluate the endpoints to get the exact range.'},
      {text:'[2.00, 3.00] mm and 1.00.', feedback:'The largest scaled residual slope is one. Subtract it from the derivative of x when forming the update slope.'},
    ],
    correct:0,
    hint:'Differentiate the complete update. Use the sign of its derivative to locate the extreme images.',
    solution:[
      {text:'The derivative is nonnegative and decreases over the interval.', math:'G\'(x)=1-0.10(2x+4)=0.60-0.20x\\in[0,0.20]'},
      {text:'The image endpoints are G(2) = 2.60 and G(3) = 2.70 mm. The map stays inside the bracket and contracts distances by a factor of at most 0.20.'},
    ],
    check:'The positive root −2 + √22 is about 2.690 mm, inside the computed image.',
  },
} satisfies Pair
