import type {Evidence} from '../../../src/degree/tutorial/schema'

export default [
  {
    week: "01", start: 0, pause: 2,
    why: "Sample age spans acquisition to use. A constant-speed trajectory at the bound attains the limiting stale displacement over the full hold. The average and start values both understate this worst case.",
    quantities: [[80-15-10-20-5,30],[100*(.18+.16),34],[100*(.18+.16)-30,4]],
  },
  {
    week: "02", start: 2, pause: 1,
    why: "With one-based sample labels, time in milliseconds is index minus one. A missing fourth-millisecond record erases the run begun at 3 ms and leaves valid post-gap samples only at 5 and 6 ms.",
    quantities: [[(4-1)*1,3],[6-5+1,2],[3+(3-1)*1,5]],
  },
  {
    week: "03", start: 1, pause: 0,
    why: "The forward cycle maps 00,01,11,10 to indices 0,1,2,3. Stepping from index 2 to 1 is negative. The recovered suffix goes 0→3→2 modulo four, two more negative transitions.",
    quantities: [[1-2,-1],[3-4+(2-3),-2],[1+1-1-1,0]],
  },
  {
    week: "04", start: 2, pause: 0,
    why: "For symmetric current the smaller voltage span sets gain. The midpoint equalizes the spans. Moving the offset upward reduces only the positive-side allowance to 1.30 V and makes that side controlling.",
    quantities: [[(.25+3.05)/2,1.65],[1.65-.25,1.4],[(3.05-1.75)/(.02*4),16.25],[(1.75-.25)/.08,18.75],[3**2*.02,.18]],
  },
  {
    week: "05", start: 1, pause: 2,
    why: "A byte has 8+1+1 bits on this line. At 120 bits per packet and no gaps, the quarter-second service budget is exactly 240 packets. Since wire time exceeds packet spacing the source keeps the line busy.",
    quantities: [[(1+8+1)*12,120],[.25*115200/120,240],[250-240,10]],
  },
  {
    week: "06", start: 2, pause: 0,
    why: "Torque follows signed current. At the new current the original 8 V induced term and the resistive drop cancel. The mechanical-to-electrical conversion magnitude equals the resistive heat generation.",
    quantities: [[.08*(-2)*100,-16],[(-2)**2*1,4],[(-2)*(.08*100-2),-12],[8-8*1,0],[.08*8*100,64]],
  },
  {
    week: "07", start: 1, pause: 2,
    why: "Periodic current requires equal positive and negative inductive volt-seconds. The exact exponential map acts on the displacement from each equilibrium. A half-cycle lasts one twentieth of a time constant.",
    quantities: [[(24*.5-8)/2,2],[.001/2*1e6,500],[100*(-Math.expm1(-.05)),4.87705755],[2+6*Math.tanh(.025),2.14996876]],
  },
  {
    week: "08", start: 0, pause: 1,
    why: "Integrating the first-order model over a period gives mean rise equal to the mean commanded equilibrium. The hot and cold endpoints satisfy exponential maps with equal initial and final cycle states. In the long-period limit the hot endpoint approaches 48 K.",
    quantities: [[48*2/5,19.2],[48*Math.expm1(-.2)/Math.expm1(-.5),22.11,.01],[48*Math.expm1(-.2)*Math.exp(-.3)/Math.expm1(-.5),16.38,.01]],
  },
  {
    week: "09", start: 1, pause: 2,
    why: "Subtracting the two equations T=Jα+R cancels equal resistance at matched speed. Adding the same constant to both torques leaves the fitted slope invariant and increases the torque intercept by the added constant.",
    quantities: [[(.30-.06)/(100+60),.0015],[(.32-.08)/(100+60),.0015],[.32-.0015*100,.17],[.06+.0015*60,.15]],
  },
  {
    week: "10", start: 0, pause: 2,
    why: "The stored term is the manual command minus the two known contributions. Its derivative with respect to feedforward at a fixed error and target is −1. Matching this instant does not constrain subsequent updates.",
    quantities: [[1.2-2*.3-.1,.5],[1.2-.6-(.1+.15),.35],[.35-.5,-.15]],
  },
  {
    week: "11", start: 0, pause: 1,
    why: "Sampling a clamped path returns its endpoint on the first grid instant at or beyond duration. Moving the end onto the update grid removes the timing mismatch but retains a sequence of held intermediate values.",
    quantities: [[5*Math.ceil(12/5),15],[5*Math.ceil(20/5),20],[15/20,.75]],
  },
  {
    week: "12", start: 1, pause: 2,
    why: "The pair records a set of edges over one interval, not a physical sequence. Reading the same index flag after arming would bypass the later-sample guard. Independent event times or an additional fresh sample would be needed.",
  },
  {
    week: "13", start: 2, pause: 0,
    why: "The true position increment is an integral of signed velocity. Once that increment is nonpositive, the positive residual cannot exceed the static allowance, leaving at least 35 μm inconsistent with the assumed model.",
    quantities: [[(20.065-20)*1000,65],[100*.40,40],[65-30,35]],
  },
  {
    week: "14", start: 1, pause: 2,
    why: "The instantaneous balance is v=Ri+Kₑu+L di/dt. Holding current fixed removes the last term but leaves both resistive and motion terms. At the original rate these terms demand more voltage than the ceiling.",
    quantities: [[(8*3+6)/10,3],[3*2+10*.5,11],[11+.004*500,13],[(12-11)/.004,250]],
  },
] satisfies Evidence[]
