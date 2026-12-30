import type { Review } from '../../../src/degree/review/schema'

export default [
  {week: '01', rationale: 'A rigid planar motion gives the same first-order displacement gradient between any two reference locations. Compare a tip at twice the probe spacing.',
    quantities: [[(.06-.02)/40,.001],[2*.06,.12]]},
  {
    week: '02', rationale: "List the two depth assignments. They yield identical projections onto xz and xy. Their yz slopes have opposite signs and their squared separations agree.",
    quantities: [[(28-8)/(36-12),5/6],[(8-28)/(36-12),-5/6],[(28-8)**2+24**2,(8-28)**2+24**2]],
  },
  {
    week: "03", rationale: "Give the crossing a normal component of seven and a tangential component of seven times root three. Their Euclidean norm and dot product recover the stated angle and wall thickness.",
    quantities: [[Math.hypot(7,7*Math.sqrt(3)),14],[Math.acos(7/14)*180/Math.PI,60],[14*Math.cos(Math.PI/3),7]],
  },
  {
    week: "04", rationale: "Evaluate the signed dimension loop at both physical size limits and compare the width of the resulting interval with the width of the input interval.",
    quantities: [[28-.03,27.97],[28+3*.03,28.09],[28.16-28.09,.07],[28.16-27.97,.19],[28.09-27.97,.12],[.19-.07,.12]],
  },
  {
    week: "05", rationale: "Use barycentric weights with respect to the three support points. Negative weight denotes extrapolation of the seating plane past the triangle.",
    quantities: [[(1-.6-.5)*0+.6*10-.5*8,2],[.4*10-.5*8,0],[10-8,2],[.6*50,30],[.5*80,40]],
  },
  {week: '06', rationale: 'Expand both diameters independently for a 20 mm shaft and 20.05 mm bore. Their difference in micrometers gives the check.',
    quantities: [[(20.05*1.002-20*1.002)*1000,50.1],[20*1.002-20*1.002,0]]},
  {
    week: "07", rationale: "At a 2 mm base thickness use opposite 12 μm bows. Both midpoint heights are zero, and the changes in thickness and in individual heights differ by a factor of two.",
    quantities: [[(1012-1012)/2,0],[1012-1000,12],[-1012+1000,-12],[1012-(-1012)-2000,24]],
  },
  {week: '08', rationale: 'A cylinder is convex. Interpolating equal and opposite signed offsets at half length gives zero even for two outlying endpoints.',
    quantities: [[(.19-.19)/2,0]]},
  {week: '09', rationale: 'Compute both endpoint coordinates from the center. Adding half the new length recovers b and subtracting it gives b minus the whole length.',
    quantities: [[(80-44/2)-(80-30/2),-7],[(80-44)-(80-30),-14]]},
  {week: '10', rationale: 'A circular slab of radius three and thickness two recovers the missing material. Area scales with the square of radius.',
    quantities: [[Math.PI*3**2*2,18*Math.PI],[6**2/3**2,4]]},
  {
    week: "11", rationale: "Intersect the first slide range with the interval imposed by the second. The interior example has multiple solutions, while the upper limit has a single solution.",
    quantities: [[25+15,40],[30+10,40],[36+22,58],[Math.max(58-22,0),36],[Math.min(58,36),36]],
  },
  {
    week: "12", rationale: "Choose an original bore of 5053 micrometers and pins of 5000 to 5018 micrometers. Change one component at a time and evaluate the two extremes.",
    quantities: [[5053-5018,35],[5053-5000,53],[5053-(5018+40),-5],[5053-(5000+40),13],[5093-5018,75],[5093-5000,93]],
  },
  {week: '13', rationale: 'For a fixed symmetric interval the allowable center range disappears when twice the uncertainty exceeds the available width.',
    quantities: [[30-2*15,0],[30-2*16,-2]]},
  {week: '14', rationale: 'Each of the two clearance inequalities gives one endpoint of the allowable translation. Their sum eliminates the adjustable coordinate.',
    quantities: [[3-1,2],[6-3,3],[4+4-(1+6),1]]},
] satisfies Review[]
