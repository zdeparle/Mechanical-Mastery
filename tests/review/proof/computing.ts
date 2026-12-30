import type { Review } from '../../../src/degree/review/schema'

export default [
  {week: '01', rationale: 'Use the floor quotient to reconstruct a bounded remainder and recover the original negative reading. A truncating quotient would leave minus five.',
    quantities: [[Math.floor(-23/9),-3],[-23-9*Math.floor(-23/9),4],[-3*9+4,-23],[-23-9*Math.trunc(-23/9),-5]]},
  {
    week: "02", rationale: "Compute both travel sums from the listed coordinates. Their difference is twice the smaller absolute step at the omitted reversal.",
    quantities: [[7+3+2+3,15],[4+5,9],[15-9,2*Math.min(7,3)],[3-4,-1]],
  },
  {week: '03', rationale: 'Opposing error signs attain both endpoints. Moving both readings by forty leaves their difference invariant.',
    quantities: [[(18-.4)-(12+.4),5.2],[(18+.4)-(12-.4),6.8],[(18+40)-(12+40),6]]},
  {
    week: "04", rationale: "For a target displacement tolerance, evaluate both spring forces at that displacement before selecting the stricter permissible threshold.",
    quantities: [[.36/12*1000,30],[.36/60*1000,6],[Math.min(.005*12,.005*60),.06],[60/12,5]],
  },
  {
    week: "05", rationale: "Calculate separate maxima, then emulate the faulty second call by retaining a peak across lists. Reversing the two calls yields the correct second result even with the bug.",
    quantities: [[Math.max(Math.abs(-19),2),19],[Math.max(Math.abs(-4),7),7],[Math.max(19,4,7),19],[Math.max(7,19,2),19]],
  },
  {
    week: '06', rationale: "Compute the separate inverse fractions and substitute both recovered inputs into their distinct forward segments.",
    quantities: [[(17-5)/(21-5),.75],[1+(17-21)/(9-21),4/3],[5+16*.75,17],[21-12*(4/3-1),17]],
  },
  {
    week: "07", rationale: "Reclassify the blanks at both extremes and compare each endpoint with the fraction conditional on a readable result.",
    quantities: [[17+3+5,25],[100*17/25,68],[100*22/25,88],[100*17/20,85],[Number(17/25<4/5&&22/25>4/5),1]],
  },
  {week: '08', rationale: 'Binary64 carries 53 significant binary digits, giving spacing two on this binade. The half increment rounds to the lower even significand.',
    quantities: [[(2**53+1)-2**53,0],[(2**53+2)-2**53,2]]},
  {week: '09', rationale: 'Translate the lever arm of a single downward imbalance. Its moment changes from minus six at a lever of one to minus 3.6 at 0.6 metres.',
    quantities: [[-6*(1-.4)-(-6),2.4]]},
  {week: '10', rationale: 'Direct polynomial evaluation exposes two distinct brackets, and the displayed factorization gives both exact roots.',
    quantities: [[(2-3)*(2-8),6],[(5-3)*(5-8),-6],[(9-3)*(9-8),6]]},
  {week: '11', rationale: 'Split the duration into unequal intervals. The bias contributes once for every second covered.',
    quantities: [[.7*.5+.7*2+.7*3.5,4.2],[(8+3)-(5+3),3]]},
  {week: '12', rationale: 'At one time constant the coarse multiplier vanishes, two half multipliers compound to one quarter, and the exact solution is larger.',
    quantities: [[1-1,0],[(1-.5)**2,.25],[Math.exp(-1),.368,.0005]]},
  {
    week: '13', rationale: "The origin shift changes only the constant term. Preserve a force and its residual on either side of the new zero. A stale coefficient changes the fitted force by a fixed amount.",
    quantities: [[11+2*6,23],[11+2*4,19],[19+2*(6-4),23],[11+2*(6-4),15],[(26-23)-(26-(19+2*2)),0],[(13-(11+2*1))-(13-(19+2*(-3))),0]],
  },
  {
    week: '14', rationale: "Sum energies before dividing. Equal splitting leaves the totals alone but doubles the weight of the less efficient interval in an unweighted mean.",
    quantities: [[(7+2)/(10+5),.6],[(7+1+1)/(10+2.5+2.5),.6],[(.7+.4)/2,.55],[(.7+.4+.4)/3,.5]],
  },
] satisfies Review[]
