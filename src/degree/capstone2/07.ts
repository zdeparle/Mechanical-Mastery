import {discrete} from '../discrete'
import type {Week} from '../types'
import {text as t,section as s,example as ex,numerical as num,decide,assignment,reading} from '../instruction'

import {withDrive} from '../project/drive/study'
import study from '../project/drive/case21'

export default withDrive({
  id:'07', title:'Review readiness for qualification',
  question:'The test article is ready and the calendar is full. Which missing measurement would make an entire day of testing unusable?',
  goals:['Define entry conditions for an interpretable test.','Check instrument capability against decision margins.','Set criteria for suspending, repeating and retaining a run.'],
  needs:['The seven scanner requirements and their observables.','Bounded errors and independent references.'],workshop:'12-04',
  sections:[
    s('Rehearse the decision first',
      t('A test readiness review asks whether the planned evidence can settle the stated claims. Use the simulated B2 scanner as the article. Freeze its configuration, approved event definitions, versions of analysis code and calibration, chart identity, ambient blocks and list of independent comparison points.'),
      t('Make a blank decision record for a single job. From a trace recover the first valid start, far-end parking and successful file verification. From the raw mapping recover each requested coordinate and its exposure. An absent timestamp can invalidate a duration comparison even when the displayed file is excellent.'),
      t('Run a rehearsal with a known failure. If the processing never flags a repeated row, the procedure is unready for the completeness claim. Keep rehearsal data separate from the evaluation population.')),
    s('Check whether the instrument can decide',
      t('For an upper limit U and comparison error magnitude bounded by b, a central measurement m establishes a pass when m + b ≤ U. If every anticipated central reading is above U − b, none would demonstrate a pass with this method, even if the true article meets the requirement. Bounds alone do not specify the probability of that outcome.',String.raw`m_{\mathrm{accept}}\le U-b,\qquad m_{\mathrm{fail}}>U+b`),
      t('An unresolved interval is neither success nor proof of failure. If uncertainty is too large, improve the method, adjust the design to create margin or report the unresolved status. Do not discard uncertainty after observing a near miss.'),
      t('For a measured rise based on two readings, an exactly common offset cancels. Bound separate drift, lag and spatial undersampling. If the missing peak could be arbitrarily large under the model, the method cannot verify a peak requirement.')),
    s('Separate a lost run from a failed article',
      t('A failed comparison with a valid record remains a failure. A broken independent reference may invalidate only the affected claim. A lost event in the tested controller can itself be a product defect. Track test infrastructure and article events separately.'),
      t('Predeclare what suspends a block, the last valid control point and how to resume. If a reference drifts out of control, quarantine results since its last trustworthy check until the affected interval is bounded.'),
      t('Record attempted cases, usable records, accepted outcomes and open cases with distinct counts. For a prescribed matrix of N cells, coverage is the fraction with a conclusive pass or fail.',String.raw`C=\frac{N_{\mathrm{decidable}}}{N_{\mathrm{planned}}}`)),
    {title:'Can the sampling interval conceal a peak?',steps:[
      {text:'Two adjacent temperature readings are 1.70 K and 1.80 K above the starting sheet temperature. They are 0.40 s apart and exact in this exercise. An independently justified bound limits the magnitude of the rate of change to 1 K/s throughout the interval.'},
      {text:'At any time t after the first reading, the peak is limited by how fast temperature can rise from the first value and how fast it can fall to the second. Use both limits.',
        math:'\\theta(t)\\le\\min(1.70+t,\\ 1.80+0.40-t)'},
      {text:'The two bounds cross at 0.25 s and 1.95 K. A rise and fall at the limiting rates could attain that value. Equal reading bounds of ±0.06 K would raise the possible peak to 2.01 K. Include that difference in the rehearsal before claiming that this interval can resolve the 2 K limit.'}
    ]}
  ],
  worked:[
    ex('Check a timing instrument','An 18 s upper limit has an expected nominal run of 17.85 s. Each of two independently timed events is bounded by 0.10 s. Can the nominal result demonstrate compliance?',[
      t('Allow up to 0.20 s for the difference. A measured 17.85 s permits 17.65–18.05 s. The interval includes both conforming and nonconforming durations.'),
      t('A total bound no greater than 0.15 s would suffice at that exact measured time.')],
      'A common clock offset could cancel, but that needs an explicit model.'),
    ex('Find a missing view','The thermal camera observes only the center strip. The peak requirement applies to the entire field. The team has no bound from the edges to the center.',[
      t('A hot edge and a uniform field can produce the same central reading.'),
      t('Add covered locations or a justified spatial bound before counting the record toward field-wide compliance.')],
      'A longer center record cannot fill the spatial gap.'),
    ex('Calculate two different rates','Of 36 planned cells, 29 pass, 3 fail, 2 remain inconclusive and 2 have no usable record. Compute decision coverage and pass fraction among decisive cases.',[
      t('There are 32 decisive results. Coverage is 32/36 = 88.89%.'),
      t('Of those results 29/32 = 90.625% pass. Three failures remain in the matrix.')],
      'Neither percentage overrules a pointwise requirement.')
  ],
  practice:[
    discrete(num('A rehearsal covers 36 passes with nine independent reference locations recorded per pass. How many coordinate comparisons should the export contain?','Expected comparisons','',324,0,'Count each location within each pass.',[
      t('36 × 9 = 324 comparisons.')],'A count alone cannot confirm that the right positions were included.'),{count:['comparison','comparisons','record','records']}),
    {
      ...num('A duration measurement has a total error bound of 0.04 s. What is the largest measured time that demonstrates conformity to an 18 s upper limit?','Guarded threshold','s',17.96,0,'Reserve the comparison bound inside the limit.',[
        t('18 − 0.04 = 17.96 s.')],'The total bound already includes both endpoint errors.'),
      context:'specified limit',limitFeedback:{
        below:'This measurement would pass with room to spare. Find the largest reading whose upper bound still passes.',
        above:'Adding the measurement bound puts a possible duration above 18 s. This reading cannot establish a pass.',
      },
    },
    decide('A reference check fails after a block of evaluations. The failure time within the block is unknown. Which response preserves the strongest defensible record?',[
      ['Retain the passing results and repeat the failed checks.','The suspected drift applies regardless of outcome.'],['Hold comparisons since the last good check for review.','This preserves raw evidence without relying on an unverified reference.'],['Classify the entire block as defective products.','Reference failure alone does not prove a product failure.']],1,'Identify the last time the measurement chain was supported.',[
      t('Reestablish the reference and repeat the affected comparisons under a documented recovery plan.')],'Independent unaffected records can remain usable.'),
    {
      ...num('The sheet rise limit is 2 K. Allow 0.12 K comparison error and 0.15 K additional missed-peak allowance. Find the largest measured rise that establishes compliance by addition.','Guarded rise','ΔK',1.73,0,'Treat the two bounds as distinct.',[
        t('2 − 0.12 − 0.15 = 1.73 K.')],'Confirm the peak allowance applies across the whole field.'),
      context:'specified limit',limitFeedback:{
        below:'Both additions still leave room below 2 K. Find the reading that uses all of the allowance.',
        above:'The reading and both allowances together permit a rise above 2 K. That leaves compliance unproven.',
      },
    }
  ],
  assignment:assignment('Decide whether to start the campaign','The B2 rehearsal recovers all 36 job IDs and 318 reference readings. Each job should contribute one reading at each of nine marks. One camera clock restarts mid-block with no shared marker after the restart. Position references have independent clocks. A known repeated-row fault is rejected correctly. The new calibration was fitted on the nominal evaluation chart.',
    ['Give a decision by affected claim and distinguish data loss from a demonstrated product failure.','Calculate the missing fraction and specify an automatic completeness check.','Write recovery conditions for timing and registration.'],[
      t('The record count falls short by six, or 6/324 ≈ 1.852%. At least six required pairs are absent. A duplicate or an unexpected pair among the 318 records would increase that count. Pair each of 36 job IDs with each of nine mark IDs and compare the expected set with the observed records. Flag missing, repeated and unexpected pairs separately. Determine whether the article or the logging system lost the entries.'),
      t('Hold R3 and any R4 comparison crossing the reset unless the required events have an independent common time base. Fit a new offset and rate for each clock segment using two separated shared markers. Use a third to test that fit before accepting affected timestamps. Independent position records do not automatically repair the time base.'),
      t('The evaluation chart is now part of development. Reserve a separate reference and freeze the correction before collecting new evidence. Keep the successful repeated-row challenge as evidence for that function alone. Defer the full campaign.')]),
  readings:[reading("NASA · Systems engineering templates and review criteria","https://www.nasa.gov/reference/system-engineering-handbook-appendix/",'Compare the entry and exit conditions for a test readiness review.'),reading("NASA · Product verification","https://www.nasa.gov/reference/5-3-product-verification/",'Locate requirements for recording a verification discrepancy.')]
} satisfies Week,study)
