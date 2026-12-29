import type {Review} from '../../../src/degree/review/schema'

export default [
  {
    week: "01", rationale: "Construct the two batch ledgers with the same unchanged work. Cancel common entries including old repeat work if any. Compare the net time change with and without the last repeat.",
    quantities: [[29*4,116],[29*4-2*58,0],[29*4-3*58,-58]],
  },
  {
    week: "02", rationale: "Evaluate the assigned and true coordinates at the first and last sample separately, then subtract the two errors. An origin-only offset cancels.",
    quantities: [[-86/2,-43],[72*86-72.5*86,-43],[72*87-72.5*86-(-43),72]],
  },
  {
    week: "03", rationale: "Subtract corresponding class times first. Both differences are three seconds. Reweighting either dataset to the other’s class shares yields that same increase.",
    quantities: [[(68+128)/2,98],[.8*71+.2*131,83],[(71+131)/2-98,3],[83-(.8*68+.2*128),3]],
  },
  {
    week: "04", rationale: "Use the small rotation cross product with each lever arm. Reconstruct both readings from the resulting translation and angular displacement, converting milliradians times millimetres to micrometres.",
    quantities: [[(-8+26)/2,9],[(26+8)/(2*85),.2],[9-85*.2,-8],[9+85*.2,26]],
  },
  {
    week: "05", rationale: "Compute the line-limited and exposure-limited speeds independently. At the slower allowed speed the required trigger rate must fit the camera.",
    quantities: [[504/.09/700,8],[21/.5,42],[504/42,12],[19-504/42,7],[42/.09,466.6667,.0001]],
  },
  {
    week: "06", rationale: "Evaluate both ratings after clipping. A small further delay confined to the same pieces changes only the second rating by four points per second.",
    quantities: [[Math.min(100,(75-45)*4),100],[(75-60)*4,60],[Math.min(100,(75-49)*4),100],[(75-64)*4,44],[100-60,40],[100-44,56],[64-49,15]],
  },
  {
    week: "07", rationale: "Subtract the arithmetic estimate from the sum of traversal times. The excess is proportional to the square of the speed difference, so the error disappears only at equal speeds.",
    quantities: [[144/36,4],[144/48,3],[(36+48)/2,42],[288/42,6.86,.005],[48/.08,600]],
  },
  {
    week: "08", rationale: "Map each sag separately with upward height positive. Subtract the calibration contribution from the new one. The constant part of deflection drops out exactly.",
    quantities: [[-.24*46-(-.24*31),-3.6],[-.24*31-(-.24*31),0]],
  },
  {
    week: "09", rationale: "The product of the two positive torque terms is independent of radius. Their arithmetic mean is smallest when it equals the geometric mean. Evaluate the sum on each side.",
    quantities: [[Math.sqrt(.002*.5*.8/8)*1000,10],[8*.01/.8,.1],[.002*.5/.01,.1],[8*.02/.8+.002*.5/.02,.25],[8*.005/.8+.002*.5/.005,.25]],
  },
  {
    week: "10", rationale: "Sum the eight nonnegative local averages and place the whole sum in one entry. Both extreme profiles satisfy the same area average.",
    quantities: [[8*.26,2.08],[(2.08+7*0)/8,.26],[Number(.26<1.9&&1.9<2.08),1]],
  },
  {
    week: "11", rationale: "For the two extreme lists, count distinct misses. The union can have at most the population size and at least the size of the larger marginal list.",
    quantities: [[Math.min(40,75),40],[Math.max(0,40+75-1000),0],[40+75-40,75]],
  },
  {
    week: "12", rationale: "Set the first residual positive and second negative to obtain the largest true signed difference for the displayed positive difference. Check the adverse endpoints directly.",
    quantities: [[21-3-5,13],[13+3+5,21],[14+3+5,22]],
  },
  {
    week: "13", rationale: "Integrate the derivative bound from the nearer endpoint. A tent-shaped error profile approaches the upper limit even with fixed endpoint values.",
    quantities: [[27+46*.4/2,36.2],[(36.2-27)/23,.4]],
  },
  {
    week: "14", rationale: "Enumerate both extremes of the common input and then all four sign choices for two independently attainable inputs. Compare the largest magnitude in each set.",
    quantities: [[Math.max(...[-30,30].map(x=>Math.abs(.7*x-.4*x))),9],[.7*30,21],[.4*30,12],[Math.max(...[-30,30].flatMap(x=>[-30,30].map(y=>Math.abs(.7*x-.4*y)))),33]],
  },
] satisfies Review[]
