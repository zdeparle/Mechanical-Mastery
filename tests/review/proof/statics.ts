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
  {week: '06', rationale: 'About the left end subtract the downward load’s quarter-span moment from the upward load’s three-quarter-span moment.',
    quantities: [[8*3/2,12],[3*.5,1.5],[12*(2.25-.75),18]]},
  {
    week: "07", rationale: "Add the signed components directly in both candidate states. Its direction vector before normalization has length five. It supplies three and four kilonewtons in the trial with positive tension.",
    quantities: [[Math.hypot(3,4),5],[-3+5*3/5,0],[9+5*4/5-13,0],[0+13-13,0]],
  },
  {week: '08', rationale: 'Choose the origin halfway between contacts and sum the signed moments. Taking moments at the lower contact gives the same clockwise result.',
    quantities: [[-2*240*.0035,-1.68],[-240*.007,-1.68],[240-240,0]]},
  {week: '09', rationale: 'The one-sided balances differ only by the concentrated actions. Integrating a bounded intensity over a vanishing interval cannot contribute a jump.'},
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
