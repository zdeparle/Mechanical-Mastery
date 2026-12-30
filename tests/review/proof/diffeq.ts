import type { Review } from '../../../src/degree/review/schema'

export default [
  {week: '01', rationale: 'Substitution verifies the exact solution. Differentiating the differential equation again shows unit second derivative at zero and produces the quadratic local coefficient.',
    quantities: [[0-1+Math.exp(0),0],[(1-0)/2,.5],[1-1+Math.exp(-1),1/Math.E]]},
  {
    week: '02', rationale: "Take initial value 8 and rate coefficient 1.5 in consistent units. The cube root starts at two, loses one half per time unit and vanishes at four.",
    quantities: [[Math.cbrt(8),2],[1.5/3,.5],[3*Math.cbrt(8)/1.5,4],[8**(1-2/3)/(1.5*(1-2/3)),4]],
  },
  {week: '03', rationale: 'Subtracting identical forced equations gives one homogeneous equation. A constant coefficient yields a direct decay ratio.',
    quantities: [[Math.exp(-.6*5)*100,4.98,.005]]},
  {
    week: "04", rationale: "Compute the damping force and its power for each sign of velocity. The product is nonpositive even though the force reverses.",
    quantities: [[(-14*(-.30))*(-.30),-1.26],[(-14*.30)*.30,-1.26],[-14*0**2,0]],
  },
  {
    week: "05", rationale: "Check both force coefficients, the inertial and elastic terms at maximum displacement and the velocity one quarter cycle later.",
    quantities: [[170-2*25,120],[32*5,160],[6/120,.05],[8/160,.05],[170*.05,8.5],[-2*25*.05,-2.5],[-5*.05,-.25],[32*(-.25),-8]],
  },
  {week: '06', rationale: 'After time a the two slopes cancel. The shift theorem transforms only the delayed ramp with its local clock.',
    quantities: [[7*.8,5.6],[7*(.8-.3),3.5],[7*.8-7*(.8-.3),2.1]]},
  {week: '07', rationale: 'Subtract the delayed exponential step at any later time. Factoring the remainder leaves the switch value times a free decay factor.',
    quantities: [[(1-Math.exp(-3))-(1-Math.exp(-1)),(1-Math.exp(-2))*Math.exp(-1)]]},
  {week: '08', rationale: 'Differentiate the total and insert the state equation. An internal transfer has equal and opposite entries in the projected sum.',
    quantities: [[1*4+1*(-4),0]]},
  {
    week: '09', rationale: "Both real matrices have trace −6 and determinant 25. Completing the square gives imaginary magnitude four. Check signed transverse velocity at x = 0.1.",
    quantities: [[-3-3,-6],[(-3)*(-3)-4*(-4),25],[Math.sqrt(25-9),4],[4*.1,.4],[-4*.1,-.4]],
  },
  {week: '10', rationale: 'The x to the n plus two term gets its second derivative contribution from n plus four. The quadratic residual cancels at the first correction.',
    quantities: [[-1/(4*3),-1/12],[-1/12*4*3+1,0]]},
  {week: '11', rationale: 'Nonzero modes have positive squared norm. Zero derivative norm requires a constant, and the integrated equation eliminates the mean of every positive mode.',
    quantities: [[Math.sin(Math.PI)-Math.sin(0),0]]},
  {week: '12', rationale: 'The two half-period projections sum with multiplier one minus the parity sign. This is zero for even n and two for odd n.',
    quantities: [[1-(-1)**4,0],[1-(-1)**5,2],[Math.cos(Math.PI/2),0]]},
  {week: '13', rationale: 'The modal decay rate is proportional to the square of the harmonic number. Comparing the two half-lives cancels the common logarithm.',
    quantities: [[(Math.log(2)/(2*Math.PI)**2)/(Math.log(2)/Math.PI**2),.25]]},
  {
    week: "14", rationale: "Differentiate a sine shape with one interior zero. At the midpoint the shape vanishes and the spatial cosine factor is minus one. Evaluate the strain energy term separately.",
    quantities: [[Math.sin(Math.PI),0],[Math.cos(Math.PI),-1],[.5*125*.008**2,.004],[.5*125*.016**2/.004,4]],
  },
] satisfies Review[]
