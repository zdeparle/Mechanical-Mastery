import type {Review} from '../../../src/degree/review/schema'

export default [
  {
    week: "01", rationale: "Both unknown compliance contributions multiply the same load, making their data columns identical for every load level. The gauge measurement contains no grip contribution and adds an independent equation.",
    quantities: [[.007+.014,.014+.014/2],[.014/2,.007]],
  },
  {
    week: "02", rationale: "The eliminated equations contain prescribed motions but no forces applied directly to eliminated coordinates. Recover the support action by restoring its full row. Its added force and the reaction increment cancel.",
    quantities: [[78-90,-12],[90-12,78]],
  },
  {
    week: "03", rationale: "The support row of the consistent-load formulation contains the left shape-function integral, half the length under uniform loading. Under zero extension this term alone supplies the left reaction.",
    quantities: [[-(1.7*140)/2,-119],[2*(-119)+140*1.7,0]],
  },
  {
    week: "04", rationale: "Independent cumulative coordinates for a free thermal expansion reproduce the two element strains and recover zero mechanical stress.",
    quantities: [[350e-6*240e3,84],[350e-6*(240+460)*1e3,245],[(245-84)/460000-350e-6,0]],
  },
  {
    week: "05", rationale: "Substitute the projected displacement into the bar energy. Its second derivative with respect to the one free coordinate yields the directional stiffness. The result vanishes at 90 degrees.",
    quantities: [[Math.cos(Math.PI/3)**2,.25],[Math.cos(Math.PI/2)**2,0]],
  },
  {
    week: "06", rationale: "The left slope shape is length times s(1 − s)² in normalized distance s. Its integral over the element is L² times one twelfth. The right slope shape is its negative mirror.",
    quantities: [[.5-2/3+.25,1/12],[-1/3+.25,-1/12]],
  },
  {
    week: "07", rationale: "Under zero axial extension normal compliance gives the third stress. Subtracting the common pressure leaves the same three principal differences, which determine von Mises stress.",
    quantities: [[.32*(75+75),48],[Math.sqrt(((75-75)**2+(75-48)**2+(48-75)**2)/2),27]],
  },
  {
    week: "08", rationale: "Every shape derivative has one power of coordinate difference over two powers of length from area. Its scale is inverse length. The two derivative factors cancel the area scale in the stiffness.",
    quantities: [[4*(1/2)**2,1],[8*(1/2)**2,2]],
  },
  {
    week: "09", rationale: "Evaluate the samples explicitly and compare with the separate power antiderivatives for the two coordinates.",
    quantities: [[4*(1/Math.sqrt(3))**4,4/9],[(1/3-(-1)**3/3)**2,4/9],[2*(1/5-(-1)**5/5),4/5]],
  },
  {
    week: "10", rationale: "Subtract adjacent terms and factor out one minus two to the negative order. The ratio is positive for positive order. The illustrative sequence gives a negative ratio despite decreasing magnitudes.",
    quantities: [[(1.32-1.38)/(1.38-1.36),-3]],
  },
  {
    week: "11", rationale: "Moving the signed outward film flow to the left yields a coefficient on the unknown and a known source on the right. A common offset cancels before multiplying by conductance.",
    quantities: [[1.7*(43-26),28.9],[1.7*(316.15-299.15),28.9]],
  },
  {
    week: "12", rationale: "Evaluate the two quadratic forms for a scalar shape under rescaling and contrast with increasing physical mass at fixed stiffness.",
    quantities: [[5*(-3)**2,45],[720*(-3)**2,6480],[Math.sqrt(6480/45),12],[Math.sqrt(720/5),12],[Math.sqrt(720/15)/12,1/Math.sqrt(3)]],
  },
  {
    week: "13", rationale: "Subtract the two force balances. The same imposed force cancels and the support increment remains. The result is independent of the penalty parameter once penetration is known.",
    quantities: [[320*6/1000,1.92],[(128-320*.28)-(128-320*.286),1.92]],
  },
  {
    week: "14", rationale: "Every radial force is parallel to its own radius, so their moment integral vanishes independently of pressure shape. Moving a support force to the bore center exposes the required balancing couple.",
    quantities: [[0-.018*(-730),13.14],[.018*730-13.14,0]],
  },
] satisfies Review[]
