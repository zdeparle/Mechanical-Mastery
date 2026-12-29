import type {Evidence} from '../../../src/degree/tutorial/schema'

export default [
  {
    week: '01', start: 0, pause: 2,
    why: 'A minimum of squared distance on a line requires the error to be orthogonal to its direction. Scaling the direction by two doubles the projection numerator and quadruples its denominator.',
    quantities: [[4-2-2,0],[(10+4+4)/(4+16+16),.5]],
  },
  {
    week: '02', start: 2, pause: 1,
    why: 'The scalar triple product with two parallel directions vanishes. A unit-axis projection is bounded by the vector norm, whereas using the raw direction multiplies the answer by five.',
    quantities: [[Math.hypot(15,7,26),30.822,0.001],[7*3+26*4,125]],
  },
  {
    week: '03', start: 1, pause: 0,
    why: 'Arc-length parameterization removes the traversal speed. The tangential and normal projections obey Pythagoras in the plane containing velocity and acceleration.',
    quantities: [[(22**2+76)/14,40],[2**2+6**2,40]],
  },
  {
    week: '04', start: 1, pause: 2,
    why: 'The axes impose a necessary candidate value. Writing y = mx shows pointwise convergence for fixed m, but taking m = x keeps the quotient at a nonzero constant.',
    quantities: [[(.01*.01)/(.01**2+.01**2),.5]],
  },
  {
    week: '05', start: 0, pause: 2,
    why: 'At the point, ∂F/∂z = 6. The linear terms cancel along the specified line, leaving Δx² + 2Δy², which scales quadratically.',
    quantities: [[6*1,6],[.03**2+2*.015**2,.00135],[(.015**2+2*.0075**2)/.00135,.25]],
  },
  {
    week: '06', start: 2, pause: 0,
    why: 'The feasible test response is 3×2. The gradient of the objective has both components nonzero, so a constraint gradient with a zero component cannot be parallel.',
    quantities: [[3*2+4*0,6],[Math.hypot(6,4),7.211102551]],
  },
  {
    week: '07', start: 1, pause: 0,
    why: 'The triangle has half the unit square’s area. Multiplying the field by horizontal length y gives an immediate substitution in y².',
    quantities: [[Math.exp(-1)*.5,.1839397206],[(1-Math.exp(-1))/2,.3160602794]],
  },
  {
    week: '08', start: 0, pause: 1,
    why: 'The positive axis satisfies the height inequality. The ratio of angular integrals from the pole to π/4 and π/2 falls below one half.',
    quantities: [[(1-Math.cos(Math.PI/4))/(1-Math.cos(Math.PI/2)),.2928932188]],
  },
  {
    week: '09', start: 2, pause: 1,
    why: 'The forward map is invariant under simultaneous sign reversal and becomes one-to-one on the positive quadrant. The inverse determinant is proportional to 1/v.',
    quantities: [[(1/(2*2))/(1/(2*4)),2],[(4-1)*Math.log(Math.E**2)/2,3]],
  },
  {
    week: '10', start: 1, pause: 2,
    why: 'Removing positive material away from the axis reduces its second moment. A centroidal point preserves first moments but underestimates the removed second moment by m r²/2.',
    quantities: [[.25*.025**2/2,.000078125],[4*.1**2/2-.25*(.025**2/2+.05**2),.019296875]],
  },
  {
    week: '11', start: 0, pause: 2,
    why: 'Work on each axial segment uses only the corresponding field component. On the vertical axis the missing potential term produces an observable nonzero increment.',
    quantities: [[(2**2+3*2)+(4*(3-1)+9-1),26],[2**2-1**2,3]],
  },
  {
    week: '12', start: 2, pause: 0,
    why: 'Flux across opposite x faces cancels because yz is independent of x. The y component of curl at the given point is y − 3y.',
    quantities: [[2*3-2*3,0],[2-3*2,-4]],
  },
  {
    week: '13', start: 0, pause: 1,
    why: 'The wall normal has zero vertical component. Its area scales with radius and the radial speed is kR, so their product scales as radius squared.',
    quantities: [[(2*2)/(1*1),4]],
  },
  {
    week: '14', start: 1, pause: 0,
    why: 'The magnitude at doubled radius is one quarter as large. Outward from the shell points inward radially on the hole, so its flux cancels the outer sphere’s.',
    quantities: [[(2/2**3)/(1/1**3),.25],[4*Math.PI-4*Math.PI,0]],
  },
] satisfies Evidence[]
