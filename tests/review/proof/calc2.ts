import type { Review } from '../../../src/degree/review/schema'

export default [
  {week: '01', rationale: 'Differentiate xF to recover F + xk. With F = 6x and L = 5 the direct triangular area and the endpoint correction coincide.',
    quantities: [[5*30-6*25/2,75],[5*30/2,75]]},
  {week: '02', rationale: 'At quadrature the integral reduces to a sine of twice the phase over a complete period. A shift by π reverses every instantaneous product.',
    quantities: [[Math.cos(Math.PI/2)/2,0],[Math.cos(.31+Math.PI)+Math.cos(.31),0]]},
  {week: '03', rationale: 'Transforming both endpoints gives an arcsine difference independent of the radius.',
    quantities: [[Math.asin(7/7)-Math.asin(-7/7),Math.PI]]},
  {week: '04', rationale: 'For a double pole, differentiating the proposed negative reciprocal recovers a positive inverse square. The divided difference approaches it.',
    quantities: [[((1/4-1/4.00001)/.00001),1/16,2e-7]]},
  {
    week: '05', rationale: "Check a finite integral at exponent one half after substitution. Two smaller cutoffs increase the logarithmic and inverse-square cases by different factors.",
    quantities: [[.5**(-.5)*.5,Math.sqrt(.5)],[2*.37/Math.sqrt(.37**2),2],[2*(1-Math.sqrt(.04)),1.6],[-Math.log(Math.exp(-3)),3],[1/.01-1,99]],
  },
  {week: '06', rationale: 'The integral of the squared departure of a linear radius from its average is L times the endpoint difference squared over twelve. A unit cone gives the two limiting fractions.',
    quantities: [[1/3-1/4,1/12],[((1+0)/2)**2,1/4]]},
  {
    week: '07', rationale: "Split the loading into a linear and a cubic depth profile. Weight their centroids by their integrated forces and verify a signed trial moment.",
    quantities: [[(.5*2/3+.25*4/5)/.75,32/45],[.5*(2/3-3/4)+.25*(4/5-3/4),-7/240],[.5*(2/3-32/45)+.25*(4/5-32/45),0]],
  },
  {week: '08', rationale: 'Use a circle of radius three with speed six before rescaling. Travel is conserved and radial acceleration quadruples.',
    quantities: [[(12**2/3)/(6**2/3),4],[12*1.5,6*3]]},
  {week: '09', rationale: 'For a circle, direct subtraction must give the two sector contributions. At R = 0 the mixed term disappears.',
    quantities: [[Math.PI*(7**2-4**2),33*Math.PI],[2*Math.PI*4*3+9*Math.PI,33*Math.PI]]},
  {
    week: '10', rationale: "Separate alternating horizontal moves from alternating vertical moves and sum them independently. Check the relation to the rotated tail for a first step of 15 mm.",
    quantities: [[15/(1+.25),12],[7.5/(1+.25),6],[15-6/2,12],[12/2,6]],
  },
  {week: '11', rationale: 'In a band of eight modes the p = 1 sum exceeds one half. At p = 3 the upper bound scales down by a factor of four each time the band doubles.',
    quantities: [[Array.from({length:8},(_,i)=>1/(i+8)).reduce((a,b)=>a+b)>.5?1:0,1],[16**-2/8**-2,.25]]},
  {week: '12', rationale: 'The bracketing sums give the two residual distances to the midpoint directly.',
    quantities: [[1.1-.014,1.086],[(1.1+1.086)/2,1.093],[1.1-1.093,.007]]},
  {week: '13', rationale: 'At the negative cube root the common ratio is minus one. Its partial sums have distinct even and odd limits despite the rational expression remaining finite.',
    quantities: [[(-Math.cbrt(5))**3/5,-1],[5/(5-(-5)),.5],[1-1+1,1],[1-1+1-1,0]]},
  {week: '14', rationale: 'Evaluate the exact tangent to f(x) = 3x² at 2 and compare errors at distances two and one.',
    quantities: [[(3*3**2-12-12)/(3*4**2-12-24),.25],[Math.sqrt(2*12/6),2]]},
] satisfies Review[]
