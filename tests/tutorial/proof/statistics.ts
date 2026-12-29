import type {Evidence} from '../../../src/degree/tutorial/schema'

export default [
  {
    week: '01', start: 0, pause: 2,
    why: 'The inverse inclusion fractions are 40 and 10. A proportional allocation makes inclusion probabilities equal and therefore gives the desired shares in the ordinary sample mean.',
    quantities: [[800/20,40],[200/20,10],[40*800/1000,32],[(32*102+8*112)/40,104]],
  },
  {
    week: '02', start: 2, pause: 1,
    why: 'The conditional event is a flag, so true and false alarms both enter the denominator. At unchanged sensitivity and prevalence a false-positive rate of 0.004 makes the true-flag probability larger than the false-flag probability.',
    quantities: [[.98*.005/(.98*.005+.02*.995),49/248],[9950*.004,39.8],[.98*.005/(.98*.005+.004*.995),49/88.8]],
  },
  {
    week: '03', start: 1, pause: 0,
    why: 'The first belt avoids exactly one penalty whenever demand is positive. The carrying charge is incurred even during zero-demand visits, so its break-even value equals the unconditional expected saving.',
    quantities: [[.3+.1,.4],[50*(.3+.1),20],[50*(.3+2*.1),25],[20+50*.1,25]],
  },
  {
    week: '04', start: 0, pause: 2,
    why: 'Equal energy widths cover unequal speed lengths under the square-root inverse. The cumulative function has no discontinuity at zero and hence no atom there.',
    quantities: [[Math.sqrt(1)/3,1/3],[(3-Math.sqrt(8))/3,.057190958,1e-9],[Math.sqrt(.0001)/3,1/300]],
  },
  {
    week: '05', start: 2, pause: 1,
    why: 'The covariance cross term has the sign of the correlation for positive sensitivities. At perfect anticorrelation the variance reduces to the square of the difference of the two standard-deviation contributions.',
    quantities: [[2**2+5**2+2*.4*2*5,37],[2**2+5**2-2*.4*2*5,21],[Math.sqrt(2**2+5**2-2*2*5),3]],
  },
  {
    week: '06', start: 0, pause: 2,
    why: 'The covariance for two draws without replacement is minus the population variance divided by 99. Finite-lot sampling variance vanishes at a census, while lot-to-lot sampling remains relevant for a process target.',
    quantities: [[Math.sqrt((64*25-64*63*25/99)/64**2),.37688918,1e-8],[(100*25-100*99*25/99)/100**2,0]],
  },
  {
    week: '07', start: 2, pause: 1,
    why: 'With fixed known spread the center is random and the two-sided width equals twice a fixed multiplier times σ/√n. Increasing n from 36 to 144 halves that width.',
    quantities: [[2*1.96*6/Math.sqrt(36),3.92],[2*1.96*6/Math.sqrt(144),1.96]],
  },
  {
    week: '08', start: 1, pause: 0,
    why: 'A post hoc choice takes the union of two disjoint tail events. Normal symmetry preserves a two-sided probability under reflection while reversing the planned one-sided evidence.',
    quantities: [[.05+.05,.10],[(18.2-20)/(4/Math.sqrt(16)),-1.8],[2*(1-.96407),.07186],[1-(1-.96407),.96407]],
  },
  {
    week: '09', start: 0, pause: 2,
    why: 'The independent difference has variance equal to the sum of the two squared standard errors. Halving the larger summand gives the greater reduction when a whole lot count can be doubled.',
    quantities: [[3**2/12+4**2/16,1.75],[9/12-9/24,.375],[16/16-16/32,.5]],
  },
  {
    week: '10', start: 2, pause: 1,
    why: 'Under the sharp null the random subset has a fixed size and the failed items are fixed. Counting allocations at least one away from the expected count adds the symmetric extreme of zero failures in A.',
    quantities: [[4*2/8,1],[4/8*3/7,15/70],[2*4/8*3/7,3/7]],
  },
  {
    week: '11', start: 1, pause: 0,
    why: 'Fitted-center uncertainty at the mean decreases inversely with the training count. Averaging new independent errors divides only their contribution by four while leaving the fitted-center component unchanged.',
    quantities: [[1.2/5,.24],[1.2+.24,1.44],[1.2/5+1.2/4,.54]],
  },
  {
    week: '12', start: 2, pause: 2,
    why: 'Projecting z off x changes its load cross-product to 4 − 8·14/10, which is negative. An exact duplicate leaves zero independent variation and collapses the fitted predictor contribution to the sum of the slopes.',
    quantities: [[4-8*14/10,-7.2],[(4-8*14/10)/(10-8**2/10),-2],[10*10-10**2,0]],
  },
  {
    week: '13', start: 0, pause: 1,
    why: 'Within-part averaging reduces independent errors while leaving the part effect intact. In a difference on the same part the shared effect cancels and the independent variances add.',
    quantities: [[(41-5)/4,9],[9+5/4,10.25],[2*(9+5)-2*9,10]],
  },
  {
    week: '14', start: 2, pause: 0,
    why: 'The operator can compare conditional means within each B level. A mandatory common A requires averaging those effects using the actual run mix, which favors the positive change.',
    quantities: [[6-2,4],[3-7,-4],[.75*6+.25*3-(.75*2+.25*7),2]],
  },
] satisfies Evidence[]
