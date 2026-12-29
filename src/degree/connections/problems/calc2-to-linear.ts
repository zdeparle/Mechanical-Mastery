import type {Pair} from '../types'

export default {
  from:'calc2', before:'10', to:'linear', after:'11',
  title:'A polishing line recirculates grit',
  setup:'A polishing line runs two separate grit-recovery tests. One collector uses a single channel and the other uses two. Each has its own return rates. A scale counts every gram on every pass, with no fresh grit added.',
  compare:'In the two-channel collector, do total mass and the error in the share p decay at the same rate?',
  reason:'Each pass retains 70% of the total mass. The excess mass A − 0.40(A + B) retains just 20% of its previous value. Dividing that excess by the remaining total gives the faster multiplier 0.20/0.70 = 2/7 for the share error. The single-channel test has only one multiplier.',
  recall:{
    kind:'number',
    prompt:'In a single-channel test, 10.0 g pass the scale initially. After each pass 60% of that pass’s mass returns for the next. What total would the scale accumulate over infinitely many passes?',
    label:'Accumulated mass', unit:'g', value:25, abs:0.01,
    slips:[
      {value:10, feedback:'This counts each grain once. The scale records returning material on every pass.'},
      {value:15, feedback:'This is the returning mass across all later passes. The initial pass also contributes.'},
    ],
    hint:'Write the first three scale increments, beginning with the initial pass.',
    solution:[
      {text:'Each pass contributes a fixed fraction of the preceding one.', math:'S=10+6+3.6+\\cdots\\quad(\\mathrm g)'},
      {text:'The ratio is below one. Sum the geometric series.', math:'S=\\frac{10}{1-0.60}=25\\ \\mathrm g'},
    ],
    check:'Across all passes the collector removes 40% of 25 g, exactly the 10 g originally supplied.',
  },
  apply:{
    kind:'choice',
    prompt:'In the separate two-channel test, the collector updates the surviving masses A and B simultaneously as shown. Start with A = 5 g and B = 0. Let p = A/(A + B). Which multiplier takes the signed difference between p and its limiting value from one pass to the next?',
    math:'\\begin{bmatrix}A_{n+1}\\\\B_{n+1}\\end{bmatrix}=\\begin{bmatrix}0.40&0.20\\\\0.30&0.50\\end{bmatrix}\\begin{bmatrix}A_n\\\\B_n\\end{bmatrix}',
    options:[
      {text:'1/5 per pass', feedback:'This is the smaller mass multiplier. The fraction also divides by the changing total.'},
      {text:'7/10 per pass', feedback:'This is the retained fraction of total mass. The split between channels follows a different law.'},
      {text:'2/7 per pass', feedback:'The excess A − 0.40(A + B) scales by 0.20 and the total scales by 0.70. Their ratio gives the multiplier.'},
      {text:'2/5 per pass', feedback:'This is the limiting share in A. It is the fixed point of the update for p.'},
    ],
    correct:2,
    hint:'Track the total mass and one independent difference, then divide the two updates.',
    solution:[
      {text:'Column sums give the change in total mass. Express the first row using the total and A.', math:'S\'=0.70S,\\qquad A\'=0.20A+0.20S,\\qquad p\'=\\frac{2p+2}{7}'},
      {text:'Here primes indicate the next pass. Solve for the fixed fraction and subtract it from both sides.', math:'p_*=\\frac25,\\qquad p\'-p_*=\\frac27(p-p_*)'},
    ],
    check:'The first pass leaves 2 g and 1.5 g. The share changes from 1 to 4/7, reducing its excess above 2/5 by the predicted factor.',
  },
} satisfies Pair
