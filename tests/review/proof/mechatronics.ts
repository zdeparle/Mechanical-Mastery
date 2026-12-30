import type {Review} from '../../../src/degree/review/schema'

export default [
  {
    week: "01", rationale: "Distance from either observed endpoint is bounded by integrating absolute speed. Taking the smaller of the two allowances maximizes at the midpoint. A symmetric excursion with instantaneous reversal attains the ideal limit.",
    quantities: [[42*.0016/2*1000,33.6],[2*.0336/42,.0016]],
  },
  {
    week: "02", rationale: "Count integer multiples of T strictly inside the pulse endpoints. There are only four in this example. For any phase an additional high extending beyond the fifth sample would complete the run.",
    quantities: [[Math.floor(3.6/.8)-Math.floor(.1/.8),4],[3.6-.1,3.5],[4*.8,3.2]],
  },
  {
    week: "03", rationale: "Any two distinct increments within the open signed half range differ by less than one modulus. Check the alternatives by adding each to the starting reading and reducing modulo 64.",
    quantities: [[(58+15)%64,9],[(58-49)%64,9],[15-(-49),64]],
  },
  {
    week: "04", rationale: "The full-step to half-bin ratio is two raised to the power (N + 1). Compare logarithms at consecutive resolutions and verify the resulting exponential decay directly.",
    quantities: [[.72*Math.log(2),.499066,.000001],[Math.exp(-.499/.72),.500046,.000001]],
  },
  {
    week: "05", rationale: "Integrate the two extreme signed rate histories from their matching initial offset endpoints. Solve for the time at which either extreme first touches the allowed boundary.",
    quantities: [[80-26,54],[(80e-6-26e-6)/18e-6,3],[4*18e-6*1e6,72],[26+4*18,98],[26+4*0,26]],
  },
  {
    week: "06", rationale: "With fixed negative current, input power is a positive constant copper term plus a negative term linear in speed. Setting that sum to zero gives the threshold.",
    quantities: [[.8*1.7/.034,40],[.8*1.7**2+.034*40*(-1.7),0]],
  },
  {
    week: "07", rationale: "A linear ramp from a to b has mean square (a² + ab + b²)/3. Evaluate that antiderivative separately on the two current ranges and subtract the common direct-current loss.",
    quantities: [[1.5*2**2,6],[1.5*(1.6**2+1.6*2.4+2.4**2)/3-6,.08],[1.5*(1.2**2+1.2*2.8+2.8**2)/3-6,.32],[.32/.08,4]],
  },
  {
    week: "08", rationale: "Reconstruct the hot and cold endpoints for a representative decay factor and check the return mapping. Limits follow because the decay factor lies strictly between zero and one.",
    quantities: [[36/(1+.2),30],[.2*30,6],[36+(6-36)*.2,30]],
  },
  {
    week: "09", rationale: "At a change in acceleration of 50 rad/s² the measured changes in current would be 2 A bare and 3 A loaded. The torque increment for the disk alone fixes the common torque constant.",
    quantities: [[50*.040,2],[50*.060,3],[.006*50/(3-2),.30],[2*.30/50,.012],[3*.30/50,.018]],
  },
  {
    week: "10", rationale: "Both amplitude saturation and a slew limit create a signed discrepancy. The sign of its product with the state change tells whether the proposed update points farther into the active constraint.",
    quantities: [[(.72-.58)*.03,.0042],[(.72-.72)*.03,0]],
  },
  {
    week: "11", rationale: "Differentiate force equals mass times acceleration plus constant load to remove the load term. Compare the new jerk using three successive time rescalings and substitute the proposed factor.",
    quantities: [[.73**(-1/3),1.111,.001],[1/1.12**3,.712,.001],[1/1.12,.893,.001]],
  },
  {
    week: "12", rationale: "Evaluate both mappings at the original index count. The corrected mapping returns the reference coordinate there, while the late mapping adds pitch times the difference of the two zero references. The difference is constant.",
    quantities: [[23*(-3),-69],[-3*(-23),69]],
  },
  {
    week: "13", rationale: "Add the attainable travel interval to the simultaneous error interval. The lower end comes from zero travel and the upper end from maximum forward travel. A negative excess cannot arise from forward travel alone.",
    quantities: [[60*.2,12],[16+60*.2,28],[23-16,7]],
  },
  {
    week: "14", rationale: "Integrate the difference of the two velocities from the nearer endpoint. Taking its greatest absolute value over the whole interval covers any hidden reversal of relative motion.",
    quantities: [[Math.max(Math.abs(93-95),Math.abs(97-95)),2],[.003*2/2*1e3,3]],
  },
] satisfies Review[]
