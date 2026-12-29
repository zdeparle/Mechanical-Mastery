import type { Review } from '../../../src/degree/review/schema'

export default [
  {week: '01', rationale: 'Subtracting twice the normal projection reverses its sign and leaves the orthogonal part untouched. Compare the squared norms.',
    quantities: [[3**2+(-4)**2+2**2,29],[-4-2*(-4),4],[3**2+4**2+2**2,29]]},
  {week: '02', rationale: 'A scalar triple product with two proportional vectors vanishes. Directly shifting a z-axis origin leaves x and y unchanged.'},
  {week: '03', rationale: 'Orthogonality gives a fourth-power speed inequality. At constant speed the bound scales inversely as square root of curvature.',
    quantities: [[Math.sqrt(18/8)/Math.sqrt(18/2),.5]]},
  {
    week: "04", rationale: "Evaluate both rays at two radii. Pair each angle with its quarter-turn image to verify cancellation independent of radius.",
    quantities: [[(.01**2-.01**2)/(2*.01**2),0],[.01**2/.01**2,1],[(1e-8-1e-8)/(2e-8),0],[1e-8/1e-8,1],[Math.cos(.38)+Math.cos(.38+Math.PI),0]],
  },
  {week: '05', rationale: 'Reinsert the recovered local rate and gradient into each chain rule. The two motion terms have equal magnitudes and opposite signs.',
    quantities: [[(7-1)/2,3],[(7+1)/(.4*2),10],[3+.4*10,7],[3-.4*10,-1]]},
  {week: '06', rationale: 'Complete the square in x(c − x). For the resulting quadratic a centered difference recovers the derivative exactly.',
    quantities: [[((11**2-9**2)/4)/2,5],[10/2,5]]},
  {week: '07', rationale: 'The disk area ratio gives the uniform load fraction. The half-radius cut leaves an outer-to-inner ratio of three.',
    quantities: [[(1/Math.sqrt(2))**2,.5],[.5**2,.25],[(1-.5**2)/.5**2,3]]},
  {week: '08', rationale: 'Divide the solid angle by the complete sphere’s solid angle. The radial integral cancels.',
    quantities: [[(1-Math.cos(Math.PI/2))/2,.5],[(1-Math.cos(Math.PI/3))/2,.25]]},
  {
    week: "09", rationale: "Integrate the strip width explicitly and compute the endpoint separation by coordinate differences in the image.",
    quantities: [[(3-1)*(3-1),4],[Math.hypot(3-1,3**2-1**2),Math.sqrt(68)]],
  },
  {week: '10', rationale: 'When squared distances are subtracted, y² cancels. A point exactly on one axis supplies a limiting test.',
    quantities: [[2*(3+3)**2,72],[72/(4*2*3),3]]},
  {week: '11', rationale: 'The vertical segments contribute nothing. On the two horizontal edges the force has magnitudes zero and one, respectively.',
    quantities: [[0*(1-0),0],[1*(1-0),1]]},
  {week: '12', rationale: 'Circumference cancels the inverse-radius speed and the two normals oppose each other.',
    quantities: [[2*Math.PI*7*(3/7),6*Math.PI],[2*Math.PI*2*(-3/2),-6*Math.PI]]},
  {week: '13', rationale: 'For slope three the area factor is the square root of ten. The normal’s vertical component is the reciprocal factor.',
    quantities: [[-3*.7*Math.sqrt(10)/Math.sqrt(10),-2.1]]},
  {
    week: "14", rationale: "Subtract each shared term from the corresponding cell total and compare with the divergence over both cells. Correcting the second shared flux restores cancellation.",
    quantities: [[7-5,2],[-3-(-4.8),1.8],[7-3,4],[4-(2+1.8),.2],[(7-5)+(-3+5),4]],
  },
] satisfies Review[]
