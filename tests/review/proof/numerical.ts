import type {Review} from '../../../src/degree/review/schema'

export default [
  {
    week: '01',
    rationale: 'The omitted square of the input change is one millionth. Its sign stays positive even when the perturbation reverses.',
    quantities: [[2*1.02*.001,.00204],[1.021**2-1.02**2,.002041],[1.02**2-1,.0404],[(1.021**2-1.02**2)/.0404,.050519802]],
  },
  {
    week: '02',
    rationale: 'Interchange the rows to solve the second component from the new bottom equation. Back substitution then gives the first component.',
    quantities: [[10-2*4,2],[7-1-4,2],[2*5,10],[2+5,7]],
  },
  {
    week: '03',
    rationale: 'Both powers are diagonal. The second unit vector has zero residual against 4 despite the presence of the larger diagonal entry.',
    quantities: [[Math.hypot(9*0-4*0,4*1-4*1),0],[(9*9)/(4*4),5.0625]],
  },
  {
    week: '04',
    rationale: 'Use a straight line with slope 5 through either extreme force reading. Its root lies on a different side at each extreme and reaches the bound on the larger side.',
    quantities: [[.08-.12,-.04],[.08+.12,.20],[.20/5,.04],[-(-.04)/5,.008]],
  },
  {
    week: '05',
    rationale: 'A unit conversion changes both the residual and its derivative. Squaring the raw entries weights the converted length by one million in a mixed numerical sum.',
    quantities: [[1**2+4**2,17],[2**2+1**2,5],[1000**2+4**2,1000016],[2000**2+1**2,4000001]],
  },
  {
    week: '06',
    rationale: 'The square-root-weighted columns have zero inner product. The two-point line has slope 2 and ordinary intercept 1.',
    quantities: [[(3*2+10)/4,4],[(3*5+21)/4,9],[5+(4-2)*(21-5)/(10-2),9],[3*(2-4)+(10-4),0]],
  },
  {
    week: '07',
    rationale: 'The linear predictor adds one quarter of the last rise to the last value. A common offset leaves the rise unchanged.',
    quantities: [[14+(14-6)/4,16],[14.4+(14.4-5.6)/4,16.6],[14.4+(14.4-6.4)/4-16,.4]],
  },
  {
    week: '08',
    rationale: 'Apply the two stencils to stationary positions perturbed at the signed limits. Their sums on a constant both vanish.',
    quantities: [[(-3*(-.02)+4*.02+.02)/.2,.8],[(.02+.02)/.2,.2],[(-3+4-1)/.2,0]],
  },
  {
    week: '09',
    rationale: 'Symmetric samples squared equal d²/3. Evaluate the fourth moment independently from the fifth power at both endpoints.',
    quantities: [[(3/Math.sqrt(3))**4,9],[6*9,54],[(3**5-(-3)**5)/5,97.2]],
  },
  {
    week: '10',
    rationale: 'An exact fifth-power defect model leaves one sixteenth after refinement. Applying the proposed ratio reduces the estimated local defect to the stated allowance.',
    quantities: [[2*.5**5,1/16],[(8.45-8.48)/15,-.002],[.002/.0000625,32],[Math.pow(32,-.2),.5],[.002*.5**5,.0000625,1e-12]],
  },
  {
    week: '11',
    rationale: 'Insert each pair of successive states into the average-rate balance. Compare with the analytical value at the final physical time.',
    quantities: [[9-.5*8*(9-3)/2,-3],[-3-.5*8*(-3+1)/2,1],[9*Math.exp(-8),.00302,.000005]],
  },
  {
    week: '12',
    rationale: 'Twice integrating the constant forcing gives endpoint 7 + 2s. The estimated slope cancels the discrepancy to the target.',
    quantities: [[1+1.5*4-11,-4],[1+3*2+1.5*4-11,2],[0-(-4)*3/6,2],[1+2*2+1.5*4,11]],
  },
  {
    week: '13',
    rationale: 'A loss of 30 K times 1.2 removes a 36 K equivalent change. An interior row has only two full-spacing neighbors.',
    quantities: [[50-3*.4*(50-20),14],[1-2*.4,.2]],
  },
  {
    week: '14',
    rationale: 'A piecewise linear cost with unequal slopes has one minimum and a corner. Compare both surviving options and confirm direct evaluation of the full list.',
    quantities: [[5*(7-4),15],[5*(7-6),5],[2*(9-7),4],[2*(10-7),6]],
  },
] satisfies Review[]
