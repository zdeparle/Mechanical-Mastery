import type {Evidence} from '../../../src/degree/tutorial/schema'

export default [
  {
    week: '01', start: 2, pause: 0,
    why: 'Consistency requires the last two outputs to add to the first. Dotting the proposed rows with the null direction (1,−1,1) gives slopes 2, 0 and 0.',
    quantities: [[2+4+.1,6.1],[1+1,2],[1-2+1,0]],
  },
  {
    week: '02', start: 0, pause: 1,
    why: 'The original columns have nonzero determinant. With the first column reversed, equal positive commands give a resultant on the positive vertical axis.',
    quantities: [[1*1-0*1,1],[-3+3,0],[0*3+1*3,3]],
  },
  {
    week: '03', start: 1, pause: 2,
    why: 'Both products send (x,0) to (2x,0). Their difference maps (x,y) to (y,0).',
    quantities: [[2*(3+1)-(2*3+1),1],[2*(-2+0)-(2*(-2)+0),0]],
  },
  {
    week: '04', start: 0, pause: 1,
    why: 'Partial pivoting searches only the active column. The second permuted row begins with zero, ruling out any nonzero multiplier on the first pivot in that row.',
    quantities: [[Math.max(2,1,0),2],[.5*2+0,1]],
  },
  {
    week: '05', start: 2, pause: 0,
    why: 'Summing the cyclic differences gives zero exactly. The average row has dot product one with the common direction, so it detects the lost degree of freedom.',
    quantities: [[1+1+1,3],[(1+1+1)/3,1]],
  },
  {
    week: '06', start: 1, pause: 2,
    why: 'The second basis matrix has determinant two, so each decomposition is unique. The original new weights are (1,2) and scaling only column two gives (1,1).',
    quantities: [[2*1-0*1,2],[1*2+1*2,4],[1*0+1*2,2]],
  },
  {
    week: '07', start: 2, pause: 1,
    why: 'For unit input the smallest output norm occurs along the second coordinate. An inverse measurement rescales that component by the reciprocal gain.',
    quantities: [[Math.hypot(0,.001),.001],[.002/.001,2]],
  },
  {
    week: '08', start: 0, pause: 2,
    why: 'The slider-minus-target error is (d−6,1) in mm. Widening the interval to include d = 6 permits the unconstrained minimum.',
    quantities: [[5-4,1],[8-2,6],[Math.hypot(6-6,1),1]],
  },
  {
    week: '09', start: 1, pause: 0,
    why: 'Differentiating the objective with respect to intercept sets the residual sum to zero. The centered column is orthogonal to any offset, leaving the slope unchanged.',
    quantities: [[(-1.5-.5+.5+1.5),0],[5-1.5*(11/5),1.7]],
  },
  {
    week: '10', start: 2, pause: 0,
    why: 'The vertical basis vector maps to (2,3) under B but (0,3) under 3I. The extra horizontal term 2v₂ must vanish, even when the lengths happen to match.',
    quantities: [[Math.hypot(-3,-9)/Math.hypot(1,-3),3],[3*(-3),-9]],
  },
  {
    week: '11', start: 0, pause: 1,
    why: 'The upper off-diagonal element feeds a decaying coordinate into the other coordinate. The next first-coordinate increment is 1.50 − 1.56, already negative.',
    quantities: [[.8*0+6*1,6],[6*.25-.2*7.8,-.06]],
  },
  {
    week: '12', start: 1, pause: 2,
    why: 'The energy contains a cross term −3xy. The target length condition is x² + y² = 4 in numerical millimeters.',
    quantities: [[.5*(5-3-3+5),2],[Math.hypot(Math.SQRT2,-Math.SQRT2),2]],
  },
  {
    week: '13', start: 0, pause: 2,
    why: 'The feasible set runs parallel to (−2,1). The candidate is orthogonal to that line and its output equals the target.',
    quantities: [[-2+2*1,0],[2*(-2)+4,0],[2+2*4,10]],
  },
  {
    week: '14', start: 2, pause: 1,
    why: 'Rigid translation lies in the stiffness nullspace. The nonzero mode is mass-orthogonal to that translation and may be chosen as (3,−2).',
    quantities: [[120-120,0],[2*3+3*(-2),0],[120*(1/2+1/3),100]],
  },
] satisfies Evidence[]
