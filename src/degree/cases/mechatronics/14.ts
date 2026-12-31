import type {StudyCase} from '../types'
import {text as t,numerical as num,decide} from '../../instruction'

export default {
  title:'Why did yesterday’s settings overshoot?',
  weeks:['05','10','11','13'],
  setup:'Mark a sample time on a timeline. Which measurement can the controller use at that instant, and which interval will its command affect?',
  main:{
    brief:'A simulated slide starts at x₀ = 0 mm and receives a fixed 1.000 mm target at sample 0. Samples are 0.010 s apart. At sample k the drive requests 80 times the current error in mm, giving a velocity in mm/s. Clip this request to the closed interval from −40 to +40 mm/s. Hold the resulting velocity exactly until the next sample. Assume instantaneous velocity changes, exact position, no backlash or disturbance and no delay in the first run. Positive velocity increases x. The slide must be within ±10 µm of the target at 40 ms. It must never exceed 1.050 mm.',
    tasks:[
      num('Find the position at 30 ms.','Position','mm',.96,.000001,'Write the velocity for each completed interval before updating position.',[
        t('The first request is 80 mm/s and the second is 48 mm/s. Both clip to 40 mm/s. Positions at 10 and 20 ms are 0.4 and 0.8 mm.'),
        t('From 0.8 mm the drive requests 16 mm/s. The next 0.16 mm advance puts the slide at 0.96 mm at 30 ms.')],
        'The velocity cap stops acting before the target is reached.',[[1.2,'Recompute the requested command after each sample. It can fall below the cap.'],[.992,'This is the result of three unsaturated updates.']]),
      num('What is the signed error, target minus position, at 40 ms?','Tracking error','μm',8,.00001,'Once unsaturated, determine what fraction of the current error remains one interval later.',[
        t('At 30 ms the remaining distance is 0.040 mm. The next advance is 0.8 times that distance. The error falls to 0.008 mm.')],
        'The signed error is still positive.',[[40,'That is the error before the fourth command takes effect.']]),
      num('Find the position just as the command at 50 ms is computed.','Position at sample five','mm',.9984,.000001,'A new command cannot change the state at the instant it is calculated.',[
        t('The fifth interval adds 0.8 × 0.008 = 0.0064 mm to 0.992 mm. The 50 ms sample is 0.9984 mm.')],
        'The error continues to shrink without changing sign.'),
      decide('Which argument establishes the upper travel limit for the entire first run under this ideal model?',[
        ['The first two position samples are below the travel limit.','Later samples still need an argument.'],['Held motion shrinks the remaining error without overshoot.','After saturation ends the error multiplier is 0.2, so error stays positive and decreases. Motion at a held velocity is monotone within each interval.'],['The velocity cap bounds the total displacement for any run.','A bounded velocity could continue indefinitely.']],1,'Inspect the unsaturated error multiplier and the motion between sample instants.',[
          t('The first two capped advances stop at 0.4 and 0.8 mm. From there each uncapped interval multiplies the error by 0.2. The request decreases, so saturation cannot return.')],
        'The result relies on the exact held-velocity assumption.')
    ],
    defend:'Derive the update and establish both requirements for this run. Identify a physical effect left out of the position model.',
    review:[
      t('For command limit V, gain K and interval h, use the current measurement to form the held command.',String.raw`v_k=\max(-V,\min(V,K(r-x_k))),\qquad x_{k+1}=x_k+h v_k`),
      t('The first two steps are capped. Thereafter the signed error follows eₖ₊₁ = (1 − hK)eₖ = 0.2eₖ. At 40 ms its magnitude is 8 µm. The slide approaches 1 mm from below throughout.'),
      t('A finite acceleration limit, compliant coupling or data delay would change the recurrence. A physical claim would need a model or measurements of those effects.')
    ]},
  transfer:{
    brief:'A firmware change inserts a one-sample measurement delay. At sample k use x from sample k − 1, with x₋₁ = x₀ = 0. The new command still takes effect immediately for the following interval. Preserve the same target, gain, cap and requirements.',
    tasks:[
      num('Determine the delayed-run position at 30 ms.','Delayed position','mm',1.2,.000001,'At 20 ms the controller receives the reading taken at 10 ms.',[
        t('The first three measured inputs are 0, 0 and 0.4 mm. All three commands reach the positive cap. Three increments of 0.4 mm give 1.2 mm.')],
        'This single observation already exceeds the allowed travel.',[[.96,'That calculation uses the current measurement in the third interval.']]),
      num('Find the greatest amount by which the position exceeds the 1.000 mm target during the first 50 ms.','Maximum overshoot','mm',.36,.000001,'The command can remain positive after the carriage passes the target. Track its first change of sign.',[
        t('At 30 ms the delayed input is 0.8 mm, giving 16 mm/s. Position reaches 1.36 mm at 40 ms. The next command is −16 mm/s.'),
        t('Piecewise linear motion makes this the maximum on the stated interval, 0.36 mm above the target.')],
        'The permitted overshoot is only 0.050 mm.'),
      decide('The delayed recurrence, once unsaturated, has characteristic roots of magnitude below one. Does that settle the design decision?',[
        ['No. A transient here exceeds the limit.','The performance criteria apply before the response settles.'],['Yes. Stability guarantees the upper limit.','Stability places no such bound on early overshoot.'],['Yes. Clipping guarantees no reversal.','A negative command is allowed.']],0,'Distinguish eventual decay from the actual transient.',[
          t('With the delay, eₖ₊₁ = eₖ − 0.8eₖ₋₁ in the linear region. Roots have magnitude √0.8, yet the sampled trace has already failed.')],
        'Local pole locations do not certify the nonlinear trajectory.')
    ],
    defend:'Identify one log comparison that could distinguish a stale measurement from a velocity limitation. Explain why the 40 ms displacement matters even if the eventual error vanishes.',
    review:[
      t('Compare capture sequence numbers and synchronized receive times with the command actually applied in each interval. A stale sample can coexist with accurate velocity tracking.'),
      t('At 40 ms the delayed error is −0.36 mm. Both time-specific accuracy and the peak-travel criterion fail. Continued simulation cannot undo an earlier violation.')
    ]},
  rubric:['Did I identify the measurement used in each interval, including startup?','Did I enforce saturation before integrating each command?','Did I distinguish the observed transient from a local stability statement?']
} satisfies StudyCase
