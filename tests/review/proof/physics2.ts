import type { Review } from '../../../src/degree/review/schema'

export default [
  {week: '01', rationale: 'Opposed fields balance when the distance ratio equals the square root of the charge ratio. Evaluate both relative field magnitudes at quarter separation.',
    quantities: [[1/(1+Math.sqrt(9)),.25],[1/.25**2,9/.75**2]]},
  {week: '02', rationale: 'Gauss’s law sets a total for the closed cube. Six congruent faces are related by symmetry at the center, and uniform external contributions have opposite normal signs.',
    quantities: [[6*(1/6),1]]},
  {
    week: '03', rationale: "Convert the radius to meters, differentiate with respect to distance and compare two endpoint potentials.",
    quantities: [[-4*Math.sin(Math.PI/2)/.080,-50],[12-4*Math.cos(0),8],[12-4*Math.cos(Math.PI),16],[4*(Math.cos(Math.PI)-Math.cos(0)),-8]],
  },
  {week: '04', rationale: 'Recompute both ratios from the individual capacitances. A common added charge-storage path cancels in the numerator only.',
    quantities: [[(15-9)/(15+9),.25],[(18-12)/(18+12),.2],[18-12,6]]},
  {
    week: "05", rationale: "Using amperes and seconds, compare the mean currents, dissipation in milliwatts, integrated energies in microjoules and charges in microcoulombs.",
    quantities: [[5*.4,2],[.002**2*100*1e3,.4],[.005**2*100*1e3,2.5],[.4*2.5,1],[.002**2*100*.01*1e6,4],[.005**2*100*.004*1e6,10],[.002*.01*1e6,20],[.005*.004*1e6,20]],
  },
  {week: '06', rationale: 'The difference of two successive terms of an exponential progression has the same common ratio as the original deviation.',
    quantities: [[(2.8-2.2)/(2.2-1),.5],[(2.8-2.2)*.5,.30]]},
  {week: '07', rationale: 'Separate the odd and even parts of the measured voltage. Reassemble each reading with its proper sign.',
    quantities: [[(14-(-8))/2,11],[(14+(-8))/2,3],[3-11,-8]]},
  {
    week: '08', rationale: "At fixed ampere-turns both probes must recover one circulation. Verify with radii converted to meters and fields to tesla.",
    quantities: [[45/30,1.5],[80*1.5,120],[30*120,3600],[45*80,3600],[2*Math.PI*.030*120e-6,2*Math.PI*.045*80e-6]],
  },
  {week: '09', rationale: 'For unit linkage rising over two seconds and falling over three seconds the induced emf areas cancel despite different slopes.',
    quantities: [[-.5*2+(1/3)*3,0]]},
  {week: '10', rationale: 'The sum of reactances factors as (ω₁ + ω₂)[L − 1/(ω₁ω₂C)]. Test normalized L and C.',
    quantities: [[(.5-1/.5)+(2-1/2),0],[.5*2,1]]},
  {
    week: "11", rationale: "The outgoing tangential momentum equals the incoming value. The normal component changes sign, and the incident ray bundle shrinks in proportion to the projected area.",
    quantities: [[Math.cos(Math.PI/4)**2,0.5],[Math.cos(Math.PI/4),1/Math.sqrt(2)]],
  },
  {week: '12', rationale: 'At a four-focal-length spacing the discriminant vanishes. Exchanging object and image distances inverts the absolute magnification.',
    quantities: [[4**2-4*4,0],[-2/2,-1],[(3/5)*(5/3),1]]},
  {week: '13', rationale: 'Use the coherent field amplitudes to compute both extrema independently. Their normalized difference determines visibility.',
    quantities: [[(Math.sqrt(4)+1)**2,9],[(Math.sqrt(4)-1)**2,1],[(9-1)/(9+1),.8]]},
  {
    week: "14", rationale: "Index the legal state cycle from zero with 11 at index 2. Check both paths of length two, a single reversal, and conversion to signed pitch fractions.",
    quantities: [[(2+2)%4,0],[(2-2+4)%4,0],[(2-1+1)%4,2],[36*2/4,18],[-36*2/4,-18]],
  },
] satisfies Review[]
