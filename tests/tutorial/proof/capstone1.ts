import type {Evidence} from '../../../src/degree/tutorial/schema'

export default [
  {
    week: "01", start: 0, pause: 2,
    why: "Locally the maximum of the two durations changes only when conversion changes. Latest return start equals the controlling finish less the travel time.",
    quantities: [[Math.max(13,12),13],[Math.max(14,11),14],[14-12,2]],
  },
  {
    week: "02", start: 1, pause: 0,
    why: "The worst absolute error occurs at the lower endpoint of this wholly negative interval. Solve absolute error plus bound equal to tolerance for the largest acceptable bound.",
    quantities: [[(319.926-320)*1000,-74],[80-74,6],[74+8,82]],
  },
  {
    week: "03", start: 2, pause: 1,
    why: "The expected time is the total service duration over the accepted count. Reweighting from 80% clean to 70% clean gives the new mean directly.",
    quantities: [[.7*75+.3*135,93],[93-87,6]],
  },
  {
    week: "04", start: 1, pause: 2,
    why: "Matched rates give zero net change. Over the double-stall interval the sensor runs for 0.34 s while the receiver runs for 0.10 s.",
    quantities: [[4-4,0],[4*(.12+.1+.12)-6*.1,.76],[.48-.1*2,.28]],
  },
  {
    week: "05", start: 0, pause: 1,
    why: "Swept span equals the bed length plus the difference of its extreme center coordinates. The clearance allowance applies separately to the two physical ends.",
    quantities: [[640+305-(-305),1250],[1250+2*15-1200,80]],
  },
  {
    week: "06", start: 2, pause: 0,
    why: "For independent box limits, the minimum of B minus A uses the opposite extremes. A bound on the difference itself replaces that sum of limits.",
    quantities: [[.7*(4+4),5.6],[5-.7*4,2.2]],
  },
  {
    week: "07", start: 1, pause: 2,
    why: "For positive speed the pointwise path-time integrand is bounded by the reciprocal speed floor. The revised total adds the specified ramp and sequential file maxima.",
    quantities: [[600/47+.4+4.8,17.96595745],[18-.4-4.8-600/47,.03404255],[600/47+.4+4.9-18,.06595745]],
  },
  {
    week: "08", start: 0, pause: 1,
    why: "The first-order height contribution vanishes when sensitivity is zero. Translating the entire bounded interval by six gives endpoints one and eleven.",
    quantities: [[-40*0,0],[6-5,1],[6+5,11],[Math.hypot(5,6),7.81025,.00001]],
  },
  {
    week: "09", start: 2, pause: 0,
    why: "An offset changes phase while preserving pitch. Subtracting the signed placement errors gives a spacing error of minus ten for this ordering.",
    quantities: [[5+3*10,35],[100+(-5)-(+5),90]],
  },
  {
    week: "10", start: 0, pause: 2,
    why: "The retained fraction acts only on the previous excess, initially zero. The recurrence maps the entire interval from zero to two into a smaller interval whose upper endpoint is 1.9.",
    quantities: [[1.3+.3*1.3,1.69],[1.3+.3*2,1.9],[1.3/(1-.3),13/7]],
  },
  {
    week: "11", start: 1, pause: 2,
    why: "At fixed response delay, continued acceleration adds half acceleration times delay squared to travel and acceleration times delay to speed. Subsequent stopping time and mean speed both scale with initial braking speed.",
    quantities: [[50+100*.08,58],[.5*100*.08**2,.32],[(58/50)**2-1,.3456]],
  },
  {
    week: "12", start: 0, pause: 1,
    why: "A bound already supplied on a difference is counted once. With separate values the opposing signs matter. The revised bound generates a closed subset of the acceptance interval.",
    quantities: [[3-(-3),6],[10-2,8],[10+2,12]],
  },
  {
    week: "13", start: 2, pause: 0,
    why: "A repeat invokes a full acquisition. Grouping the three passes within one seating leaves only the Cartesian product of factor levels as distinct seating events.",
    quantities: [[3*2*2,12],[36/3,12],[36*9,324]],
  },
  {
    week: "14", start: 1, pause: 0,
    why: "At constant speed the revised travel scales with exposure. Multiplying millimetres per second by milliseconds gives micrometres, so the high-speed endpoint is directly comparable with the specified limit.",
    quantities: [[48*.52,24.96],[48.2*.52,25.064],[.2*.52,.104]],
  },
] satisfies Evidence[]
