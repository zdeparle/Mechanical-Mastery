import type {Review} from '../../../src/degree/review/schema'

export default [
  {
    week: "01", rationale: "Subtract the second-link vector from both points. The distances remaining must equal the first link length. Check the center against both unconstrained radius limits separately.",
    quantities: [[Math.hypot(280,160-160),280],[Math.hypot(0,160-160),0],[280-160,120],[280+160,440]],
  },
  {
    week: "02", rationale: "Form each determinant by scalar multiplication and subtraction. The opposite signs coexist with equal third-side length, confirming that a complete distance check alone misses handedness.",
    quantities: [[6*4-2*1,22],[6*(-4)-2*(-1),-22],[6**2+1,37],[2**2+4**2,20],[(6-2)**2+(1-4)**2,(6-2)**2+(-1+4)**2]],
  },
  {
    week: "03", rationale: "Advance along a unit vector in the angular velocity direction is negative fifteen millimetres per second here. Divide by the magnitude five. Compare direct projection and the dot-product formula.",
    quantities: [[-15/5,-3],[(0*4+0*7-5*15)/25,-3]],
  },
  {
    week: "04", rationale: "Apply the final rotation to both collinear translations. Their sum is the same for any heading while the length measured before the offset changes.",
    quantities: [[184+36,220],[201+19,220],[220*Math.cos(Math.PI/3),110],[201-184,17]],
  },
  {
    week: "05", rationale: "Substitute the boundary angle into the squared cosine-law radius. The two solutions with opposite elbow signs give the same radius by symmetry.",
    quantities: [[Math.sqrt(2*215**2*(1+Math.cos(4*Math.PI/5))),132.88,.005],[430*Math.cos(2*Math.PI/5),132.88,.005],[430*Math.cos(Math.PI/2),0]],
  },
  {
    week: "06", rationale: "Rotate two sample columns with one proper rotation matrix. Invariance of all three independent entries of the two-dimensional Gram matrix proves invariance of its eigenvalues.",
    quantities: [[(-2)**2+3**2,3**2+2**2],[(-2)*1+3*4,3*4+2*(-1)],[1**2+4**2,4**2+(-1)**2]],
  },
  {
    week: "07", rationale: "Calculate the inverse correction from the proposed output. Subtract the resulting joint correction, then recompute the first-order task change directly.",
    quantities: [[.15*(.15*.024)/(.15**2+.15**2),.012],[.15*(.024-.012)*1000,1.8]],
  },
  {
    week: "08", rationale: "Calculate force times speed and moment times angular rate separately. Parallel force and radius give zero moment and a zero tangential component.",
    quantities: [[.14*1.8*15,3.78],[.14*15,2.10],[2.10*1.8,3.78],[.14*15*Math.sin(0),0]],
  },
  {
    week: "09", rationale: "Expand the determinant of the two-mass model and cancel the linear cosine terms. Independently test a null tip direction with equal links and positive elbow speed.",
    quantities: [[(.25+.25)*1+.25*(-2),0],[.25*1,.25],[((2+3)*.25**2+3*.25**2+6*.25**2)*(3*.25**2)-(3*2*.25**2)**2,2*3*.25**4]],
  },
  {
    week: "10", rationale: "Differentiate the composition with time divided by k. Both acceleration and velocity products gain the same inverse-square multiplier. Add the unchanged static term after rescaling.",
    quantities: [[7.5-4.8,2.7],[7.5-4.8/4,6.3],[7.5-4.8/4-6,.3]],
  },
  {
    week: "11", rationale: "Apply the triangle inequality to the same material point at each endpoint and each interior time. Adding the two bounds retains validity even when different points realize the two endpoint minima.",
    quantities: [[(32+28-38)/2,11],[32-11,21],[28-11,17],[21+17,38]],
  },
  {
    week: "12", rationale: "Compute force times each compliance and sum, then independently reduce both pairs to equivalent stiffness. Additional force points on the same line cannot choose between them.",
    quantities: [[16/32,.5],[16/20,.8],[16/80,.2],[16/20+16/80,1],[32*32/64,20*80/100]],
  },
  {
    week: "13", rationale: "Add the four rigid motions in temporal order. Check that the final heading is zero but the Euclidean displacement is positive. Each turning arc produces the opposite signed wheel distance on its return.",
    quantities: [[140-140*Math.cos(Math.PI/2),140],[-140*Math.sin(Math.PI/2),-140],[Math.hypot(140,140),198,.02]],
  },
  {
    week: "14", rationale: "Apply work and energy to the entire rigid assembly rotating about the base. There is no gravity work in the horizontal plane. A single rise and fall in speed gives twice the maximum energy in absolute work.",
    quantities: [[.5*.32*1.75**2,.49],[.49-.49,0],[.49*2,.98]],
  },
] satisfies Review[]
