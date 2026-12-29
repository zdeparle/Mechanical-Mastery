import type {Review} from '../../../src/degree/review/schema'

export default [
  {
    week: "01", rationale: "Choose 5 kg, 3 m/s², 1 m/s and 9 N before rescaling. Recompute the new instantaneous force and power separately, then compare the two kinetic energy endpoints.",
    quantities: [[5*3*1,15],[9*1,9],[(5*12+9)*2,138],[15*8+9*2,138]],
  },
  {
    week: "02", rationale: "For a nonnegative axial stress, the absolute value of its difference from any bending magnitude is no larger than their sum. Substituting the limiting force checks both inequalities.",
    quantities: [[32*(92-17),2400],[2400/32+17,92],[2400/32-17,58]],
  },
  {
    week: "03", rationale: "Scale the rate law, multiply by the additional compression factor and compare the revised shear and strain energy with their original values.",
    quantities: [[1.5**4/1.5**3,1.5],[1.5**2,2.25],[2.25*1.5/1.5**3,1],[2.25*1.5,3.375]],
  },
  {
    week: "04", rationale: "Subtract the endpoint-based utilization expressions at fixed maximum. With a larger mean than alternating intercept the saving from lower amplitude exceeds the penalty on mean.",
    quantities: [[((210-90)/2/150+(210+90)/2/450)-((210-45)/2/150+(210+45)/2/450),-.1],[45/2*(1/450-1/150),-.1]],
  },
  {
    week: "05", rationale: "Write elastic advance before and after as force times total compliance. Their difference equals settlement. Dividing by initial advance proves the fraction without choosing a stiffness split.",
    quantities: [[100*.018/.24,7.5],[1-.24/.24,0]],
  },
  {
    week: "06", rationale: "Form each of the four endpoint forces and find their ranges by assembly. At the lowest preload and highest load, subtract external load from bolt tension to recover the residual clamp.",
    quantities: [[9+.2,9.2],[13+.2*6,14.2],[(10.2-9.2)/2,.5],[(14.2-13.2)/2,.5],[(14.2-9.2)/2,2.5],[9+.2*6-6,4.2]],
  },
  {
    week: "07", rationale: "A rigid rotation gives tangential forces proportional to radius. Rescaling all coordinates by two and all tangential forces by one half preserves net torque and zero net rotational force.",
    quantities: [[2/(2**2),.5],[.5*2,1]],
  },
  {
    week: "08", rationale: "Multiply both inequalities by the positive displacements. At the minimum acceptable working stiffness, the mismatch reaction is We/δ. If it exceeds R, any stiffer path also fails.",
    quantities: [[72/.024,3000],[165/.055,3000],[144/.024,6000],[165/.11,1500]],
  },
  {
    week: "09", rationale: "The common shift adds the same term to the energy before and after because total angular momentum and total inertia are conserved. Two identical inertias with a common shift and an unchanged relative speed illustrate this cancellation.",
    quantities: [[.5*.035*(7**2+(-7)**2),1.715],[.5*.035*(12**2+(-2)**2)-.5*.07*5**2,1.715]],
  },
  {
    week: "10", rationale: "At the boundary the added mean squared torque f times the difference of squared demands equals the unused heating budget at hold. A sign reversal of torque leaves that equality unchanged.",
    quantities: [[(1-0)/(2**2-0),.25],[.25*(-2)**2+.75*0,1]],
  },
  {
    week: "11", rationale: "Equate the two basic rating lives and cancel common rating and unit factors. At a speed ratio of eight, the inverse cube of the load ratio must also equal eight.",
    quantities: [[(1/8)**(1/3),.5],[(1/.5)**3/8,1]],
  },
  {
    week: "12", rationale: "Center both variables, square their difference and take the average. Under perfect anticorrelation with equal spreads the centered difference is twice either input in magnitude.",
    quantities: [[Math.sqrt(2*(1-(-1))),2],[Math.sqrt(2*(1-1)),0]],
  },
  {
    week: "13", rationale: "The all-success tail probability of the combined outcome is the product of the two equal group probabilities. At the square-root bound, raising to the doubled count recovers the same tail area.",
    quantities: [[Math.sqrt(.81),.9],[.9**(2*7),.81**7]],
  },
  {
    week: "14", rationale: "Subtract the two signed torque equations. The resistance, pulley inertia and motor inertia terms cancel at a fixed trajectory. A fixed sum makes the tension increments equal and opposite.",
    quantities: [[(.037*3*4)/6,.074],[.037*(-3)*4/6,-.074]],
  },
] satisfies Review[]
