import type {Evidence} from '../../../src/degree/tutorial/schema'

export default [
  {
    week: "01", start: 2, pause: 0,
    why: "The lease cancels on a difference basis. Rescheduling restores five hours at their net contribution after variable cost.",
    quantities: [[5*(95-40),275],[5*95,475],[5*40,200]],
  },
  {
    week: "02", start: 1, pause: 2,
    why: "The factors commute when no receipts intervene. Squaring 0.96 falls below the two-period target, while squaring one exceeds it.",
    quantities: [[10000*.8*1.2,9600],[.96**2,.9216],[100*(Math.sqrt(.96)-1),-2.02041,.00001]],
  },
  {
    week: "03", start: 0, pause: 1,
    why: "At zero rate four equal amounts sum to the same cost. At positive rates three dates cancel. The endpoints alone reproduce the change in the annuity value.",
    quantities: [[4*500,2000],[500-500/1.08**4,132.485074,.00001]],
  },
  {
    week: "04", start: 1, pause: 2,
    why: "A matched five-year horizon leaves an age-two asset at sale. The lost resale credit is positive as a cost change and is discounted from the common end date.",
    quantities: [[1800-600,1200],[(1800-600)/1.1**5,745.1056,.001]],
  },
  {
    week: "05", start: 2, pause: 0,
    why: "Discounting the negative terminal amount adds a positive contribution to the derivative with respect to rate. Multiplying the polynomial by minus one hundred divided by the factor squared restores the worth.",
    quantities: [[1.2**2-2.52*1.2+1.568,-.016],[-100+252/1.2-156.8/1.2**2,10/9]],
  },
  {
    week: "06", start: 0, pause: 2,
    why: "Equal unit-price inflation and deflation cancel, leaving quantity growth. Deflating by the specific factor always reconstructs the next quantity at the original unit price.",
    quantities: [[1000*1.05*2*1.02/1.02,2100],[2184/1.04,2100]],
  },
  {
    week: "07", start: 1, pause: 0,
    why: "The stylized taxable gain at book is zero. At the lower price realized gain is negative and the amended case gives no current credit, leaving only the sale receipt.",
    quantities: [[(8000-8000)*.25,0],[6000-.25*Math.max(6000-8000,0),6000],[6000+.25*(8000-6000),6500]],
  },
  {
    week: "08", start: 2, pause: 1,
    why: "Conditional future cash flows include the sale opportunity. In a tie the first two years must equal two rental payments because the third year is common.",
    quantities: [[2*4000-4800,3200],[4800+3200+4000,12000]],
  },
  {
    week: "09", start: 0, pause: 2,
    why: "Posterior odds are prior odds times the fixed positive likelihood ratio, so reducing prior odds lowers the posterior. The low-demand group contains 1500 cases.",
    quantities: [[2000*.75*.2,300],[2000*.25*.9,450],[2000*.2,400]],
  },
  {
    week: "10", start: 1, pause: 0,
    why: "The causal unit is the affected interval. Identical visits and intervals overlap completely. A separately avoided payment is additional to time valuation in a buyer-only budget.",
    quantities: [[8000*(6/60)*12,9600],[8000*4,32000]],
  },
  {
    week: "11", start: 2, pause: 1,
    why: "Equal recurring rates leave a positive fixed contribution divided by any finite use count. Under the original model twelve services create twelve units of burden on each side.",
    quantities: [[9+12*.25,12],[12*1,12],[9/13+.25,.94230769]],
  },
  {
    week: "12", start: 0, pause: 2,
    why: "In parallel the join waits for the larger release-plus-duration. In series the second start is the larger of its own release and the preceding finish.",
    quantities: [[Math.max(2+4,4+1),6],[Math.max(2+4,5)+1+2,9]],
  },
  {
    week: "13", start: 1, pause: 0,
    why: "Repeated measurements share a sampling unit. Doubling independent draws squares the all-pass probability at fixed p, so the revised lower bound is the square root of the original one.",
    quantities: [[.05**(1/12),.77907781,.0000001],[.05**(1/24),.88265384,.0000001]],
  },
  {
    week: "14", start: 2, pause: 1,
    why: "The fee appears on both branches. With the conditional delay, success nets 1100 and failure loses 600. Weighting these two outcomes gives minus five.",
    quantities: [[.35*(2000-300-600)-.65*600,-5],[.35*300,105],[100-300,-200]],
  },
] satisfies Evidence[]
