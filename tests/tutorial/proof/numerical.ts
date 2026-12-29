import type {Evidence} from '../../../src/degree/tutorial/schema'

export default [
  {
    week: '01', start: 0, pause: 2,
    why: 'The squared offset is smaller than half a spacing above unity. Rationalization moves the sensitive subtraction into a product identity and leaves a well-scaled divisor.',
    quantities: [[1e-16/2**-53,.9007199254740992],[1e-16/(Math.hypot(1,1e-8)+1),5e-17,1e-31]],
  },
  {
    week: '02', start: 1, pause: 0,
    why: 'Each scalar compliance is the reciprocal diagonal entry. Dividing the second residual by its own small force reveals a complete loss of the second response.',
    quantities: [[1/.0001,10000],[(.0001-0*.0001)/.0001,1],[1*1-1,0]],
  },
  {
    week: '03', start: 2, pause: 1,
    why: 'The equal and opposite direction is invariant with eigenvalue two, below four for equal coordinates. Scaling cancels from the quotient and multiplies its nonzero residual by that same factor.',
    quantities: [[3-1,2],[3+1,4],[(3*10+6)/(3**2+1),3.6],[Math.hypot(10-3*3.6,6-3.6)/Math.sqrt(10),.8]],
  },
  {
    week: '04', start: 0, pause: 1,
    why: 'The mean value theorem divides the mismatch by a slope between candidate and root. Here the derivative magnitude grows with speed, so a tangent at the higher candidate gives an undershoot in correction magnitude.',
    quantities: [[Math.abs(12-3*2.01**2)/(6*1.8),.011138889,1e-9],[Math.abs(12-3*2.01**2)/(6*2.01),.009975124,1e-9],[2.01-Math.sqrt(12/3),.01]],
  },
  {
    week: '05', start: 1, pause: 2,
    why: 'The Jacobian has nonzero determinant and preserves the affine equation exactly. The other constraint lies above its linearization by the squared step length.',
    quantities: [[4*(-1)-2*1,-6],[19/6-7/6-2,0],[(7/6)**2+(1/6)**2,25/18]],
  },
  {
    week: '06', start: 2, pause: 0,
    why: 'A constant response shift lies in the intercept column and is perpendicular to the centered slope column. A single middle-point change affects the mean through weight one third and has no slope contribution.',
    quantities: [[(10-7)/2,1.5],[(7+13+10)/3-(7+10+10)/3,1],[(49-50)+(50-50)+(51-50),0]],
  },
  {
    week: '07', start: 0, pause: 2,
    why: 'A common offset is reproduced because the weights sum to one. Independent perturbations can align with their signed weights, attaining the sum of the magnitudes times the bound.',
    quantities: [[.04*(3/8+3/4-1/8),.04],[.04*(3/8+3/4+1/8),.05]],
  },
  {
    week: '08', start: 1, pause: 0,
    why: 'The common limit cancels in each successive difference. An apparent order of two implies the next fall should be a quarter as large, so a rise directly contradicts the trend.',
    quantities: [[Math.log2((82-80.5)/(80.5-80.125)),2],[80.125-(80.5-80.125)/4,80.03125],[80.3-80.125,.175]],
  },
  {
    week: '09', start: 2, pause: 1,
    why: 'The weight of an interior height is half the span between neighboring times. Moving the knot itself instead exchanges a slice of time between different segment averages.',
    quantities: [[(.05-0)/2,.025],[(.09-.02)/2,.035],[15*.02+25*.04+10*.03-1.45,.15]],
  },
  {
    week: '10', start: 1, pause: 2,
    why: 'The initial velocity points outward while restoring acceleration points inward. The two right-hand-side components of an explicit midpoint step are both evaluated at its trial state.',
    quantities: [[-8*.5/2,-2],[.5+.2*.05,.51],[.2-.1*8*.51/2,-.004],[.2-.1*8*.5/2,0]],
  },
  {
    week: '11', start: 0, pause: 1,
    why: 'The finite root equals 2/(1 + √(1 + 4h)) and approaches one. Its discrepancy with the separated differential-equation solution remains even with negligible residual.',
    quantities: [[2/(1+Math.sqrt(3)),.732050808,1e-9],[2/(1+Math.sqrt(3))-1/1.5,.065384141,1e-9],[.75+.5*.75**2-1,.03125]],
  },
  {
    week: '12', start: 2, pause: 0,
    why: 'Subtracting the boundary chord gives 2x(3−x) in the specified units. On the final segment the quadratic rises by half a kelvin above either equal endpoint at the midpoint.',
    quantities: [[2*1*(3-1),4],[10+10*2.5-2*2.5**2,22.5],[10-4*3,-2]],
  },
  {
    week: '13', start: 1, pause: 2,
    why: 'The two energy changes must cancel on the common face. A sequential recomputation uses a reduced driving difference for the receiver and therefore creates an artificial deficit.',
    quantities: [[(10*80+30*20)/40,35],[2*(80-120/10-20)-120,-24],[10*(68-80)+30*(24-20),0]],
  },
  {
    week: '14', start: 0, pause: 1,
    why: 'The gradient coefficients are two and twenty, giving stronger feedback in y. A step of one tenth puts y on the boundary of contraction while x still decays.',
    quantities: [[20/2,10],[1-2*.1,.8],[1-20*.1,-1],[.8**2+10*(-1)**2,10.64]],
  },
] satisfies Evidence[]
