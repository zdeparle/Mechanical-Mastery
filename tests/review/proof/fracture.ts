import type {Review} from '../../../src/degree/review/schema'

export default [
  {
    week: "01", rationale: "Set A and B at the same time and choose the combination that maximizes the apparent gap. Any larger observation requires a real separation.",
    quantities: [[(40+11)-(40+2),9],[(50-11)-(40-2),1]],
  },
  {
    week: "02", rationale: "Resolve the actual force onto the face normal separately. The transverse mean multiplied by projected area must recover the applied force.",
    quantities: [[64*Math.cos(Math.PI/3),32],[4800/32,150],[4800/64,75],[150*32,4800]],
  },
  {
    week: "03", rationale: "Compute the intensities from the two readings with distances converted independently. The farther point lies nine times as far from the tip.",
    quantities: [[240*Math.sqrt(2*Math.PI*.00018),80*Math.sqrt(2*Math.PI*.00162)],[1.62/.18,9],[240/Math.sqrt(9),80]],
  },
  {
    week: "04", rationale: "Evaluate the reduction in potential energy under fixed force for a 0.2 mm increase in full length with constant slope. Divide by the new projected area.",
    quantities: [[.5*1500**2*(4e-6*.0002)/(.009*.0002),500],[1500**2*8e-6/(4*.009),500]],
  },
  {
    week: "05", rationale: "Evaluate both normalized Goodman amplitudes at the proposed crossing. A larger revised mean reduces its positive denominator further.",
    quantities: [[720-1.4/1.8*(720-180),300],[1.8/(1-180/720),2.4],[1.4/(1-300/720),2.4]],
  },
  {
    week: "06", rationale: "Compare the original term with both nearest whole counts in units of damage per production cycle. Removing two startups gives an exact whole-count exchange.",
    quantities: [[72000/3200,22.5],[(22/72000-1/3200)*144000,-1],[(23/72000-1/3200)*144000,1],[2/3200,45/72000]],
  },
  {
    week: "07", rationale: "Evaluate the integrated cycle factors before and after the proposed midpoint. The growth constant cancels in their ratio.",
    quantities: [[1/Math.sqrt(2.25),2/3],[1/Math.sqrt(9),1/3],[1/Math.sqrt(2.25)-1/Math.sqrt(4),1/Math.sqrt(4)-1/Math.sqrt(9)],[(2.25+9)/2,5.625]],
  },
  {
    week: "08", rationale: "Construct the two extremes by assigning disjoint miss lists or nesting the smaller inside the larger. The product estimate is only one feasible joint probability in a population model.",
    quantities: [[Math.max(0,12+18-100),0],[Math.min(12,18),12],[100*.12*.18,2.16]],
  },
  {
    week: "09", rationale: "Expand both quadratics and cancel the common mean contribution. Divide the difference by the original two-stage result to normalize the shortfall.",
    quantities: [[(40**2+80**2)/2,4000],[((40+80)/2)**2,3600],[((80-40)/2)**2,400],[100*(4000-3600)/4000,10]],
  },
  {
    week: "10", rationale: "Take the product of the twelve unit survival factors under the proposed hazard. Inverting the probability of no failures yields the bound for a prespecified exposure.",
    quantities: [[-Math.log(.05)/(12*250),.001,.000002],[Math.exp(-.001*250)**12,.05,.0003],[0/3000,0]],
  },
  {
    week: "11", rationale: "Recover the shape from the outside ages and predict the center by a power law. Then compare the result with the arithmetic mean on the probability scale.",
    quantities: [[180**2,60*540],[.04*(180/60)**(Math.log(.81/.04)/Math.log(540/60)),.18],[Math.exp(-.18),.835,.0005],[(Math.exp(-.04)+Math.exp(-.81))/2,.703,.0005]],
  },
  {
    week: "12", rationale: "Count the complementary outcomes of zero and one channel successes. Verify the threshold by factoring p times (3 minus 2p) less one into (2p minus one) times (one minus p).",
    quantities: [[1-.2**3-3*.8*.2**2,.896],[.88*.896,.78848],[.95*.896,.8512],[.5*(3-2*.5),1]],
  },
  {
    week: "13", rationale: "Count all possible numbers of failures among the nine unknown outcomes. Compare both endpoints, the equal-count case and the denominator under a complete-record restriction.",
    quantities: [[Math.min(...Array.from({length:10},(_,j)=>100*(11-5-j)/800)),-.375],[Math.max(...Array.from({length:10},(_,j)=>100*(11-5-j)/800)),.75],[5+6,11],[800-9,791]],
  },
  {
    week: "14", rationale: "At the predicted opening force, recompute the nominal stress on the reduced section and compare it with the given yield strength. The intensity ratio at unchanged size equals the force ratio.",
    quantities: [[420*(96-3*8)/1e3,30.24],[9*35/14,22.5],[22500/(96-3*8),312.5],[14*22.5/9,35]],
  },
] satisfies Review[]
