import type {Week} from '../types'
import {text as t,section as s,example as ex,numerical as num,decide,assignment,reading} from '../instruction'

import {withDrive} from '../project/drive/study'
import study from '../project/drive/case14'

export default withDrive({
  id:'14', title:'Hold the critical design review',
  question:'Every engineering lead shows a green margin. Why could the combined bridge still be impossible to build as reviewed?',
  goals:['Reconcile a design revision across drawings, calculations and tests.','Audit shared margins and conditional evidence.','Issue a bounded decision with owners, reopen criteria and verification obligations.'],
  needs:['Worst-case timing and coordinate budgets.','Configuration identifiers and test planning.'],workshop:'12-04',
  sections:[
    s('Freeze the object of the decision',
      t('Build a controlled design packet for the archive scanner. The reference configuration D1 uses a stationary 600 × 400 mm facsimile, a moving line sensor, position triggering at 0.100 mm nominal pitch, 50 mm/s cruise and a nominal 0.40 ms exposure. A drawing, motion schedule, calibration method and verification matrix together define it.'),
      t('For nominal ramps of 0.25 m/s² the commanded stroke is 610 mm. The nominal start and park coordinates are −5 and 605 mm. Reserve separate review of any runout, response to faults and physical safeguarding. The classroom decision authorizes only the next modeled integration stage.'),
      t('List the revision of every item the argument depends on. A torque check for a light prototype head cannot qualify a later heavier head. The test matrix must refer to the version whose performance is being claimed.')),
    s('Reconcile simultaneous demands',
      t('Write the complete upper-limit margin for each requirement. For a spatial error budget let bⱼ bound the distinct residual terms and u cover verification error. Reserving u here predicts whether the comparison can demonstrate a pass.',String.raw`M_x=L_x-\sum_j b_j-u`),
      t('Use this design budget or a measured residual with its own comparison bound at the later test. Adding both the whole predicted error and the measured residual can duplicate the same mechanism.'),
      t('Look for opposing assumptions. The timing calculation may demand a minimum speed above what the exposure permits. For constant speed over length L, leave T − B seconds from the pass limit T after all serial overhead B. If B ≥ T no positive-length pass fits. Otherwise solve L/v ≤ T − B, v/p ≤ fₘₐₓ and vτ ≤ d for pitch p, line capacity fₘₐₓ, exposure τ and motion limit d. Require the speed bounds to overlap.',String.raw`v_{\mathrm{lo}}=\frac{L}{T-B},\qquad v_{\mathrm{hi}}=\min(p f_{\max},d/\tau)`)),
    s('Match the decision to the evidence',
      t('A critical review can accept a controlled definition for the next stage, accept it with explicit conditions or return it for revision. For each unresolved item name a responsible role, a closure record and the action that remains blocked.'),
      t('The projected scan time and raw payload do not demonstrate reader success. Include a plan to evaluate legibility, sheet temperature, misidentification and repeated work on a separate set of representative cases. Preserve the rejected concept and the trigger for reconsidering it.'),
      t('Submit a dissent paragraph. Give the strongest technical reason to withhold the decision you recommend and the smallest additional observation that would change your recommendation. Carry that paragraph into the second term.')),
    {title:'Can the command keep the entire tolerance band feasible?',steps:[
      {text:'A competing definition must stay between 46 and 52 mm/s throughout the active field to satisfy its timing and sampling screens. Achieved speed can differ from its command by up to 4% of the command in either direction. The controller accepts only whole mm/s.'},
      {text:'Put the slowest possible outcome against the lower limit and the fastest against the upper. The command must lie between about 47.92 and 50.00 mm/s.',
        math:'0.96c\\ge46,\\qquad 1.04c\\le52'},
      {text:'Commands 48, 49 and 50 survive. At 49 the modeled range is 47.04 to 50.96 mm/s. The smaller of the two margins is then 1.04 mm/s, larger than for either neighboring command. Attach the achievable-speed evidence and the setting to the same proposed definition. A later change to gearing reopens this check.'}
    ]}
  ],
  worked:[
    ex('Catch a version mismatch','A timing report uses 50 mm/s and assumes a 0.40 ms exposure. The latest image study requests 0.52 ms at the same speed. Test the 25 µm travel ceiling.',[
      t('Motion in the reviewed setting was 20 µm. At 0.52 ms it becomes 26 µm.'),
      t('The new upper bound is 25/0.52 mm/s. At 48 mm/s the exposure spans 24.96 µm, leaving just 0.04 µm. A 48.08 mm/s setting would exceed the ceiling. Reopen pass timing and the reader study before accepting the change.')],
      'Each calculation must use the same exposure revision.'),
    ex('Find a hidden double allocation','The design has 14 µm of shared reserve. The mounting revision claims 9 µm and a timing revision claims 8 µm, each against the original reserve. Combine them.',[
      t('Demand is 17 µm if both can act together. The original reserve falls short by 3 µm.'),
      t('Either recover at least 3 µm in another distinct contribution or demonstrate a defensible relationship that rules out the joint extreme.')],
      'Neither owner can independently spend the entire reserve.'),
    ex('Audit a sign-off','A design packet lists 6,000 image rows and 4,000 transverse cells. The verification plan checks file size only. Which failure could evade the plan?',[
      t('A repeated row could replace a missing row without changing the payload.'),
      t('Require evidence that each expected trigger maps to one accepted exposure and the correct stored row, plus an independent spatial chart.')],
      'The test must be able to fail for the defect it is meant to detect.')
  ],
  practice:[
    num('At the slow limit a 600 mm field is scanned at 48 mm/s. Two ramps take 0.22 s each. Final file processing takes 4.8 s in series. Find the signed margin below the 18 s pass limit.','Timing margin','s',.26,.0001,'Subtract the whole serial duration from 18 s.',[
      t('Demand is 12.5 + 0.44 + 4.8 = 17.74 s. The margin is 0.26 s.')],'The result is a prediction for the stated combination.'),
    {
      ...num('An 80 µm X budget has distinct design bounds of 15, 12, 8, 18 and 10 µm. Reserve 6 µm for comparison uncertainty. Find the remaining allowance.','Unallocated margin','μm',11,0,'Include the verification reserve once.',[
        t('Design bounds sum to 63 µm. Subtracting another 6 leaves 11 µm.')],'Document any later use of this allowance.'),
      context:'length limit',limitFeedback:{
        below:'This allocation leaves some of the 80 µm budget unassigned. Include the comparison reserve once.',
        above:'Adding this much after the design contributions and comparison reserve exceeds the X limit.',
      },
    },
    num('At 52 mm/s and 0.45 ms exposure, how much positive margin remains below the 25 µm displacement ceiling?','Movement margin','μm',1.6,.001,'Multiply speed by exposure before subtracting.',[
      t('Travel is 23.4 µm, leaving 1.6 µm.')],'A longer integration time consumes this margin.'),
    decide('The X error analysis references the D1 mount. The parts list specifies a D2 mount with a different optical offset. How should the review close this row?',[
      ['Use the offset from the more recent document.','A new date supplies no calculation for the new offset.'],['Use the average of the two optical offsets.','No controlled article uses that average.'],['Recalculate for the verified mount revision.','Changing offset changes the angular contribution.']],2,'Ask which assembly the evidence describes.',[
      t('Use the selected geometry in the budget, revise dependent tests and keep both revisions traceable.')],'A review can continue on independent items.')
  ],
  assignment:assignment('Deliver the design packet','D1 allows local speed from 48 to 52 mm/s during capture, 0.45 ms maximum exposure, 530 lines/s capacity at 0.100 mm pitch, 0.44 s total ramp time and 4.8 s serial file time. Distinct X error bounds total 63 µm with 6 µm reserved for comparison. Heating, reader success and the response to stale position await integration evidence. Assume those speed bounds hold throughout capture and the commanded trigger pitch is exact. Check stroke at 250 mm/s² if the fast setting extends to both edges.',
    ['Link the seven requirements to controlled drawings, models or planned tests.','Show timing, trigger, displacement and geometric margins with adverse settings.','Write a conditional review record, including dissent and a next-term handoff.'],[
      t('Worst pass is bounded by 17.74 s. Trigger demand reaches 520 lines/s with 10 lines/s to spare. Motion reaches 23.4 µm with 1.6 µm left. At the slow edge the pass has 0.26 s to spare. The guarded geometric budget leaves 11 µm. At 52 mm/s and 250 mm/s² each constant-acceleration ramp takes 0.208 s and uses 5.408 mm. Both ramps fit in 0.44 s yet the full stroke reaches 610.816 mm, beyond the nominal 610 mm. Reserve the extra stroke or show from the trace that the high speed is confined to the interior and the edge ramps still fit.'),
      t('Carry D1 into simulated integration only. Assign the imaging lead a blinded chart trial, thermal lead a bounded local response study and control lead a stale-event replay. Record any departure from D1 under a new identifier.'),
      t('A credible dissent is that the exposure needed for faint marks may invalidate both travel and heating predictions. If no common setting survives, reopen the area concept. Leave physical use and archival deployment outside the decision.')]),
  readings:[reading("NASA · Systems engineering templates and review criteria","https://www.nasa.gov/reference/system-engineering-handbook-appendix/",'Identify the evidence expected at a critical design review.'),reading("NASA · Configuration management","https://www.nasa.gov/reference/6-5-configuration-management/",'List the records needed to reconstruct the selected configuration.'),reading("NASA · Technical assessment","https://www.nasa.gov/reference/6-7-technical-assessment/",'Compare review entry evidence with conditions that remain after a decision.')]
} satisfies Week,study)
