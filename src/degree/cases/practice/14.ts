import type {StudyCase} from '../types'
import {text as t,numerical as num,decide} from '../../instruction'

export default {
  title:'Which promised opening date survives the staffing plan?',
  weeks:['01','10','12','13'],
  setup:'Draw precedence arrows first. Then mark work that cannot overlap for a reason outside that network. Which constraints disappear if a second specialist is available?',
  main:{
    brief:'A teaching gallery needs a documented checkout by the end of day 11. Use elapsed days from time zero with no breaks or lags. Layout A takes 2 days. After A, one specialist must complete alignment B in 4 days and calibration C in 3 days, in either order, without overlap or interruption. Inspection D takes 3 days after B. Record preparation E takes 1 day after C. D and E use different people, available immediately and independent of the specialist. Acceptance F takes 2 days after both D and E. B can be shortened once by 1 day for 700 cost units and C once by 1 day for 250. No other changes are allowed. Both options retain all mandatory checks.',
    tasks:[
      num('With ordinary durations and B scheduled before C, find the earliest project completion time including acceptance.','Elapsed time','day',12,.001,'Start inspection as soon as B ends. The specialist can work on C during inspection.',[
        t('A ends at 2, B at 6 and C at 9. Inspection ends at 9 and records at 10.'),
        t('Acceptance begins at 10 and ends at 12.')],
        'The two parallel branches must both finish before F.',[[15,'D can overlap the specialist work on C.']]),
      num('With ordinary durations and C scheduled before B, find the earliest completion time.','Elapsed time','day',14,.001,'The three-day inspection cannot begin until the second specialist operation ends.',[
        t('C ends at 5, E at 6, B at 9 and D at 12. Acceptance runs from 12 to 14.')],
        'Both orders consume the same specialist time but impose different waits.'),
      num('Allow the stated one-day reductions and either specialist order. Find the lowest extra cost that meets day 11.','Extra cost units','',250,0,'Check each reduction on the best ordinary order, then rule out cheaper alternatives.',[
        t('With B first and C shortened to two days, B ends at 6, C at 8, D and E at 9 and F at 11.'),
        t('No ordinary order meets the deadline. This is the cheapest positive option, so it is globally minimal among the choices.')],
        'At the chosen schedule both incoming branches to F finish together.',[[700,'Shortening B can work but a less expensive adjustment also works.']]),
      decide('The director proposes an opening on day 9 by omitting acceptance from the public schedule while keeping the opening described as fully checked. How should the engineering record treat this?',[
        ['Describe day 9 as the finish of preparatory work and keep the acceptance date and status explicit.','The stated outcome requires the completed acceptance activity.'],['Report day 9 as full readiness because no change to the device is planned during F.','Inspection evidence is part of the promised service.'],['Use the midpoint of the two dates.','An average of incompatible milestones is meaningless.']],0,'Identify the event promised to the gallery.',[
          t('Distinguish work ready for acceptance from acceptance actually recorded. A forecast also differs from an observed completion.')],
        'Preserve the exact scope and the unresolved checks.')
    ],
    defend:'Show how the resource restriction changes the network. Prove the least-cost recommendation and name the condition that makes the plan especially sensitive to delay.',
    review:[
      t('When the same specialist performs both tasks without interruption, exactly one order is possible per schedule. For B first, the two predecessor finish times for F are 2 + B + 3 and 2 + B + C + 1.'),
      t('With the shortened C both expressions equal 9. The other order without reductions takes 14 days and even the better unchanged order takes 12. There is no zero-cost solution.'),
      t('The 250-unit plan has no slack in either branch entering acceptance. Ask how uncertainty in inspection duration will be managed before describing a completion date as certain.')
    ]},
  transfer:{
    brief:'Instead of buying either reduction, a second qualified specialist is offered for 180 cost units. B and C can now run concurrently at ordinary durations. Independent handover documentation will require one additional day after F before public opening. This extra day applies only when the second specialist is used. The gallery still requires public readiness by day 11.',
    tasks:[
      num('At what elapsed time can F finish under the two-specialist option, before the handover?','Acceptance complete','day',11,.001,'Use the longer downstream branch from the end of A.',[
        t('B and D require 4 + 3 = 7 days, while C and E require 3 + 1 = 4 days. Add A and F for 11 days.')],
        'The second specialist removes the resource ordering.'),
      num('At what elapsed time would the gallery receive a complete service under this option?','Public readiness','day',12,.001,'Include the extra handover once at the promised boundary.',[
        t('Public readiness occurs one day after acceptance, at time 12.')],
        'The 180-unit option misses the stated opening requirement.',[[11,'This is the internal acceptance time, before handover.']]),
      decide('Under the unchanged public deadline, which recommendation is supported?',[
        ['Recommend the second specialist solely on the quoted cost.','The lower-cost plan misses the public milestone.'],['Retain the single specialist with the shorter C and disclose why the second offer was excluded.','The selected plan can deliver the same promised service within the deadline.'],['Exclude the handover because it occurs outside engineering.','The gallery explicitly requires it before use.']],1,'Rank costs only within the options meeting the same required service.',[
          t('The original 250-unit plan remains feasible. The 180-unit offer would need a changed deadline or different handover arrangement.')],
        'A cheaper internal milestone can produce a later public opening.')
    ],
    defend:'Compose a recommendation naming both dates for the new proposal. What further information is needed if the gallery offers to relax its deadline?',
    review:[
      t('The second specialist completes acceptance on day 11 but enables public use on day 12. Against the original service requirement it should remain outside the feasible set.'),
      t('For a revised deadline compare the 70-unit saving with the impact of a day of lost access, changes to staff duties and the people bearing those consequences. Specify whether the gallery or a wider public boundary governs that comparison.')
    ]},
  rubric:['Did I account for the shared worker as well as the precedence arrows?','Can I demonstrate a feasible least-cost schedule with all handoffs?','Does my recommendation name the actual public milestone and disclose who must wait?']
} satisfies StudyCase
