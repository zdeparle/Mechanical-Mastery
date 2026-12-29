import type {Review} from '../../../src/degree/review/schema'

export default [
  {
    week: "01", rationale: "Rebase the drag coefficient to the planform area first, then divide the two coefficients on that single area. Recover the same force ratio as the direct reconstruction.",
    quantities: [[180*.42*.35,26.46],[180*.21*.05,1.89],[26.46/1.89,14],[.42/.21,2],[.42/(.21*.05/.35),14]],
  },
  {
    week: "02", rationale: "Compute the force and moment from the reference products separately. Divide the scaled moment by the force to verify the length scaling.",
    quantities: [[7/.5,14],[(14/7)**2,4],[(14/7)**2*.5**2,1],[-.36*(14/7)**2*.5**3,-.18]],
  },
  {
    week: "03", rationale: "Treat the load as a point resultant midway between the ends. Take its moment at each end with opposite lever arms, then shift either result back to midchord.",
    quantities: [[-.06/2,-.03],[.06*(1-.5),.03],[-.03+.5*.06,0]],
  },
  {
    week: "04", rationale: "Integrate normal speed separately over orthogonal legs and compare against the uniform velocity dotted into the oriented normal times the diagonal length.",
    quantities: [[3*.9-2*.6,1.5],[-2*.6,-1.2],[3*.9,2.7],[-3*.9+2*.6,-1.5]],
  },
  {
    week: "05", rationale: "Expand the squared speeds and eliminate circulation from the integrated lift. As a separate example with density one, speed seven and g equal to minus one, Bernoulli gives the displayed pressure difference.",
    quantities: [[(15**2-13**2)/2,28],[Math.PI*.045*28/2,1.98,.005],[-7*2*Math.PI*.045*(-1),1.98,.005]],
  },
  {
    week: "06", rationale: "Compare the new moment at two lift coefficients with a common baseline moment. Taking a difference removes the baseline independently of its sign.",
    quantities: [[(.45-.25)*.32,.064],[(.05-.25)*.32,-.064],[(.25-.25)*.32,0]],
  },
  {
    week: "07", rationale: "Compute the wing slope directly and use the given angle to recover the same coefficient from both slopes.",
    quantities: [[2*Math.PI/(10*Math.PI),.2],[(2*Math.PI/(1+2/10))*3*Math.PI/180,2*Math.PI*2.5*Math.PI/180]],
  },
  {
    week: "08", rationale: "Integrate the local inverse square root stress on each plate to obtain drag proportional to width times square root of length. This independent expression recovers the stated ratio.",
    quantities: [[.16*.45,.072],[.36*.20,.072],[.36/.16,2.25],[.20*Math.sqrt(.36)/(.45*Math.sqrt(.16)),2/3]],
  },
  {
    week: "09", rationale: "Substitute the limiting growth rate back into the original left side. Cancellation leaves zero wall stress despite a positive thickness derivative.",
    quantities: [[.005+(2+3)*.002*(-6)/12,0],[-(2+3)*.002*0/12,0]],
  },
  {
    week: "10", rationale: "Compare both momentum deficits with an arbitrary uniform inlet of 14 m/s. The difference depends only on the variance across the two cells.",
    quantities: [[.12*10*(14-10)-.06*(8*(14-8)+12*(14-12)),.48],[.12*(12-8)**2/4,.48],[.12*(10-10)**2/4,0]],
  },
  {
    week: "11", rationale: "Apply the ideal gas law at fixed pressure to compute the density ratio, then evaluate the kinetic pressure ratio directly.",
    quantities: [[Math.sqrt(1.21),1.1],[(1/1.21)*1.1**2,1]],
  },
  {
    week: "12", rationale: "At fixed optimum coefficients and area, dynamic pressure scales as the speed squared and power as the speed cubed. Differentiate drag per unit weight with respect to lift coefficient for the optimum.",
    quantities: [[Math.sqrt(1.44),1.2],[1.2**2,1.44],[100*(1.2**3-1),73,.5]],
  },
  {
    week: "13", rationale: "Multiply the proposed shift by the slope to find the opposing increment in moment. The zero-slope case has no angle dependence.",
    quantities: [[-.12*.15,-.018],[.018/.12,.15]],
  },
  {
    week: "14", rationale: "At elapsed fractions 0.2 and 0.5 use opposite errors at the two endpoints to obtain the worst change, then give both the same error and subtract.",
    quantities: [[(.8*.04-.2*.04)-(.5*.04-.5*.04),.024],[.30*(.04+.04),.024],[.30*(.04-.04),0]],
  },
] satisfies Review[]
