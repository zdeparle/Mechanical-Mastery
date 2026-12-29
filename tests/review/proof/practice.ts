import type {Review} from '../../../src/degree/review/schema'

export default [
  {
    week: "01", rationale: "Subtract the two net cash ledgers. The original route returns a scrap credit but buys the outside service. The new route avoids one start and that purchase.",
    quantities: [[12/60*35,7],[23-6+12/60*35,24],[23-6,17]],
  },
  {
    week: "02", rationale: "Accumulate both terms separately for any initial amount. The growth factors commute on the first term only. Verify by recomputing full balances with an arbitrary positive starting reserve.",
    quantities: [[470*1.08,507.6],[470*1.03,484.1],[(920*1.03+470)*1.08-(920*1.08+470)*1.03,23.5]],
  },
  {
    week: "03", rationale: "Form both final bills directly, then discount their difference. Equal earlier bills have no effect on the differential ledger.",
    quantities: [[968*.15,145.2],[968*1.15**2,1280.18],[968+2*145.2,1258.4],[(1280.18-1258.4)/1.10**3,16.36,.005]],
  },
  {
    week: "04", rationale: "Compare the present cost of both example premiums to the present value of resale. The positive-rate ceiling is below simple division because the earlier payment has time to accumulate.",
    quantities: [[207*.07/(1.07**2-1),100],[100*1.07,107],[100/1.07+100/1.07**2,207/1.07**2]],
  },
  {
    week: "05", rationale: "Expand the square and compare each dated coefficient. Carry all amounts to the final date, then test factors slightly above and below to check the sign.",
    quantities: [[27/25-1,.08],[625*1.08**2,729],[1350*1.08,1458],[-625*1.07**2+1350*1.07-729,-.0625],[-625*1.09**2+1350*1.09-729,-.0625]],
  },
  {
    week: "06", rationale: "Start with one currency unit per item and compute both bills. Deflate the later amount by the index increase. This recovers the original amount without assigning a time value.",
    quantities: [[(.12-.05)/1.12,.0625],[640*(1-.0625),600],[600*1.12/640,1.05],[600*1.12/1.05,640]],
  },
  {
    week: "07", rationale: "Recompute the signed disposal tax before and after and combine with the operating tax change. Equal dates also cancel any discounted change.",
    quantities: [[750*.18,135],[-200+750,550],[.18*200,36],[.18*550,99],[750*.18-(550*.18+200*.18),0]],
  },
  {
    week: "08", rationale: "The two-year cash ledger never exercises the year-one option. Discount both marginal cost changes to verify that the hypothetical intermediate transaction cancels.",
    quantities: [[380*1.09,414.2],[-380/1.09+414.2/1.09**2,0]],
  },
  {
    week: "09", rationale: "At equality evaluate conditional cost differences with both probability weights summing to one. Check that an apparently favorable forecast can still leave B costlier.",
    quantities: [[510/(340+510),.6],[.6*340,.4*510],[.55*340,187],[.45*510,229.5]],
  },
  {
    week: "10", rationale: "Subtract one from each ratio to compare the unchanged surplus against the corresponding cost. A negative surplus would move the ratio downward instead.",
    quantities: [[144/120,1.2],[(144-24)/(120-24),1.25],[120-96,24],[144-120,24]],
  },
  {
    week: "11", rationale: "Count carriers by the first trip they serve, here 1, 8 and 15. Divide the total fixed plus per-trip contribution by actual deliveries.",
    quantities: [[(14*2+.4*14)/14,2.4],[(14*3+.4*15)/15,3.2],[Math.ceil(15/7),3]],
  },
  {
    week: "12", rationale: "Recompute the maximum of the original two completion times and compare with the maximum after extending both tasks. The two increases add because they lie on one path.",
    quantities: [[17-13,4],[13+3+2,18],[Math.max(13+3+2,17)-Math.max(13,17),1]],
  },
  {
    week: "13", rationale: "Given correct classifications the pair of reports for one unit agrees by construction. Both reporting success has probability p. Multiplication across specimens yields the ninth power in the example.",
    quantities: [[.8**9,.134,.001],[Math.pow(.1**(1/9),9),.1]],
  },
  {
    week: "14", rationale: "Compare the net conditional gains after subtracting the certain fee in each branch. Their weighted sum vanishes at the threshold.",
    quantities: [[(370+350)/(1450+350),.4],[.4*1450,580],[.6*350,210],[.4*(1450-370)-.6*(350+370),0]],
  },
] satisfies Review[]
