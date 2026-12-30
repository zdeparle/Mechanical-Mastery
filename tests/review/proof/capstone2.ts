import type {Review} from '../../../src/degree/review/schema'

export default [
  {
    week: "01", rationale: "Enumerate one complete row for each header, then multiply each stride by the row count to confirm length invariance.",
    quantities: [[340*576*4,783360],[576*4,2304],[340*4,1360],[1360*576,783360]],
  },
  {
    week: "02", rationale: "Enumerate the extreme separations over the six unordered distinct pairs. Reversing the order confirms the absolute difference test.",
    quantities: [[2+1-(0-1),4],[11+1-(9-1),4],[Math.max(...[0,2,9,11].flatMap((x,i)=>[0,2,9,11].map((y,j)=>i===j?0:Math.abs(x-y)+2))),13],[Number(4<=8&&8<13),1]],
  },
  {
    week: "03", rationale: "Evaluate the contrast on three linear readings plus a shared offset, then add the opposite endpoint and center errors. Summing the absolute coefficients gives the same bound.",
    quantities: [[(-.5+1-.5),0],[1009-(-9+1991)/2,18],[(.5+1+.5)*9,18]],
  },
  {
    week: "04", rationale: "Multiply the endpoint slopes by the corresponding positions and recover the indication. Evaluate the first-order excess at the upper endpoint exactly.",
    quantities: [[240/1.002,239.521,.0005],[240/.998,240.481,.0005],[240*.002,.48],[240/.998-240-.48,.0009619,.0000001]],
  },
  {
    week: "05", rationale: "Recover the offset from the first two shifted peaks. Substitute it in all three observations and predict another by halving the last oscillatory contribution.",
    quantities: [[(33-23)/(53-33),.5],[(33-.5*53)/(1-.5),13],[13+40*.5**2,23],[13+40*.5**3,18]],
  },
  {
    week: "06", rationale: "Simulate both competing histories by grouping images by attempt. Identical retries have one accepted version and no conflict. Changing the final image gives one conflicting request.",
    quantities: [[new Set(['a','a','a']).size,1],[['a','a','b'].filter(image=>image!=='a').length,1]],
  },
  {
    week: "07", rationale: "Construct a triangular rise between equal adjacent readings, with sides at the limiting slope. The center reaches half-gap times slope above the endpoints.",
    quantities: [[.05+.02*6,.17],[.05+.02*3,.11],[.05+.02*0,.05]],
  },
  {
    week: "08", rationale: "The correction cannot change the separation of the two extremes. Check their magnitudes at the centered solution and on either side of it. Interior readings cannot exceed the larger endpoint magnitude.",
    quantities: [[55-(-29),84],[-29-13,-42],[55-13,42],[Math.max(Math.abs(-29-12),Math.abs(55-12)),43],[Math.max(Math.abs(-29-14),Math.abs(55-14)),43]],
  },
  {
    week: "09", rationale: "Integrate the signed linear velocity first. Recover the absolute path by adding twice the magnitude of the negative triangle.",
    quantities: [[.60*36/48,.45],[.45*36/2,8.1],[.15*12/2,.9],[(36-12)*.60/2,7.2],[7.2+2*.9,9],[.6*(36**2+12**2)/(2*48),9]],
  },
  {
    week: "10", rationale: "Evaluate an arbitrary offset with the positive linear trend in the four cells. Compare the equal-sum pattern to the delayed final cell.",
    quantities: [[(5+2*28)+5-(5+2*20)-(5+2*8),0],[(5+2*31)+5-(5+2*20)-(5+2*8),6]],
  },
  {
    week: "11", rationale: "Choose the two readings with opposite extreme errors. A common error would retain unit weight everywhere because the signed weights always sum to one.",
    quantities: [[(125-25)/(75-25),2],[2*3-(-3),9],[2*3-3,3]],
  },
  {
    week: "12", rationale: "Recover total time saved across the ten tasks. A separate comparison with one representative task per reviewer reverses the sign.",
    quantities: [[(9*4-8)/10,2.8],[(4-8)/2,-2]],
  },
  {
    week: "13", rationale: "Reconstruct total committed storage for the last fitting attempt and the first excess attempt.",
    quantities: [[Math.floor((5000-120)/(2*64)),38],[38-34,4],[5000-120-38*128,16],[120+39*128-5000,112]],
  },
  {
    week: "14", rationale: "Intersect the first two sets to isolate B. B fails to appear in the heat set. Repeating by the other two pairings gives the same empty final set.",
    quantities: [[['A','B'].filter(x=>['B','C'].includes(x)).length,1],[['A','B'].filter(x=>['B','C'].includes(x)&&['A','C'].includes(x)).length,0]],
  },
] satisfies Review[]
