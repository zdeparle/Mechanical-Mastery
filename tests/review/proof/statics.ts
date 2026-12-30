import type { Review } from '../../../src/degree/review/schema'

export default [
  {
    week: "01", rationale: "Use coordinates (1,0) and (1/2,√3/2) to form the force and resolve it by dot products. Invert the two scalar equations to recover both signed multipliers.",
    quantities: [[24-10*.5,19],[19*.5-10*3/4,2],[(4*19-2*2)/3,24],[(4*2-2*19)/3,-10]],
  },
  {week: '02', rationale: 'Taking the horizontal balance first eliminates the weight. The steeper side’s cosine is smaller and its tension is correspondingly larger.',
    quantities: [[Math.cos(Math.PI/6)/Math.cos(Math.PI/3),Math.sqrt(3)]]},
  {
    week: "03", rationale: "Locate the force by moments about the left end, then verify it independently about the right end. A force confined within the strip would have the wrong moment sign.",
    quantities: [[85-65,20],[-65*.24/20,-.78],[85*.24,20.4],[20*(.78+.24),20.4]],
  },
  {
    week: "04", rationale: "Check vertical balance and evaluate moments about the right support independently. At the limiting couple all of the vertical reaction transfers to the left support.",
    quantities: [[270*.19,51.3],[(51.3-33.3)/.45,40],[270-40,230],[270*(.45-.19)+33.3-230*.45,0]],
  },
  {week: '05', rationale: 'Bearing stations have no transverse offsets. Cross products of their station vectors with radial forces have no x component.'},
  {
    week: '06', rationale: "Integrate each half into its midpoint and compare moments about midspan and about the left end.",
    quantities: [[4*5/2,10],[3.75-1.25,2.5],[10*1.25,12.5],[10*3.75-10*1.25,25],[4*5**2/4,25]],
  },
  {
    week: "07", rationale: "Normalize the diagonal, then add horizontal components at two side loads and at the zero-force boundary.",
    quantities: [[Math.hypot(5,12),13],[10*13/5,26],[26*12/13,24],[24-8-16,0],[24+8-32,0],[24-24,0]],
  },
  {
    week: '08', rationale: "Recover the resultant from the two perpendicular loads and reverse the third-arm force to close the pin balance.",
    quantities: [[Math.hypot(63,84),105],[63-105*3/5,0],[84-105*4/5,0]],
  },
  {
    week: '09', rationale: "Convert the offset to meters and compare signed moments about both points.",
    quantities: [[25/1000,.025],[0-(-.025)*600,15],[-600*.025+15,0]],
  },
  {week: '10', rationale: 'Equal end moments require symmetric shear ordinates of opposite signs. Integrating the positive triangular half gives the midspan rise.',
    quantities: [[7*4/2,14],[.5*2*14,14],[7*4**2/8,14]]},
  {
    week: "11", rationale: "For every allowed first response the second is the imposed force minus the first. Verify both extremes directly and compare their collapse at the sum of the limits.",
    quantities: [[46-31,15],[Math.min(22,46+31),22],[46-22,24],[53-31,22],[22+31,53]],
  },
  {week: '12', rationale: 'Solving the sum and ratio equations gives the tension difference fraction. Taking μ to zero makes the ratio one.',
    quantities: [[3/(1+3),.75],[1/4,.25],[.75-.25,.5],[(Math.exp(0)-1)/(Math.exp(0)+1),0]]},
  {week: '13', rationale: 'Orthogonal coordinates preserve squared radius for each point separately. Interchanging axes or taking the eigenvalue sum preserves the same integral.',
    quantities: [[(4**2+7**2)-((-7)**2+4**2),0]]},
  {week: '14', rationale: 'For all permitted dq the total signed work coefficient must vanish. A nonzero weight gradient then cannot be offset by any force acting at zero first-order travel.'},
] satisfies Review[]
