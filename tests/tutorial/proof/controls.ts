import type {Evidence} from '../../../src/degree/tutorial/schema'

export default [
  {
    week: '01', start: 0, pause: 1,
    why: 'The static force needed for the command is above the positive cap. Substituting the capped force into the plant gives a request above the cap, so the upper branch is self-consistent.',
    quantities: [[12/1,12],[1*8,8],[5*(12-8),20]],
  },
  {
    week: '02', start: 2, pause: 0,
    why: 'The linear coefficient is −g cos θ₀ divided by length. It changes sign between the two equilibria, so a positive displacement at the upright equilibrium starts accelerating in the same direction.',
    quantities: [[-9.81*Math.cos(0)/.5,-19.62],[-9.81*Math.cos(Math.PI)/.5,19.62],[19.62*.01,.1962]],
  },
  {
    week: '03', start: 1, pause: 2,
    why: 'The noise is added after sensor scaling, so a unit increase cancels the unit reference increment at fixed output. With those terms canceled, the added disturbance drives the plant through P/(1 + PCH).',
    quantities: [[2*4*.5,4],[2*4/(3+2*4*.5),8/7],[2/(3+2*4*.5),2/7]],
  },
  {
    week: '04', start: 0, pause: 1,
    why: 'Imaginary poles allow persistent oscillation from rest despite the finite DC gain. Starting instead at the forced equilibrium makes the initial displacement and velocity of the homogeneous deviation both zero.',
    quantities: [[4/(0**2+4),1],[Math.sqrt(4),2],[4-4*1,0]],
  },
  {
    week: '05', start: 2, pause: 0,
    why: 'The negative-constant case crosses zero by continuity on the positive real axis. At gain 24 the first-column sign sequence is +,+,−,+ despite all-positive polynomial coefficients.',
    quantities: [[0**3+4*0**2+5*0-1,-1],[1**3+4*1**2+5*1-1,9],[(20-24)/4,-1]],
  },
  {
    week: '06', start: 2, pause: 1,
    why: 'The three equal-angle directions include two positive real projections, determining the ultimate side. The imaginary part of the cubic with a purely imaginary argument fixes ω² = 5, with gain supplied by the real part.',
    quantities: [[Math.cos(Math.PI/3),.5],[Math.cos(5*Math.PI/3),.5],[5*Math.sqrt(5)-Math.sqrt(5)**3,0],[6*5,30]],
  },
  {
    week: '07', start: 1, pause: 0,
    why: 'The open-loop pole at +1 makes a zero net winding incompatible with a stable closed loop under this convention. Evaluating the path at ω = −1, 0 and 1 gives its orientation about −1.',
    quantities: [[3/(0-1),-3],[-3*(-1)/(1+(-1)**2),1.5],[-3/(1+1**2),-1.5],[1-3,-2]],
  },
  {
    week: '08', start: 0, pause: 2,
    why: 'A positive gain has zero argument, and magnitudes multiply at the selected frequency. The resulting phase margin is local, so global stability still requires pole and contour information.',
    quantities: [[.20*2,.40],[1/(.20*2),2.5],[180-155+36,61]],
  },
  {
    week: '09', start: 2, pause: 1,
    why: 'Canceling a stable factor in the command transfer can mask its response to a different input. Adding the disturbance before the plant gives a numerator s at the unreduced denominator, nonzero at the canceled pole.',
    quantities: [[(-2)**2+6*(-2)+8,0],[4*(-2)+8,0],[1/((1+2)*(1+4)),1/15]],
  },
  {
    week: '10', start: 0, pause: 2,
    why: 'The input and all its A-images have zero second component. The autonomous pole therefore persists for every gain, blocking stability only while it fails to decay.',
    quantities: [[(-1)*1,-1],[2*0,0],[Math.exp(-2),.13533528,1e-8]],
  },
  {
    week: '11', start: 1, pause: 2,
    why: 'Coincident states and noiseless sensing make the initial innovation zero. The remaining derivative mismatch is the difference of the applied and modeled forces divided by mass.',
    quantities: [[(3-7)/2,-2],[(3-5)/2,-1],[(3-3)/2,0]],
  },
  {
    week: '12', start: 2, pause: 0,
    why: 'The stored previous command adds one independent memory value. Substitution of a geometric sequence gives a monic quadratic with constant term 1.2, excluding two decaying roots.',
    quantities: [[1-1.2,-.2],[1-4*1.2,-3.8],[Math.sqrt(1.2),1.09544512,1e-8]],
  },
  {
    week: '13', start: 0, pause: 1,
    why: 'With fixed reference the loop error due to noise is −Sn, so command is −CSn. A force limit divided by the magnitude of this gain sets the admissible noise amplitude.',
    quantities: [[.04*.030,.0012],[50*1.02*.030,1.53],[1/(50*1.02),.019607843,1e-9],[50*1.02*.020,1.02]],
  },
  {
    week: '14', start: 1, pause: 2,
    why: 'Positive input gain makes pointwise saturation an upper bound on forward speed independently of the feedback law. With a delay only the driven term loses time. The negative disturbance acts for the full interval.',
    quantities: [[.8*10-.1,7.9],[.020*(-.1),-.002],[.8*10*.080-.1*.10,.630],[.98/7.9,.12405063,1e-8]],
  },
] satisfies Evidence[]
