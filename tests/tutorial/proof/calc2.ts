import type {Evidence} from '../../../src/degree/tutorial/schema'

export default [
  {
    week: '01', start: 1, pause: 2,
    why: 'Each time interval is weighted by its own energy increment. Adding a constant to the cumulative record changes both integrated terms equally.',
    quantities: [[5*6,30],[(6*(15+5)-(60+5*6))-(6*15-60),0]],
  },
  {
    week: '02', start: 2, pause: 0,
    why: 'At equal angle increments the time-weight ratio is three. The extra product has mean one quarter before its timing multiplier.',
    quantities: [[(1+.5*Math.cos(0))/(1+.5*Math.cos(Math.PI)),3],[(1+0)/2*.5,.25]],
  },
  {
    week: '03', start: 0, pause: 1,
    why: 'Speed never exceeds 100 mm/s. The monotone substitution traverses a positive angle interval from asin(−0.8) to asin(0.6).',
    quantities: [[(30+40)/100,.7],[(Math.asin(.6)-Math.asin(-.8))/2,Math.PI/4]],
  },
  {
    week: '04', start: 2, pause: 1,
    why: 'Without the quadratic numerator’s linear term, the coefficients of x³ and x would be equal. The isolated quadratic fraction is strictly negative on (1,2].',
    quantities: [[Math.atan(2)-Math.PI/4-.5*Math.log(2.5),-.1363948129679958,1e-6]],
  },
  {
    week: '05', start: 1, pause: 0,
    why: 'Since exp(−√u) ≤ 1, a square-root singularity supplies a finite local majorant. The allowed unrecorded energy scales with total area.',
    quantities: [[.01*48,.48],[2*Math.sqrt(.01),.2]],
  },
  {
    week: '06', start: 0, pause: 2,
    why: 'At r = 0.6 the left interval is contained in the right. For every shared radius the right height minus the left height equals 2r ≥ 0.',
    quantities: [[2-.6,1.4],[2+.6,2.6],[(2+1)-(2-1),2]],
  },
  {
    week: '07', start: 2, pause: 1,
    why: 'A common pressure offset cancels. A strip’s opening moment scales with z(z − 1), including both pressure and distance to the top hinge.',
    quantities: [[(2.5*1.5)/(1.5*.5),5]],
  },
  {
    week: '08', start: 1, pause: 2,
    why: 'The two zeros of x at ±1 both give y = 0. On each branch the secant ratio tends to that branch’s parameter value.',
    quantities: [[(-1)**2-1,0],[(3*(-1)**2-1)/(2*(-1)),-1]],
  },
  {
    week: '09', start: 0, pause: 1,
    why: 'Focus distance uses the horizontal separation from the directrix. The positive denominator decreases from 2.5 to zero and must cross 24/60 first.',
    quantities: [[24/60,.4],[24/(1+1.5),9.6]],
  },
  {
    week: '10', start: 2, pause: 0,
    why: 'The Nth term has exponent N − 1. From the first omitted term onward the sum is 1/(1 − r) times that term.',
    quantities: [[1/(1-.6),2.5],[30*.6**11,.10884,.000005]],
  },
  {
    week: '11', start: 1, pause: 2,
    why: 'Each omitted rectangle lies under the curve on its preceding unit strip. At N = 15 that area bound exceeds 0.50, while the telescoped tail equals the limit.',
    quantities: [[8*Math.log(16/15),.51631,.000005],[8/16,.5]],
  },
  {
    week: '12', start: 0, pause: 2,
    why: 'At complete blocks there are twice as many positive as negative terms. Removing the even terms from H₄ₘ leaves exactly the first 2m positive odd reciprocals.',
    quantities: [[(1+1/2+1/3+1/4)-.5*(1+1/2),1+1/3]],
  },
  {
    week: '13', start: 1, pause: 0,
    why: 'The slope at zero is one. Starting from the first omitted term, consecutive nonzero magnitudes have ratios bounded above by 0.25/9.',
    quantities: [[1+0*0,1],[.5**7/105/(1-.25/9),.000076530612244898,1e-12]],
  },
  {
    week: '14', start: 2, pause: 1,
    why: 'One lower bound suffices for a counterexample. The first omitted term is positive and monotone, so its value at 0.06 is the largest on the stated interval.',
    quantities: [[200*.06**4/24,.000108]],
  },
] satisfies Evidence[]
