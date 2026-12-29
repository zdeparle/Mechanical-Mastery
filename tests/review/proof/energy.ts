import type {Review} from '../../../src/degree/review/schema'

export default [
  {
    week: "01", rationale: "Sum positive differences directly to compute backup at the three capacities. Each load block has slope minus its duration below its own load and zero above.",
    quantities: [[(13-11)*4-(13-12)*4,4],[(13-10)*4+(11-10)*7-(13-11)*4,11]],
  },
  {
    week: "02", rationale: "Count oxygen moles per mole methane. The downstream oxygen surplus and accompanying nitrogen agree with a single larger feed, while the upstream surplus differs.",
    quantities: [[1.07+.09,1.16],[2*1.07-2+2*.09,2*1.16-2],[2*1.07*3.76+2*.09*3.76,2*1.16*3.76]],
  },
  {
    week: "03", rationale: "Reversible heat rejected to warm a unit mass by dT is specific heat times dT. The engine absorbs this times ambient temperature divided by stream temperature. Integrate the difference from inlet to ambient.",
    quantities: [[Math.log(1/.9)-.1,.9-1-Math.log(.9)],[1-1-Math.log(1),0]],
  },
  {
    week: "04", rationale: "Expand the outlet and inlet products separately using absolute velocity and subtract. The common relative term factors with the blade speed difference.",
    quantities: [[24**2-17**2,287],[24*(24-41)-17*(17-41),0]],
  },
  {
    week: "05", rationale: "Write compressor rise and turbine drop in units of compressor inlet temperature. Substitution at each endpoint cancels the two specific work terms independently.",
    quantities: [[5*.8*.75,3],[(3-1)/.8,2.5],[5*.75*(1-1/3),2.5],[5*.75*(1-1/1)-(1-1)/.8,0]],
  },
  {
    week: "06", rationale: "Subtract the old efficiency times the new heat input from the new net work. The old terms cancel. The incremental thermal efficiency in the second case lies below the original.",
    quantities: [[(1-.37)*400,252],[400-268,132],[132/400,.33]],
  },
  {
    week: "07", rationale: "Apply energy balances in gas-path order. The gas reaching the economizer is unchanged at fixed flow and steam states. Only the last section removes less energy, leaving the stack hotter.",
    quantities: [[1.4*125,175],[1.4*125/14,12.5]],
  },
  {
    week: "08", rationale: "At a tie, divide actual useful heat by thermal efficiency and compare directly with the primary fuel for electric service.",
    quantities: [[14*.84/(56*.42),.5],[56*.5,28],[14/.42,28/.84]],
  },
  {
    week: "09", rationale: "Balance energy around the cabinet first, then charge the compressor and fan at the electric meter. Verify the incremental refrigeration by multiplying the additional compressor input by the COP.",
    quantities: [[48*2.75,132],[48+132,180],[180-132,48]],
  },
  {
    week: "10", rationale: "Calculate four separate input energies before differencing. Exchanging the starting COPs reverses the preferred bin.",
    quantities: [[840/2-840/2.5,84],[840/3.5-840/4,30],[3*(840/3.5-840/4),90]],
  },
  {
    week: "11", rationale: "Hold vapor mole fraction fixed during a hypothetical absolute pressure change from 95 to 76 kPa. The calculated vapor-to-dry-air mass ratio is identical at both endpoints.",
    quantities: [[.55*4,2.2],[2.2*76/95,1.76],[1.76/4,.44],[.622*2.2/(95-2.2),.622*1.76/(76-1.76)]],
  },
  {
    week: "12", rationale: "Use the fixed point of the inventory update, then track the remaining deficit. Multiplication by positive r shrinks that deficit without ever reaching zero from a finite starting gap.",
    quantities: [[2.8/(1-.96),70],[.96*70+2.8,70],[2.8*(1-.96**3)/.04,2.8*(1+.96+.96**2)]],
  },
  {
    week: "13", rationale: "Differentiate the sum of linear and cubic terms, weighting their slopes by original powers. Compare the finite change with the tangent estimate at equal component powers.",
    quantities: [[1+2*.5,2],[.99**3*100,97.03,.001],[(1-(.99+.99**3)/2)*100,1.985,.001]],
  },
  {
    week: "14", rationale: "Any feasible allocation must reserve the hotter service from the flexible source. Assigning that amount first is constructive proof of sufficiency since both remaining sources can meet the lower grade.",
    quantities: [[77-74,3],[74+53-77-42,8],[53-42,11]],
  },
] satisfies Review[]
