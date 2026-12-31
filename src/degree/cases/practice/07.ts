import type {StudyCase} from '../types'
import {text as t,numerical as num,decide} from '../../instruction'

export default {
  title:'Will the interchangeable fixture earn its keep?',
  weeks:['01','03','05','06'],
  setup:'Sketch the time line with the more expensive fixture as the proposed change. Label which amounts are quoted in current purchasing power and which occur immediately.',
  main:{
    brief:'A fictional teaching shop needs three years of identical, verified fixture service. Fixture B costs 9,000 cost units more than A at time zero. B saves 2,800 per year in today’s purchasing power at each year end and has an additional resale value of 1,800 in today’s purchasing power at the end of year 3. These future amounts rise with general inflation of 4% effective annually. Use a real effective annual comparison rate of 5%. Ignore taxes and financing. A prior study cost 700, is irrevocably paid and is identical for either choice. Count savings as positive, and quote monetary answers in cost units.',
    tasks:[
      num('Find the effective annual rate consistent with cash flows stated in the money of their payment year.','Nominal rate','%',9.2,.0001,'Compound the price-level factor with the real accumulation factor.',[
        t('One unit of real value grows to 1.05 real units. The corresponding nominal amount is 1.05 × 1.04 = 1.092. Subtract the original unit to obtain an annual rate of 9.2%.')],
        'The product includes the interaction of the two rates.',[[9,'Adding the rates omits the product term.']]),
      num('What saving appears on the year 2 payment record in that year’s money?','Year 2 saving','cost units',3028.48,.001,'Apply two price-level changes to the real saving.',[
        t('The year 2 saving is 2,800 × 1.04² = 3,028.48.')],
        'Discounting would move this payment to a different date.'),
      num('Find the incremental present worth of B relative to A, including the resale difference.','Incremental worth','cost units',180.00215959,.01,'Discount real amounts at the real rate or future payment amounts at their matching nominal rate.',[
        t('Present worth is −9,000 + 2,800(1/1.05 + 1/1.05² + 1/1.05³) + 1,800/1.05³.'),
        t('This is approximately +180.00 cost units.')],
        'The already paid study cancels in the comparison.',[[-1374.90552,'Recover the incremental resale amount at year 3.'],[-519.99784,'The past study cannot be avoided by choosing the other fixture.']]),
      num('Find the constant annual saving in today’s purchasing power that would just tie the fixtures. Keep resale unchanged.','Break-even saving','cost units/year',2733.901665,.01,'Isolate the three-payment factor after discounting the resale difference.',[
        t('One annual unit has a present worth of about 2.723248. Dividing (9,000 − 1,800/1.05³) by the unrounded factor gives about 2,733.90 cost units/year.')],
        'The quoted saving exceeds the break-even level by about 66.10 per year.'),
      decide('A report prefers A because a ratio of total gains to initial cost is higher for A. The two service outcomes and all relevant incremental flows are as stated. Which argument should govern?',[
        ['Prefer A since higher benefit per dollar implies larger total worth.','Ratios can favor a smaller scale while losing absolute worth.'],['Choose B for its small present-worth advantage.','B adds positive net worth on the same service and horizon.'],['Reject both in the absence of original purchase prices.','The incremental flows suffice for a mutually exclusive comparison with equal service.']],1,'Ask which comparison measures the value added by changing the choice.',[
          t('The difference in net present worth is available directly. Separate totals would be needed to compare either with abandoning the service.')],
        'A preference within a required pair is distinct from a decision to undertake the program.')
    ],
    defend:'Prove algebraically that the nominal and real calculations agree for each dated payment. Name one change in the evidence that could reverse the decision.',
    review:[
      t('For an amount C in present purchasing power at year j, inflate and discount using paired factors.',String.raw`\frac{C(1.04)^j}{(1.05\cdot1.04)^j}=\frac{C}{1.05^j}`),
      t('Apply the identity to all three operating savings and to the year 3 resale amount. Time zero remains unchanged. Both ledgers give a small positive difference for B.'),
      t('A revision of annual real saving below about 2,733.90 reverses the preference if everything else stays fixed. A hidden service difference would require redefining the comparison first.')
    ]},
  transfer:{
    brief:'An omitted mandatory inspection for B alone is discovered before selection. It consumes 600 cost units in today’s purchasing power at the end of year 1. All other figures and service requirements are unchanged. Both alternatives remain feasible with their proper inspections.',
    tasks:[
      num('Find B’s revised incremental present worth relative to A.','Revised worth','cost units',-391.4264118,.01,'Apply the new outflow once at its own date.',[
        t('Deduct 600/1.05 from the earlier +180.0022, leaving −391.4264.')],
        'A negative difference favors A on this complete ledger.',[[-419.99784,'The inspection occurs after a year rather than immediately.']]),
      {...num('What total additional resale value for B over A, in today’s purchasing power at the end of year 3, would restore a tie including the inspection?','Required resale difference','cost units',2253.125,0,'Convert the present shortfall to year 3 using the real accumulation rate and add it to the original resale difference.',[
        t('Required resale increment over the prior estimate is 391.4264 × 1.05³ ≈ 453.125. Add 1,800 to obtain 2,253.125.')],
        'The full revised difference is larger than the amount of its change.',[[453.125,'This is only the increase above the former resale estimate.']]),
        context:'specified limit',limitFeedback:{
          below:'At this resale premium B still costs more in present terms. Carry the inspection cost to the resale date and check the full difference.',
          above:'This premium puts B ahead of A. Recheck the year of the inspection and solve for equal worth without intermediate rounding.'
        }},
      decide('The proponent suggests moving the inspection cost into the earlier paid study. What record is defensible?',[
        ['Include the pending inspection as a cost of the affected fixture.','The inspection occurs only if B is selected.'],['Exclude it for equivalent future service.','Equivalent service requires paying for that future work.'],['Count it equally against both options.','Only B requires this inspection.']],0,'Identify the cash flow avoided if A is chosen.',[
          t('B triggers the inspection. Retain its documented service basis and show why the previous comparison changed.')],
        'The prior study remains common to the choices.')
    ],
    defend:'Draft a two-sentence decision note that records the earlier recommendation, the new evidence and the threshold for reopening it.',
    review:[
      t('The earlier comparison favored B by roughly 180 present cost units, but adding its required inspection makes A preferable by about 391.43.'),
      t('Holding the other assumptions fixed, reconsider the ranking if credible evidence raises the real end-of-service resale difference to the 2,253.125 tie point or beyond.')
    ]},
  rubric:['Did I preserve the sign of the proposed change throughout?','Did I use matched price and discount bases on every date?','Did I distinguish the new inspection from the common sunk study and identify a meaningful reversal threshold?']
} satisfies StudyCase
