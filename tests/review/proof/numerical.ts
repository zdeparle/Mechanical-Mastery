import type {Review} from '../../../src/degree/review/schema'

export default [
  {
    week: '01',
    rationale: 'The omitted square of the input change is one millionth. Its sign stays positive even when the perturbation reverses.',
    quantities: [[2*1.02*.001,.00204],[1.021**2-1.02**2,.002041],[1.02**2-1,.0404],[(1.021**2-1.02**2)/.0404,.050519802]],
  },
  {
    week: '02',
    rationale: 'Reconstruct both residuals with an explicit load and force pair. Subtracting the independently updated prediction gives the same signed components as subtracting the force increment.',
    quantities: [[8-5,3],[4-5,-1],[8-(5+2.8),.2],[4-(5-1.1),.1],[Math.max(3,1)/Math.max(.2,.1),15]],
  },
  {
    week: '03',
    rationale: 'Both powers are diagonal. The second unit vector has zero residual against 4 despite the presence of the larger diagonal entry.',
    quantities: [[Math.hypot(9*0-4*0,4*1-4*1),0],[(9*9)/(4*4),5.0625]],
  },
  {
    week: '04',
    rationale: 'The increasing residual is positive to the right of its root and negative to the left. Inclusive bounds permit equality. A line of unit positive slope realizes each limit with a corresponding root shift.',
    quantities: [[.12-.12,0],[.12+.12,.24],[.11-.12,-.01],[.11+.12,.23]],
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
    rationale: 'Exactness on constants follows from differencing. Both secants recover the linear coefficient. The weights remove the quadratic coefficient because the longer span contributes three times as much.',
    quantities: [[(1.24-1)/.1,2.4],[(1.96-1)/.3,3.2],[(3*2.4-3.2)/2,2],[1+2*.1+4*.1**2,1.24],[1+2*.3+4*.3**2,1.96]],
  },
  {
    week: '09',
    rationale: 'Symmetric samples squared equal d²/3. Evaluate the fourth moment independently from the fifth power at both endpoints.',
    quantities: [[(3/Math.sqrt(3))**4,9],[6*9,54],[(3**5-(-3)**5)/5,97.2]],
  },
  {
    week: '10',
    rationale: 'Insert the exact propagation of the current numerical state between the next exact and computed states. The triangle inequality leaves at most the previous error plus the local defect. Sum and use the exact initial condition.',
    quantities: [[.24*.5/6,.02],[.24*.2/6,.008],[.24*.3/6,.012],[.008+.012,.02]],
  },
  {
    week: '11',
    rationale: 'A negative multiplier changes the sign of the old error. Substituting one constant and one sign-alternating orbit for each sign of g checks both limits. At zero the error equals the last input.',
    quantities: [[.8*.45+.09,.45],[.8*(-.05)+.09,.05],[.8*.05-.09,-.05],[-.8*.05+.09,.05],[-.8*(-.45)+.09,.45],[-.8*.45-.09,-.45],[0*.45+.09,.09]],
  },
  {
    week: '12',
    rationale: 'Subtract the two solutions and divide by their initial slope difference. The result is the unit-slope homogeneous solution, which vanishes at the endpoint. Adding any multiple cannot alter the terminal value.',
    quantities: [[3*Math.sin(Math.PI),0],[-5*Math.sin(Math.PI),0],[3*Math.sin(Math.PI/2),3]],
  },
  {
    week: '13',
    rationale: 'The old center temperature has coefficient one minus the step times the sum of conductances divided by storage. A linear, storage-free coating places two resistances in series on the same path.',
    quantities: [[15/(2+1/.25),2.5],[15/(2+1/(.25+.25)),3.75],[15/2,7.5]],
  },
  {
    week: '14',
    rationale: 'A piecewise linear cost with unequal slopes has one minimum and a corner. Compare both surviving options and confirm direct evaluation of the full list.',
    quantities: [[5*(7-4),15],[5*(7-6),5],[2*(9-7),4],[2*(10-7),6]],
  },
] satisfies Review[]
