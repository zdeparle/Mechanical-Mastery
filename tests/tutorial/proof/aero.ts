import type {Evidence} from '../../../src/degree/tutorial/schema'

export default [
  {
    week: "01", start: 1, pause: 0,
    why: "With coincident axes a rotation is identity. The dot product with any unit vector is bounded by the vector norm, which is less than 31 N here.",
    quantities: [[Math.hypot(-2,30),30.06659276],[31**2-(30**2+2**2),57]],
  },
  {
    week: "02", start: 2, pause: 1,
    why: "Dynamic pressure can supply the normalization directly. Evaluating reciprocal factors at both speed limits shows the asymmetry left out by a linear estimate.",
    quantities: [[1/.98**2,1.04123282],[100*(1/.98**2-1),4.12328197],[100*(1-1/1.02**2),3.88312188]],
  },
  {
    week: "03", start: 0, pause: 2,
    why: "Moving the apex parallel to the base preserves triangle area. The centroid shifts by one third of that move, putting it aft of the midpoint in the revised case.",
    quantities: [[.5*(.8+.2)*1.5,.75],[(.8+1)/3,.6]],
  },
  {
    week: "04", start: 1, pause: 2,
    why: "The vertical velocity in this field contains a factor x times y, which vanishes on the vertical axis. The surface disturbance decays as the inverse square of the radial coordinate.",
    quantities: [[12*(.1/.2)**2,3],[12*(.1/.4)**2,.75]],
  },
  {
    week: "05", start: 0, pause: 1,
    why: "For a clockwise traversal the same tangential velocity projects positively onto the reversed path direction. For a constant vector field the integral is its dot product with net displacement, which vanishes.",
    quantities: [[-2*Math.PI*.15*(-4),1.2*Math.PI],[2*Math.PI*.6*(-1),-1.2*Math.PI]],
  },
  {
    week: "06", start: 2, pause: 0,
    why: "A finite lever arm times zero gives zero. In the second case substituting the forward shift into the reference-transfer equation cancels the positive quarter-chord moment.",
    quantities: [[.25-.05/.4,.125],[.05+(.125-.25)*.4,0]],
  },
  {
    week: "07", start: 1, pause: 2,
    why: "The effective denominator scales with loading efficiency and squared span. Holding that product constant establishes the break-even efficiency directly.",
    quantities: [[.625*1.2**2,.9],[.9/1.2,.75],[.9/(.75*1.2**2),5/6]],
  },
  {
    week: "08", start: 0, pause: 1,
    why: "Differentiate the similarity coordinate with respect to dimensional height. Doubling thickness divides that factor by two. The linear profile also halves the original gradient at fixed thickness.",
    quantities: [[2*15/.006,5000],[1.8e-5*15/.003,.09],[1.8e-5*2*15/.003,.18]],
  },
  {
    week: "09", start: 1, pause: 0,
    why: "Subtraction removes one shared offset. Under independent errors, the maximum possible later-minus-earlier difference occurs at the high later endpoint and low earlier endpoint.",
    quantities: [[(1.11+.025)-(1.14-.025),.02],[1.14+.025,1.165],[1.11-.025,1.085]],
  },
  {
    week: "10", start: 2, pause: 1,
    why: "The fluid control volume receives a downstream pressure force from the difference of upstream and outlet pressures. For an outlet excess this term reverses sign in the force sum.",
    quantities: [[3*.2,.6],[1.8+(-3)*.2,1.2]],
  },
  {
    week: "11", start: 0, pause: 2,
    why: "At fixed Mach both pressures scale linearly with static pressure. The pressure ratio as a function of squared Mach is strictly convex with initial slope 0.7, so its increment exceeds the tangent prediction.",
    quantities: [[.7*100*.4**2,11.2],[100*((1+.2*.4**2)**3.5-1),11.655,.001]],
  },
  {
    week: "12", start: 2, pause: 1,
    why: "Distinct squared lift values determine a line’s slope and intercept. Inserting equal-magnitude signed lift coefficients produces equal predictions, which separate observations could challenge.",
    quantities: [[(.052-.028)/(.8**2-.4**2),.05],[.02+.05*(-.8)**2,.052]],
  },
  {
    week: "13", start: 1, pause: 0,
    why: "A moment transfer uses the cross product of reference displacement with force. For a purely chordwise shift only the normal component contributes. Half the stated shift adds just the needed moment.",
    quantities: [[.24+.012/.6,.26],[-.012+.6*(.28-.24),.012]],
  },
  {
    week: "14", start: 2, pause: 1,
    why: "The independent rectangular domain admits the simultaneous high numerator and low denominator. Under the tightened bound even the worst denominator times the ceiling permits 0.6336 N, above the largest drag.",
    quantities: [[198*.1*.032,.6336],[.63/(198*.1),.03181818]],
  },
] satisfies Evidence[]
