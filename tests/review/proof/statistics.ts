import type {Review} from '../../../src/degree/review/schema'

export default [
  {
    week: '01',
    rationale: 'The three differences sum to zero. The squared deviations total 72 and the sample variance divides by two. Halve that estimate once more for a single reading’s variance.',
    quantities: [[((-6)**2+6**2)/2,36],[Math.sqrt(36/2),4.24,.005],[(5+10)-(11+10),-6]],
  },
  {
    week: '02',
    rationale: 'Each reviewed part belongs to one line. The probability of matching labels is the sum of the joint match-and-line probabilities. This does not require the two inspectors to work independently.',
    quantities: [[(.86-.8)/(.96-.8),.375],[375*.96,360],[625*.80,500],[(360+500)/1000,.86]],
  },
  {
    week: '03',
    rationale: 'The probability of five consecutive misses and a hit includes the initial four misses. Divide by the probability of those four observed misses to rebase the probability at the pause.',
    quantities: [[.65*.35,.2275],[.65**5*.35,.041,.0005],[.65**5*.35/.65**4,.2275],[4+2,6]],
  },
  {
    week: '04',
    rationale: 'Eliminate scale to write survival at a multiple c of the median as 2 raised to minus c to the power β. The two medians coincide while the tails differ.',
    quantities: [[900/Math.log(2),1298,.5],[900/Math.sqrt(Math.log(2)),1081,.5],[Math.exp(-2*Math.log(2)),.25],[Math.exp(-4*Math.log(2)),1/16]],
  },
  {
    week: '05',
    rationale: 'For infinitesimal variations differentiate the log of the ratio to get the difference of fractional changes. The variance of that difference yields the result.',
    quantities: [[Math.sqrt(2*.03**2-2*.5*.03*.03),.03],[100*Math.hypot(.03,.03),4.24,.005],[2*.03**2-2*.03*.03,0]],
  },
  {
    week: '06',
    rationale: 'Within-run centering removes a common offset. Independent recording noise contributes its variance divided by repeat count to each mean. Recover the shared variance by subtracting this term from the across-run variance.',
    quantities: [[36/9,4],[13-36/9,9],[Math.sqrt(13-36/9),3]],
  },
  {
    week: '07',
    rationale: 'Evaluate a symmetric two-point corrected error of −1 or +5 µm with equal probabilities. It has mean 2, variance 9 and mean square 13.',
    quantities: [[5**2-3**2,16],[((-1)**2+5**2)/2,13],[(5-1)/2,2],[3**2+4**2,25]],
  },
  {
    week: '08',
    rationale: 'Integrate the constant density one half over the two disjoint tail intervals and compare with the upper-tail area alone.',
    quantities: [[(1-.92)/2,.04],[2*(1-.92)/2,.08]],
  },
  {
    week: '09',
    rationale: 'Count the union of failures once to find the double passes, then add the double failures. The bounds are attainable by constructing coincident or disjoint sets of five out of fifty.',
    quantities: [[1-2*.10,.80],[50-2*5,40],[50-2*5+2*5,50],[50-2*5+2*2,44],[44/50,.88]],
  },
  {
    week: '10',
    rationale: 'The four deviations are ±6 in the small table and ±24 after scaling. The denominator of V squared equals the full sample size.',
    quantities: [[4*6**2/30,4.8],[4*24**2/120,19.2],[Math.sqrt(4.8/120),.2],[Math.sqrt(19.2/480),.2]],
  },
  {
    week: '11',
    rationale: 'The fitted value at the design center and the new average use disjoint independent errors. Their coefficient vectors have squared lengths 1/n and 1/m. Add their variances.',
    quantities: [[3/Math.sqrt(25),.6],[3*Math.sqrt(1/25+1/25),.85,.005]],
  },
  {
    week: '12',
    rationale: 'Check a one-unit increase in x in both coordinate systems. Terms without x cancel from each contrast.',
    quantities: [[7-2*3,1],[7-2*5,-3],[1-2*(5-3),-3]],
  },
  {
    week: '13',
    rationale: 'Apply Cauchy–Schwarz to the absolute contrast weights divided by square-root counts and to the square-root counts. The lower bound is the variance times the squared sum of absolute weights over the total count. Equality gives the stated allocation.',
    quantities: [[16*(1/12+1/24+1/24),8/3],[16*(1/8+1/32+1/32),3],[16*(1+.5+.5)**2/24,8/3]],
  },
  {
    week: '14',
    rationale: 'Observe that each squared column takes the same values at all five original settings. One off-axis point separates those columns. A separate lack-of-fit test also requires pure error and more distinct settings than fitted parameters.',
    quantities: [[12+3*(-1)**2,15],[12+3*0**2,12],[3*(1**2-0**2),3]],
  },
] satisfies Review[]
