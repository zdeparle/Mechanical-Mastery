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
    week: "03", rationale: "Choose an initial 40 N load at 2 mm compression. A similar spring at twice the dimensions carries 160 N at 4 mm. Integrate the two force ramps and compare energy per volume.",
    quantities: [[2**4/2**3,2],[20*2*4,160],[160*2/(40*2**3),1],[(160*4/2)/(40*2/2),8],[8/2**3,1]],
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
    week: "09", rationale: "Sample the linear slip power at four subinterval midpoints. This quadrature is exact for a linear record. The locked interval contributes zero work across the friction interfaces.",
    quantities: [[.1*18*(52.5+37.5+22.5+7.5),216],[18*60,1080],[216/.4,540],[45*0*1,0]],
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
    week: "13", rationale: "Keep the tail probability fixed for each pair of trial counts. With two units and a one-sided confidence of 15/16, four passes exactly double the initial bound of one quarter.",
    quantities: [[Math.sqrt(.81),.9],[.9**(2*7),.81**7],[.25**2,1/16],[.50**4,1/16]],
  },
  {
    week: "14", rationale: "Subtract the two signed torque equations. The resistance, pulley inertia and motor inertia terms cancel at a fixed trajectory. A fixed sum makes the tension increments equal and opposite.",
    quantities: [[(.037*3*4)/6,.074],[.037*(-3)*4/6,-.074]],
  },
] satisfies Review[]
