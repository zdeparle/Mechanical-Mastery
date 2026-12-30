import type {Week} from '../types'
import {text as t,section as s,example as ex,numerical as num,decide,assignment,reading} from '../instruction'

import {withDrive} from '../project/drive/study'
import study from '../project/drive/case23'

export default withDrive({
  id:'09', title:'Verify throughput and transient limits',
  question:'The average cruise speed is correct. Can one short surge spoil a line without changing the reported pass time?',
  goals:['Reconstruct exposure travel from a velocity trace.','Identify the event that ends the automatic interval.','Reconcile pass time, rework and the accepted-sheet service target.'],
  needs:['Piecewise integration of velocity.','A shared time base and an event log.'],workshop:'02-03',
  sections:[
    s('Integrate over the shutter interval',
      t('The B2 station stores a summary speed for the whole pass. R3 concerns movement during each individual exposure. Use the actual opening and closing times synchronized to an object-plane position record.'),
      t('During monotone forward travel the displacement equals the distance traveled. A reversal can leave the two endpoint positions equal while the image still spreads. For this project use path length as a conservative measure of image travel.',String.raw`d_i=\int_{t_i}^{t_i+\tau_i}|v(t)|\,dt,\qquad d_i\le v_{\mathrm{abs,max}}\tau_i`),
      t('For a piecewise linear trace, split at each knot and every sign crossing. Integrate trapezoids of speed on those subintervals. This is exact for that interpolation model. Unobserved high-frequency motion needs a separate bound.')),
    s('Wait for both events',
      t('The file can finish during deceleration or after parking. From a valid start, the automatic interval ends at the later of verified file and park. Compare those timestamps on the same clock.',String.raw`T_{\mathrm{auto}}=\max(t_{\mathrm{park}},t_{\mathrm{verified}})-t_{\mathrm{start}}`),
      t('Adding independent completion timestamps double counts common earlier work. Adding successive durations is appropriate when the work is serial. If file verification fails, the attempt has no successful completion even if the carriage parks on time.'),
      t('For bounded timestamps take the largest plausible end minus the smallest plausible start for a conservative upper duration. If clocks share a fixed offset, it cancels. Preserve timing precision until after the decision.')),
    s('Count accepted service',
      t('A 54 minute block contains loading, motion, return, file handling, review, idle waiting and retries. Build one wall-clock timeline and count unique accepted sheet identities. Concurrent activity belongs in elapsed time once.'),
      t('An average service time can be calculated over the complete block. It includes work on abandoned cases. If no sheet is accepted, report zero completions and leave time per accepted sheet undefined. Report the ending queue because a partly processed sheet can move time between blocks.',String.raw`\bar T_{\mathrm{service}}=T_{\mathrm{block}}/N_{\mathrm{accepted}}`),
      t('A fast controller can meet the 18 s requirement while the station misses the 36-sheet target. Conversely, strong throughput cannot erase a violated exposure limit. Report the three outcomes separately.')),
    {title:'When the shutter opens across a reversal',steps:[
      {text:'In a simulated exposure the head slows linearly from +60 mm/s to rest over 0.50 ms, then reaches −60 mm/s linearly over another 0.50 ms. Position at the end equals position at the start.'},
      {text:'Sketch the two velocity triangles. Their signed areas cancel. Their magnitudes add when the requirement counts total travel.',
        math:'d=2\\left(\\tfrac12\\right)(60)(0.00050)=0.030\\ \\mathrm{mm}'},
      {text:'The greatest distance from the starting position is 15 µm. The traveled distance is 30 µm, above the 25 µm limit. A pair of endpoint positions would report zero net displacement. All three numbers describe this one trajectory.'},
      {text:'Now suppose the logger saved only the endpoint velocities and positions. Try a second history. Slow uniformly to rest in 0.40 ms, hold for 0.20 ms, then speed up uniformly in reverse over the final 0.40 ms. The endpoints still match, yet the two triangles now give just 24 µm of travel. The two histories lead to opposite decisions. What measurement would distinguish them?'},
      {text:'A velocity reading at 0.40 ms would give +12 mm/s in the first history and zero in the second. That single check separates the two proposed models. To certify an arbitrary motion between samples you would still need a justified bound on what the logger could miss.'}
    ]}
  ],
  worked:[
    ex('Resolve a local surge','Over a 0.50 ms exposure, speed increases linearly from 48 to 56 mm/s. The pass average is 50 mm/s. Evaluate movement.',[
      t('The exposure mean speed is (48 + 56)/2 = 52 mm/s. Movement is 52 × 0.50 = 26 µm.'),
      t('The 25 µm limit is exceeded, although the overall mean would predict exactly 25 µm.')],
      'Use the average over the interval that defines the requirement.'),
    ex('Catch a reversal','The signed speed falls linearly from +40 to −40 mm/s in 0.40 ms. Compute net displacement and path length.',[
      t('The two signed triangles cancel. Net displacement is zero.'),
      t('Each absolute triangle has area 0.5 × 40 × 0.20 = 4 µm. Total path length is 8 µm.')],
      'The spatial range of the trajectory is 4 µm. Path length is a conservative and distinct measure.'),
    ex('Guard a close pass','The start is at 4.00 ± 0.02 s. Parking is at 21.80 ± 0.03 s and verification at 21.95 ± 0.04 s. Allow all extremes.',[
      t('Latest possible completion is 21.99 s and earliest start is 3.98 s. Upper duration is 18.01 s.'),
      t('Earliest completion is 21.91 s and latest start 4.02 s, giving 17.89 s. The comparison is unresolved.')],
      'The central duration of 17.95 s alone is insufficient.')
  ],
  practice:[
    num('Relative to a valid start, parking occurs at 16.50 s and successful file verification at 17.85 s. Find automatic pass duration.','Automatic time','s',17.85,.001,'Both events must have occurred.',[
      t('The later timestamp is 17.85 s.')],'The first 16.50 s are shared.',[[34.35,'These are timestamps from the same start, not two successive durations.']]),
    num('During a 0.45 ms exposure, forward velocity increases linearly from 48 to 56 mm/s. Find object-plane travel.','Travel','μm',23.4,.001,'Take the area of the velocity trapezoid.',[
      t('Mean speed is 52 mm/s. Travel is 52 × 0.45 = 23.4 µm.')],'The instantaneous maximum times duration is an upper bound.'),
    decide('A pass log records position only at opening and closing, with no monotonicity or speed bound. Both positions agree. What can be established?',[
      ['The path length over the interval was zero.','A reversal can return to the starting point.'],['Clock error explains the discrepancy.','Physical motion between readings is unconstrained.'],['Zero net motion leaves distance traveled unknown.','Endpoint subtraction loses the intervening motion.']],2,'Construct a forward and return motion.',[
      t('A faster trace or an independent bound on speed and direction is needed to constrain travel.')],'Match the evidence to the exposure interval.'),
    num('In 54 usable minutes the station accepts 35 distinct sheets after all rework. Find observed time per accepted sheet using the complete block.','Time per accepted sheet','s',92.57142857,.001,'Divide 3,240 seconds by the accepted count.',[
      t('All rework consumes station time. The mean time per accepted sheet is 54 × 60/35 ≈ 92.5714 s.')],'This block misses the 36-sheet target.')
  ],
  assignment:assignment('Reconstruct an automatic pass','A job has a valid start at 2.00 s, parks at 19.55 s and verifies at 19.92 s. Duration error is bounded by 0.04 s total. During its worst recorded 0.50 ms exposure, speed varies linearly from 46 to 58 mm/s over the first 0.20 ms and then linearly to 50 mm/s over 0.30 ms. Treat that trace as exact. The 54 min block includes 38 attempts. Three, including this job, are rejected. The other 35 produce distinct, correctly linked accepted sheets.',
    ['Calculate the guarded automatic duration and the travel during the selected exposure.','Record R3, R4 and R7 separately.','Identify the part of the trace that should be investigated and propose an additional observation.'],[
      t('The later event is verification. Central time is 17.92 s and guarded duration 17.96 s, meeting R4 for this job.'),
      t('Exposure travel is 52 × 0.20 + 54 × 0.30 = 26.6 µm. R3 fails. Compare both breaches of D1. The 0.50 ms exposure exceeds the planned 0.45 ms maximum. Speed leaves 48–52 mm/s on both sides. At 52 mm/s for the full 0.50 ms, travel would already be 26 µm. A sustained 58 mm/s for 0.45 ms would give 26.1 µm. Neither single limit alone would guarantee R3 here. A 58 mm/s peak alone cannot establish a missed trigger. At 58 mm/s sustained over a full 0.100 mm pitch the request interval would be about 1.724 ms, below the 1.887 ms interval corresponding to 530 Hz. Compare consecutive requests and actual completion IDs to determine whether that occurred. R7 misses by one accepted sheet.'),
      t('Check the exposure command against actual gate edges and the speed peak. Determine why the exercised settings differed from the baseline. Keep the as-run result and review whether rejected images or retries entered the service count correctly.')]),
  readings:[reading("NASA · Product verification","https://www.nasa.gov/reference/5-3-product-verification/",'Write separate records for transient and end-to-end requirements.'),reading("National Archives · Digitization quality management","https://records-express.blogs.archives.gov/2023/05/30/digitizing-records-quality-management/",'Connect receiving and checking an image to the service workflow.')]
} satisfies Week,study)
