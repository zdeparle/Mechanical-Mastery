import type {Evidence} from '../../../src/degree/tutorial/schema'

export default [
  {
    week: '01', start: 0, pause: 2,
    why: 'Constant torque over a turn supplies 2π times the torque in joules. The abbreviated routine computes exactly 1/(2π) of the physical power.',
    quantities: [[7.8*2*Math.PI*1420/60,1159.88,.005],[7.8*1420/60,184.6]],
  },
  {
    week: '02', start: 2, pause: 1,
    why: 'Successive readings span 0.04 s and 0.24 m in the second segment. Its time weight is four times the first, putting the combined mean below 9 m/s.',
    quantities: [[.36-.12,.24],[(.05-.01)/.05,.8],[.36/.05,7.2]],
  },
  {
    week: '03', start: 1, pause: 0,
    why: 'An inclusive limit admits the shared endpoint. Acceptance requires containment of the entire possible interval, which reaches 12028 µm in this case.',
    quantities: [[12024-4,12020],[12024+4,12028]],
  },
  {
    week: '04', start: 2, pause: 1,
    why: 'A relaxed update shrinks with α independently of the residual. The force correction is stiffness times actual movement, or α times the starting shortfall.',
    quantities: [[.001*25/100,.00025],[100*.00025,.025]],
  },
  {
    week: '05', start: 1, pause: 2,
    why: 'A numerical pressure contract concerns the returned value. Converting kPa into Pa before multiplication produces the correct SI force.',
    quantities: [[250*1000*.004,1000]],
  },
  {
    week: '06', start: 0, pause: 1,
    why: 'The bound is proportional to x(h − x), whose maximum is h²/4 at h/2. Permitted spacing therefore scales as the square root of the error budget.',
    quantities: [[Math.sqrt(.1/.4),.5],[.8*1**2/8,.1]],
  },
  {
    week: '07', start: 2, pause: 0,
    why: 'The corresponding row times differ by 8 ms. Two possible slopes through the single retained reading give different speeds at 10 ms, proving nonuniqueness.',
    quantities: [[18-10,8],[1.2+(.6/12)*4,1.4],[1.2+0*4,1.2]],
  },
  {
    week: '08', start: 1, pause: 2,
    why: 'Factoring the difference of squares gives h(2R + h). Once both represented radii are identical their difference carries no thickness information.',
    quantities: [[(1e16+1)-1e16,0],[1*(2*1e16+1),2e16]],
  },
  {
    week: '09', start: 0, pause: 1,
    why: 'Force equilibrium fixes the sum. A +3 mm moment-arm change increases the right reaction by 30 N and reduces the left by exactly that amount.',
    quantities: [[600*3/60,30],[30+(-30),0]],
  },
  {
    week: '10', start: 2, pause: 0,
    why: 'The required residual change is −0.3 N. A locally constant negative slope suggests a positive correction, which must be tested at the new position.',
    quantities: [[-.30/(-.02),15],[.3-.02*15,0]],
  },
  {
    week: '11', start: 1, pause: 2,
    why: 'For increasing displacement, force sign sets the work direction. Integrating absolute force adds the magnitudes of the two triangles.',
    quantities: [[12*.1/2-6*.2/2,0],[12*.1/2+6*.2/2,1.2]],
  },
  {
    week: '12', start: 0, pause: 2,
    why: 'A passive exponential remains positive. A real multiplier strictly in (0,1) preserves positivity and contracts each step, while the supplied step produces a negative multiplier.',
    quantities: [[1-6/4,-.5],[12*Math.exp(-6/4),2.67756192178]],
  },
  {
    week: '13', start: 2, pause: 1,
    why: 'A constant translation of all forces shifts only the intercept. Perturbing the middle point leaves the endpoint force difference unchanged but changes the average force.',
    quantities: [[(9-1)/(4-0),2],[(1+7+9)/3-(1+4+9)/3,1]],
  },
  {
    week: '14', start: 1, pause: 0,
    why: 'A trapezoid’s mean height is independent of clock spacing. Uniform dilation multiplies all integrated energies by 1.02, leaving dimensionless ratios invariant.',
    quantities: [[(50+70)*.5*1.02,61.2],[(.8*1.02)/(1*1.02),.8]],
  },
] satisfies Evidence[]
