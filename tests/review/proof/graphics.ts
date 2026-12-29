import type { Review } from '../../../src/degree/review/schema'

export default [
  {week: '01', rationale: 'A rigid planar motion gives the same first-order displacement gradient between any two reference locations. Compare a tip at twice the probe spacing.',
    quantities: [[(.06-.02)/40,.001],[2*.06,.12]]},
  {week: '02', rationale: 'For a displacement with components two, three and six the projected squared lengths are thirteen, forty and forty-five. Half their sum gives the true squared length.',
    quantities: [[Math.sqrt((13+40+45)/2),7],[Math.sqrt((0+9+9)/2),3]]},
  {
    week: "03", rationale: "Give the crossing a normal component of seven and a tangential component of seven times root three. Their Euclidean norm and dot product recover the stated angle and wall thickness.",
    quantities: [[Math.hypot(7,7*Math.sqrt(3)),14],[Math.acos(7/14)*180/Math.PI,60],[14*Math.cos(Math.PI/3),7]],
  },
  {
    week: "04", rationale: "Evaluate the signed dimension loop at both physical size limits and compare the width of the resulting interval with the width of the input interval.",
    quantities: [[28-.03,27.97],[28+3*.03,28.09],[28.16-28.09,.07],[28.16-27.97,.19],[28.09-27.97,.12],[.19-.07,.12]],
  },
  {
    week: "05", rationale: "Cross-sections perpendicular to the baseline form similar right triangles. Check both lever ratios and the zero lever at the reference line.",
    quantities: [[12*150/90,20],[12*150/45,40],[12*0/45,0]],
  },
  {week: '06', rationale: 'Expand both diameters independently for a 20 mm shaft and 20.05 mm bore. Their difference in micrometers gives the check.',
    quantities: [[(20.05*1.002-20*1.002)*1000,50.1],[20*1.002-20*1.002,0]]},
  {
    week: "07", rationale: "At the four corners with coordinates ±1 use trial plane slopes of seven and three and an intercept of five in micrometers. Averaging its four corner residuals recovers the center relation.",
    quantities: [[(21-5)-(-15-9-1+5)/4,21],[Number(21>19),1],[Math.max(21,0)-Math.min(21,0),21]],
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
