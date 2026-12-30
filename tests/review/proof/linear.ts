import type { Review } from '../../../src/degree/review/schema'

export default [
  {week: '01', rationale: 'A one-parameter redistribution leaves the measured total invariant and changes the differential reading by twice its size.',
    quantities: [[(15+6)+(30-6)-(15+30),0],[(15+6)-(30-6)-(15-30),12]]},
  {week: '02', rationale: 'The dot product distributes across the column combination. A perpendicular witness annihilates every reachable output.',
    quantities: [[3*1+3*(-1),0],[4*1+6*(-1),-2]]},
  {
    week: '03', rationale: "Use known gain times the command to reconstruct the signed trials and check their mean and half-difference.",
    quantities: [[(26-8)/2,9],[(26+8)/2,17],[9-17,-8],[9+17,26]],
  },
  {week: '04', rationale: 'From PA = LU obtain Aᵀ = UᵀLᵀP. A three-cycle has order three and its inverse rotates in the opposite direction.',
    quantities: [[[7,9,4].map((_,i,a)=>a[(i+1)%3]).map((_,i,a)=>a[(i+2)%3])[0],7],[[7,9,4].map((_,i,a)=>a[(i+2)%3])[0],4]]},
  {
    week: "05", rationale: "One scalar multiple violating the nonnegativity rule disproves closure. Without bounds, increments are all linear combinations of the first two differences with the last coordinate.",
    quantities: [[.2+.3+.5,1],[.2-.15,.05],[.3+.15,.45],[.2-2*.15,-.1],[-.1+.6+.5,1]],
  },
  {
    week: '06', rationale: "Change both readings by opposite half-differences. Verify feasibility and compare the Euclidean cost with moving only one reading.",
    quantities: [[7+4.5,11.5],[16-4.5,11.5],[2*4.5**2,40.5],[9**2,81]],
  },
  {week: '07', rationale: 'Changing both coordinate systems introduces reciprocal orientation factors. A transposition on either side alone has determinant minus one.',
    quantities: [[(-1)*(-3)*(-1),-3]]},
  {
    week: "08", rationale: "Differentiate the unadjusted mixed sum and compare its zero with the mean obtained by applying the same unit conversion to both readings.",
    quantities: [[(8+10)/2,9],[(8+1e6*10)/(1+1e6),9.999998,1e-9],[(8000+10000)/2,9000],[1000**2,1e6]],
  },
  {week: '09', rationale: 'Minimizing a sum of squared deviations from one constant yields the arithmetic mean. The duplicate raises the relative weight of the larger datum.',
    quantities: [[(3+12)/2,7.5],[(3+12+12)/3,9],[(3+12+3+12)/4,7.5]]},
  {week: '10', rationale: 'If both independent directions have multiplier minus one, the matrix equals minus the identity in their basis and every other basis.',
    quantities: [[(-1)**2,1]]},
  {week: '11', rationale: 'The exact modal coefficients evolve independently without forcing. The absent first component remains zero despite its larger eigenvalue.',
    quantities: [[9*(1/3)**2,1],[2**2,4],[0*2**2,0]]},
  {week: '12', rationale: 'Expanding about equilibrium leaves only the even quadratic form. A scalar stiffness suffices to verify scaling and symmetry.',
    quantities: [[(.5*7*6**2)/(.5*7*3**2),4],[.5*7*(-3)**2-.5*7*3**2,0]]},
  {
    week: "13", rationale: "Multiply by the diagonal map, then apply the reduced diagonal inverse directly. The omitted input coordinate appears in full in the input discrepancy.",
    quantities: [[6*2,12],[.004*9,.036],[12/6,2],[Math.hypot(2-2,9-0),9],[Math.hypot(12-12,.036-0),.036]],
  },
  {
    week: "14", rationale: "Subtract the two squared reach equations to obtain x = 0 and then y = 0. Direct length differences recover the near-quadratic scaling at the stated step.",
    quantities: [[Math.hypot(240,6)-240,.075,.00002],[Math.hypot(240,-6),Math.hypot(240,6)],[(Math.hypot(240,3)-240)/(Math.hypot(240,6)-240),.25,.00004]],
  },
] satisfies Review[]
