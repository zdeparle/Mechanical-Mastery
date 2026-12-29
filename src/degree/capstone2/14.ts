import type {Week} from '../types'
import {text as t,section as s,example as ex,numerical as num,decide,assignment,reading} from '../instruction'

import {withDrive} from '../project/drive/study'
import study from '../project/drive/case28'

export default withDrive({
  id:'14', title:'Defend the evidence and decide on release',
  question:'The bridge now works at the corner where it failed. Is the archive entitled to rely on it for the whole job?',
  goals:['Reconcile separate evidence records against a frozen set of claims.','Distinguish a proven failure, a guarded pass and an open comparison.','Defend a release boundary, dissent and concrete next investigation.'],
  needs:['The R1–R7 matrix and configuration history.','Uncertainty bounds and service validation.'],workshop:'12-04',
  sections:[
    s('Begin with the decision the evidence can support',
      t('Prepare a final review of the fictional B3 scanner. D1 defined the intended service. B2 exposed a combined-load error. B3 shortened the sensitive offset. The record must show what changed, why it changed and which earlier evidence remains applicable.'),
      t('Make a row for each requirement and condition. Include the tested revision, specimen, exact observable, method, limit, measured result, comparison bound and disposition. Retain failed attempts with their original revisions. A demonstration from an earlier mount needs a transfer argument.'),
      t('The decision in this course concerns an engineering case assembled from synthetic records. You can decide whether a modeled configuration meets specified checks. Release for real equipment, real users or irreplaceable material needs separate qualification, conservation and safety evidence.')),
    s('Classify before aggregating',
      t('For upper limit L let the supported interval for a demand run from l to u. A pass requires u ≤ L. A demonstrated failure requires l > L. The remaining case is unresolved. Missing or inapplicable evidence is also open, with a different reason.'),
      t('For a signed position residual e with bound b, compute the interval for the absolute magnitude first. For a time or a temperature rise apply the relevant one-sided comparison directly.',String.raw`l=\max(0,|e|-b),\qquad u=|e|+b,\qquad M=L-u`),
      t('For a claim that must hold in every required condition use the smallest margin in common units within that requirement. A large surplus in throughput cannot cancel a reader failure or a missing thermal record.')),
    s('Write the strongest objection yourself',
      t('Choose a skeptical role. A custodian could question an unobserved hot spot. A technician could challenge the ease of reading one carefully selected chart. A service engineer could ask how the result changes after a camera replacement. Answer with records or narrow the claim.'),
      t('For each open item name the unresolved quantity, the procedure that could settle it and the criterion for reopening the review. For a known failure identify a change and the tests that change could invalidate.'),
      t('Close with a short oral defense. Lead with your decision and scope. Show one calculation a reviewer can redo, the strongest adverse observation and the consequence of a different assumption. A well-supported decision to withhold a release can be the correct engineering outcome.')),
    {title:'Defend the decision at the edge of the evidence',steps:[
      {text:'A mock defense concerns a separate configuration. All other rows have sufficient evidence. The controlling registration reading is +74 µm with a 5 µm comparison bound. The highest sheet rise reads 1.84 K with a 0.05 K reading bound. A reviewer asks how much additional unobserved heating could be tolerated.'},
      {text:'The registration upper limit is 79 µm. Keep its 1 µm margin in that row. For heating, solve directly for the unobserved peak allowance h.',
        math:'1.84+0.05+h\\le2.00\\quad\\Longrightarrow\\quad h\\le0.11\\ \\mathrm K'},
      {text:'The calculation sets a target for evidence. It cannot establish h. A justified 0.10 K bound would clear the row. A plausible 0.14 K bound would leave it open, since the true peak could still lie below 2 K. Tell the panel which new observation would decide the question and which build it represents.'}
    ]}
  ],
  worked:[
    ex('Separate an edge result from a campaign','B3 reports +68 ± 5 µm at the previous failed corner. Another required placement has no B3 record. Judge the 80 µm limit.',[
      t('The tested corner has a maximum magnitude of 73 µm and 7 µm of guarded margin.'),
      t('The complete placement claim remains open. Identify the missing condition and obtain a traceable B3 run or a justified transfer.')],
      'Retain the B2 failure as the reason the revision exists.'),
    ex('Judge a narrow thermal interval','A local measurement gives 1.85 K rise with 0.10 K comparison error and up to 0.12 K unobserved additional peak. Assume these bounds apply and are distinct.',[
      t('The upper rise is 2.07 K. The lower bound is 1.75 K because the missed peak contribution is nonnegative.'),
      t('The interval overlaps the 2 K limit. At unchanged reading and comparison error the missed-peak allowance would have to shrink to 2 − 1.85 − 0.10 = 0.05 K or less to support a pass.')],
      'Calling this a measured 2.07 K violation would confuse a bound with an observation.'),
    ex('Reject an irrelevant success','A late review offers a perfect chart from a brighter camera setting. The release record specifies a dimmer setting used during the thermal checks.',[
      t('The chart demonstrates readability at the brighter setting. Transfer to the dimmer configuration is unproven.'),
      t('Select a common configuration and repeat the affected reader and thermal checks. Include integration time and motion if those settings changed.')],
      'Success in two incompatible configurations cannot be assembled into one qualified configuration.')
  ],
  practice:[
    num('A current B3 corner reports +68 µm with a 5 µm total comparison bound. What guarded margin remains below the 80 µm limit?','Guarded margin','μm',7,.001,'Deduct the magnitude and the comparison bound.',[
      t('80 − 68 − 5 = 7 µm.')],'This point has a demonstrated pass.',[[12,'Reserve the 5 µm comparison uncertainty.']]),
    num('The longest valid measured automatic duration is 17.93 s with a 0.04 s error bound. What positive margin remains against 18 s?','Time margin','s',.03,.00001,'Compare the upper duration with the limit.',[
      t('18 − (17.93 + 0.04) = 0.03 s.')],'Check that the block covers all required conditions.'),
    num('A 1.74 K rise has comparison allowance 0.12 K and additional peak allowance 0.15 K. Find signed margin, limit minus upper value, against 2 K.','Rise margin','ΔK',-.01,.0001,'A negative margin leaves conformity unproven.',[
      t('2 − (1.74 + 0.12 + 0.15) = −0.01 K.')],'The central measurement alone lies below the limit.'),
    decide('The design passes six mandatory checks. A seventh requires every released image to have the correct sheet identity. One released image demonstrably belongs to the wrong sheet. How should the complete service claim be resolved?',[
      ['Release on the six successful jobs.','The missing condition is mandatory.'],['Withhold release because one job failed.','A failed mandatory outcome prevents release. Preserve the record and identify which changes and repeat tests would address that job.'],['Remove that job from the recorded queue.','Selective omission changes the trial.']],1,'Read the logical connection between mandatory requirements.',[
      t('Each required condition has to hold. A subset may be reported with a clearly bounded scope.')],'Keep the passing evidence available for later impact review.')
  ],
  assignment:assignment('Conduct the final defense','B3 simulated records on the required matrix show complete 0.100 mm coverage, worst absolute X reading 72 ± 6 µm, maximum exposure travel 23 ± 1 µm and longest automatic time 17.91 ± 0.04 s. Peak rise is 1.82 ± 0.11 K with a further possible 0.10 K missed peak. The designated reader gets 11 of 12 marks unaided. A separate service block yields 36 distinct accepted images in 53 min with correct identity. Assume the records are complete for the stated checks.',
    ['Submit your R1–R7 evidence index, controlled design packet and a one-page decision.','Recalculate the guarded margins. Give the strongest argument against your decision and respond to it.','Specify the next experiment, its pass criteria and the evidence a revision would reopen.'],[
      t('R1 meets the pitch ceiling exactly on both axes under the complete coverage record. R2 leaves 80 − (72 + 6) = 2 µm. R3 leaves 25 − (23 + 1) = 1 µm. R4 leaves 18 − (17.91 + 0.04) = 0.05 s. R5 spans 1.71–2.03 K. Its guarded margin of −0.03 K leaves it open. R6 misses one mandatory unaided identification. The separate R7 block has 36 distinct accepted sheets, exactly meeting the minimum with 60 s left.'),
      t('Withhold the complete B3 service claim. The strongest favorable evidence is a full successful service block. It cannot establish the missing chart identification or bound the local peak. Preserve both the service success and the chart failure. Keep a separate discrepancy record for the earlier B3 identity mismatch. Trace its cause, the change made and the evidence needed to close it. One successful block cannot erase it.'),
      t('Test a controlled optical change with independent chart details and adequate local thermal measurements. Require all twelve designated marks unaided and an upper local rise of at most 2 K. If the central reading and comparison error remain 1.82 K and 0.11 K, a justified missed-peak allowance of at most 0.07 K would suffice. A brighter setting needs its own thermal trace. Recheck exposure movement, registration and timing for the same revision. Distinguish the next simulated decision from physical qualification.')]),
  readings:[reading("NASA · Technical assessment","https://www.nasa.gov/reference/6-7-technical-assessment/",'Look for how review findings are carried into further decisions.'),reading("NASA · Product validation","https://www.nasa.gov/reference/5-4-product-validation/",'Check the connection between the declared service and the evaluation evidence.'),reading("MIT 2.009 · Product engineering process","https://www.ocw.mit.edu/courses/2-009-product-engineering-process-fall-2021/",'Compare the written defense with the communication expected of a product engineering team.')]
} satisfies Week,study)
