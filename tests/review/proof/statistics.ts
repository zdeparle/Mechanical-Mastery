import type {Review} from '../../../src/degree/review/schema'

export default [
  {
    week: '01',
    rationale: 'The three differences sum to zero. The squared deviations total 72 and the sample variance divides by two. Halve that estimate once more for a single reading’s variance.',
    quantities: [[((-6)**2+6**2)/2,36],[Math.sqrt(36/2),4.24,.005],[(5+10)-(11+10),-6]],
  },
  {
    week: '02',
    rationale: 'Subtracting the product of marginal rates leaves the product of the two line shares and the two rate differences, strictly positive here.',
    quantities: [[.5*(.1**2+.3**2),.05],[(.1+.3)/2,.20],[.2*.2,.04],[.5*.5*(.3-.1)**2,.01]],
  },
  {
    week: '03',
    rationale: 'Sum the three mutually exclusive placements of the first future hit and compare with the complementary probability of three misses.',
    quantities: [[.8*.2,.16],[.8**2*.2,.128],[.2+.16+.128,.488],[1-.8**3,.488]],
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
    rationale: 'An independent run mean of 16 has variance 9 + 64/16. Averaging four such means divides that whole quantity by four.',
    quantities: [[Math.sqrt(9+64/64),3.16,.005],[(9+64/16)/4,3.25],[Math.sqrt(3.25),1.80,.005]],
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
    rationale: 'Give all 68 concordant pairs either outcome. Both marginal totals change by the same amount, leaving their difference and the conditional sample unchanged.',
    quantities: [[(9-3)/80,.075],[9+3,12],[12*.5,6],[80-12,68]],
  },
  {
    week: '10',
    rationale: 'The four deviations are ±6 in the small table and ±24 after scaling. The denominator of V squared equals the full sample size.',
    quantities: [[4*6**2/30,4.8],[4*24**2/120,19.2],[Math.sqrt(4.8/120),.2],[Math.sqrt(19.2/480),.2]],
  },
  {
    week: '11',
    rationale: 'The two widths share the critical t value and the residual scale. At the sample center the slope contributes no uncertainty.',
    quantities: [[2/Math.sqrt(15),.516,.0005],[2*Math.sqrt(1+1/15),2.066,.0005],[Math.sqrt(1+1/15)*Math.sqrt(15),4]],
  },
  {
    week: '12',
    rationale: 'Check a one-unit increase in x in both coordinate systems. Terms without x cancel from each contrast.',
    quantities: [[7-2*3,1],[7-2*5,-3],[1-2*(5-3),-3]],
  },
  {
    week: '13',
    rationale: 'Apply weights 1, −1/2 and −1/2 to the independent group means. Their estimated variances are 1.5, 3 and 1, respectively.',
    quantities: [[18-(10+14)/2,6],[12/8+12/4/4+12/12/4,2.5],[18-(4*10+12*14)/(4+12),5]],
  },
  {
    week: '14',
    rationale: 'The difference of predictions is 3(A² − B²). It vanishes at the original design points and equals 3 at the proposed additional setting.',
    quantities: [[12+3*(-1)**2,15],[12+3*0**2,12],[3*(1**2-0**2),3]],
  },
] satisfies Review[]
