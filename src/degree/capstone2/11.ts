import type {Week} from '../types'
import {text as t,section as s,example as ex,numerical as num,decide,assignment,reading} from '../instruction'

import {withDrive} from '../project/drive/study'
import study from '../project/drive/case25'

export default withDrive({
  id:'11', title:'Investigate a failure and control a change',
  question:'The warm, heavily loaded bridge misses its position limit. Should the team change the calibration, move the scale or redesign the mount?',
  goals:['Separate an observed failure from a causal explanation.','Use a two-height measurement to estimate rotation and translation.','Predict a change, evaluate it independently and identify required regression tests.'],
  needs:['Small-angle kinematics.','Independent comparison bounds and a controlled baseline.'],workshop:'12-04',
  sections:[
    s('Keep the failed configuration available',
      t('On simulated B2 the warm, high-load corner gives +87 µm with ±4 µm comparison error. Even 83 µm is outside the 80 µm criterion. Preserve this failed case with its raw file, calibration, thermal state, load direction and event history.'),
      t('List competing mechanisms before changing anything. A translation shifts points at all heights together. A small rotation changes position in proportion to height. A chart scale error changes with field coordinate. These alternatives suggest different observations.'),
      t('Contain the consequence by excluding the affected configuration from accepted claims while investigating. Do not quietly replace a single failing record with a passing retest. Link both records through the discrepancy identifier.')),
    s('Use two heights to discriminate',
      t('For a locally rigid bracket suppose the change between two load states is a translation u plus a small rotation θ. At heights h1 and h2, record displacement changes with the same X sign.',String.raw`d_i=u+h_i\theta,\qquad \theta=\frac{d_2-d_1}{h_2-h_1},\quad u=d_1-h_1\theta`),
      t('With micrometres of movement and millimetres of height, the numerical slope is in milliradians. A small height separation amplifies measurement noise. For heights treated as exact, two displacement errors of opposite sign and magnitude b can change the numerator by 2b. The resulting angular error bound is 2b/|h₂ − h₁|. A common displacement offset cancels from the slope but remains in u.'),
      t('Observe a third height to challenge the rigid-line model. A curved pattern can suggest local bending or a reference problem. A successful line fit at two points is guaranteed by algebra and cannot validate the model.')),
    s('Specify the revision before observing it',
      t('A candidate B3 moves the sensitive offset closer to the scale. For a rotation that remains unchanged, the expected residual at the new offset follows from the old result and the offset difference.',String.raw`e_{\mathrm{new}}\simeq e_{\mathrm{old}}+(h_{\mathrm{new}}-h_{\mathrm{old}})\theta`),
      t('This prediction assumes other effects remain fixed and the inferred rotation applies to the residual of interest. Moving hardware can change stiffness, resonance, clearance, routing and heat paths. List these as potential regressions.'),
      t('Freeze the change, predicted consequence and tests under a new identifier. Use fresh evaluation data on the affected corner and representative unaffected cases. Keep evidence for failure closure distinct from a claim that the entire revised design is qualified.')),
    {title:'Use a reversal to test a proposed cause',steps:[
      {text:'In a fault investigation a reversible reference bar may contribute a signed offset b. The inspection fixture may contribute a constant error u. Turning the bar over reverses only the bar contribution in this exercise. The two indications are +31 and +7 µm.'},
      {text:'Add the readings to keep the fixed part and subtract them to keep the reversing part.',
        math:'u+b=31,\\qquad u-b=7'},
      {text:'The model attributes 19 µm to the fixture and 12 µm to the bar. Turning the bar back should restore +31 µm. A substantially different third reading challenges the assumed repeatable seating or stable fixture. Keep that contradiction with the proposed change instead of subtracting 12 µm from every record.'}
    ]}
  ],
  worked:[
    ex('Estimate translation and rotation','Two reference targets at 20 and 120 mm height move +9 and +29 µm. Fit the rigid small-motion model.',[
      t('The slope is 20 µm over 100 mm, or +0.20 mrad.'),
      t('Translation is 9 − 20 × 0.20 = 5 µm. At 70 mm the predicted motion is 19 µm.')],
      'A third measurement near 70 mm can challenge the model.'),
    ex('Use a third target','The predicted displacement at the middle of two heights is 19 µm. Each endpoint observation has a ±2 µm bound. A third independent observation at the midpoint is 26 ± 2 µm.',[
      t('At halfway height the straight-line model predicts half of each endpoint reading added together. Each endpoint contributes at most 1 µm to the midpoint error. Adding a separate slope bound to an intercept bound would reuse those same two readings. Its bound is at most 2 µm, giving 17–21 µm.'),
      t('The independent reading spans 24–28 µm. No overlapping value supports the rigid-line model with these bounds.')],
      'Investigate local flexure or an inconsistent reference before attributing the error to one rotation.'),
    ex('Predict a correction','A +0.18 mrad rotation contributes at an offset of 140 mm. A new layout reduces that offset to 40 mm. Other errors remain fixed for the prediction.',[
      t('The predicted change is (40 − 140) × 0.18 = −18 µm.'),
      t('An original +87 µm result would become +69 µm. With a new measured value of 69 µm and comparison bound 5 µm, that point would pass.')],
      'The measured value is hypothetical until a separate observation is available.')
  ],
  practice:[
    num('A load change moves two targets by +6 and +30 µm at heights of 30 and 150 mm respectively. A positive rotation increases displacement with height. Find the signed small rotation.','Small rotation','mrad',.2,.0001,'The slope in µm per mm is numerically the angle in mrad.',[
      t('Take rotation as positive when displacement increases with height. The rise is 24 µm over 120 mm, so the small rotation is +0.20 mrad.')],'Both positive displacements fit a rotation about zero height.'),
    num('On a second fixture the X residual is +87 µm at an offset of 150 mm. The rotation is +0.25 mrad. Its contribution to the residual is the signed product of offset and rotation. Hold the rotation and all other contributions fixed. Predict the residual at a 70 mm offset.','Revised residual','μm',67,.001,'Use new minus old offset.',[
      t('Changing the offset by 70 − 150 = −80 mm changes the residual by −80 × 0.25 = −20 µm. Add this to +87 µm to obtain +67 µm.')],'Shortening the arm reduces this positive term.'),
    decide('A mount revision removes the observed warm-corner error. Which earlier test most clearly needs review before its evidence can be carried forward?',[
      ['The calculation converting row counts to decimal megabytes.','The unit definition is unchanged.'],['The record of revision labels included in the chart set.','The names do not describe motion.'],['Old-mount motion during ring-down and exposure.','A different mass distribution or stiffness can change dynamic performance.']],2,'Trace which result depends on physical geometry.',[
      t('Compare the old dynamic model with measured or simulated B3 behavior under the same excitation.')],'Review neighboring interfaces before limiting the test scope.'),
    num('Matched central errors are +87 µm before revision and +68 µm after revision. Find the reduction in absolute error.','Reduction','μm',19,.001,'Subtract the two magnitudes, original first.',[
      t('87 − 68 = 19 µm.')],'Attach the uncertainty of each result before claiming the exact size of the effect.')
  ],
  assignment:assignment('Propose engineering change B3','A two-height replay gives +10 and +34 µm at 30 and 150 mm, each bounded by ±2 µm. The middle target at 90 mm reads +23 ± 2 µm. The old signed registration reading was +87 ± 4 µm. Treat the offset dimensions as exact. For the change prediction assume its rotation term is the inferred rotation and all other terms remain fixed. Move the sensitive arm from 150 to 50 mm. A new independent corner reports +68 ± 5 µm.',
    ['Estimate angle, translation and the middle reading.','Predict the revised corner and assess the independent result.','Issue a change note with the failure record, assumptions, retest scope and fallback condition.'],[
      t('Rotation is 24/120 = 0.20 mrad with worst contribution ±4/120 = ±0.0333 mrad. Translation is centrally 10 − 30(0.20) = 4 µm. Using u = 1.25d₁ − 0.25d₂ gives an allowance of 1.25(2) + 0.25(2) = 3 µm. This extrapolated intercept is less certain than the interpolated midpoint. Predicted middle motion is 22 ± 2 µm, compatible with the independent interval.'),
      t('Central revision prediction is 87 − 20 = 67 µm. Combining the 4 µm bound and 100 × 0.03333 µm from rotation gives about ±7.33 µm. The independent interval of 63–73 µm overlaps the prediction of about 59.67–74.33 µm. Its upper end leaves 7 µm of measured margin at that point. Even the smallest B2 residual exceeds the largest B3 residual by 83 − 73 = 10 µm under the stated bounds. The agreement supports the prediction without proving a unique cause.'),
      t('Retain B2 as failed and identify B3 separately. Recheck angular response, field geometry, vibration, clearance, trigger timing and relevant thermal effects. Reopen the diagnosis if the combined-load response recurs or an adjacent condition deteriorates.')]),
  readings:[reading("MIT · Errors in precision machines","https://ocw.mit.edu/courses/2-75-precision-machine-design-fall-2001/6587342c5f6ffe66f4da3e4e634891a2_topic4errorsinprecisionmachines.pdf",'Compare direct translation with the error at a displaced measurement point.'),reading("NASA · Configuration management","https://www.nasa.gov/reference/6-5-configuration-management/",'Specify how change approval and revised evidence remain traceable.')]
} satisfies Week,study)
