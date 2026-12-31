import drawings from '../../figures/cases/capstone2/07'
import type {StudyCase} from '../types'
import {text as t,numerical as num,decide} from '../../instruction'

export default {
  drawings,
  title:'Did the exposure really arrive late?',
  weeks:['01','04','06','07'],
  setup:'A command and a flash are marked by different clocks. What pair of observations would separate a constant time offset from a clock that runs fast?',
  main:{
    brief:'A classroom scanner rehearsal uses a reference controller clock t and a recorder clock r. Simultaneous fiducials give (t, r) = (0, 0.003000) and (12.000000, 12.003600) in seconds. In the original uninterrupted log assume an affine relation. At t = 10.000000 s a trigger is issued during constant +X travel at exactly 40.0 mm/s. The recorder marks the center of exposure at r = 10.004900070 s. After nominal clock correction the combined time error bound is ±0.150 ms including calibration and trigger uncertainty. A separate spatial error is bounded by ±3.0 μm. For this rehearsal require absolute movement error no larger than 65.0 μm relative to the commanded point. Use adverse bounds and no latency compensation. Keep this diagnostic separate from the main scanner specification.',
    tasks:[
      num('How much faster than the controller does the recorder run? Express the signed fractional rate error in parts per million.','Rate error','ppm',50,.0005,'Subtract the two stamps on each clock separately and compare their elapsed intervals.',[
        t('The recorder advances 12.000600 s over 12 controller seconds, giving a slope of 1.000050. Subtract one and multiply by a million.')],
        'A 50 ppm excess accumulates 0.600 ms in 12 s.',[[300,'The second recorder stamp contains the initial offset too. Use the elapsed recorder time.']]),
      num('What is the best signed estimate of trigger-to-exposure delay on the controller timebase?','Nominal delay','ms',1.4,.00005,'Invert the recorder equation, then subtract the command time.',[
        t('The conversion is t = (r − 0.003000)/1.000050. The center time is 10.001400 s.'),
        t('The event follows the trigger by 1.400 ms.')],
        'Inserting that time in the recorder equation gives the original stamp.',[[4.90007,'Subtracting a time from a different clock mixes offset, drift and delay.'],[1.90007,'The constant offset is gone. The rate correction still matters.']]),
      {...num('Find the largest absolute movement error supported by the stated delay and spatial bounds.','Guarded magnitude','μm',65,0,'At this speed each millisecond corresponds to 40 μm. Apply the time bound once.',[
        t('The nominal shift is 56 μm. Timing contributes at most another 6 μm and the independent spatial term contributes 3 μm.'),
        t('The signed interval is [47, 65] μm. Its larger magnitude is 65 μm.')],
        'The upper endpoint just meets the rehearsal criterion.',[[56,'That is the nominal displacement with neither bound included.'],[62,'The separate spatial term still contributes to absolute error.']]),
        context:'length limit',limitFeedback:{
          below:'A supported late exposure can move farther than this. Recheck both the time uncertainty and the independent spatial contribution.',
          above:'This exceeds the largest supported magnitude. Check the clock scale and charge each error bound once.'
        }},
      decide('What does this uninterrupted rehearsal support?',[
        ['The full rig is qualified at every speed.','A single event does not establish performance at other conditions.'],
        ['This event exceeds the permitted movement error.','The stated rule admits equality.'],
        ['This event meets the stated rehearsal rule.','The whole supported interval lies inside the inclusive limit.']],2,'Use the exact wording of the limit and the scope of the run.',[
          t('Keep the correction and its bound attached to this event. A repeat under a changed clock state would need applicable evidence.')],
        'A point estimate alone cannot establish this conclusion.')
    ],
    defend:'Write the nominal clock map in both directions. Propose one extra fiducial measurement that could falsify the affine assumption before using a longer log.',
    review:[
      t('With both stamps in seconds the recorder reads r = 0.003 + 1.00005t. Reversing this equation removes offset before dividing by slope.'),
      t('The two calibration pairs determine both coefficients and leave no independent test. A simultaneous pair near the exposure or a deliberately held-out midpoint can contradict the affine prediction.'),
      t('Freeze the expected reading and comparison bound before checking. A point near the midpoint helps expose drift curvature but cannot rule out every possible temporary clock disturbance.')
    ]},
  transfer:{
    brief:'A later replay shows the same indicated delay after applying the original clock map. This recorder may have paused and resumed before exposure. The possible lost time adds an unknown 0 to 0.400 ms on the controller scale to the nominal inferred delay, in addition to the original error bounds. No independent mid-run pair is available. For a slower hypothetical repeat, assume the same stated delay interval and spatial bound.',
    tasks:[
      {...num('What largest absolute movement error must the replay now accommodate at 40.0 mm/s?','Revised upper bound','μm',81,0,'A lost recorder interval understates physical elapsed time. Add it on the late side.',[
        t('Maximum delay is 1.400 + 0.150 + 0.400 = 1.950 ms. Travel is then 78 μm. Include 3 μm to obtain 81 μm.')],
        'The earliest possible center remains unchanged.',[[78,'That includes lost time but omits the spatial bound.']]),
        context:'length limit',limitFeedback:{
          below:'This understates the replay envelope. Let the recorder lose its full allowed interval and include the original bounds.',
          above:'This exceeds the replay envelope. Include the pause once on the late side and retain the original clock correction.'
        }},
      num('With that uncertainty unresolved, find the highest constant speed that could meet the rehearsal rule for every allowed delay.','Speed ceiling','mm/s',62/1.95,.0006,'Reserve the spatial contribution before allocating the rest to motion.',[
        t('The exact ceiling is 62 μm divided by 1.950 ms, or 1,240/39 mm/s. Its rounded value is about 31.7949 mm/s. A speed setting with four decimal places would need to round down to 31.7948 mm/s.')],
        'The original 40 mm/s exceeds this conditional ceiling.'),
      decide('What conclusion belongs in the replay log at the original speed?',[
        ['The possible movements straddle the limit.','The comparison is unresolved. A synchronized record across the possible pause would narrow the movement range.'],
        ['The movement definitely exceeded the limit.','The pause could have been zero and a compliant error remains possible.'],
        ['Use the midpoint of the pause range and approve that value.','The rule requires protection for every allowed delay.']],0,'Check the lower as well as the upper end of the supported interval.',[
          t('The interval [47, 81] μm crosses 65 μm. The log supports neither a guarded pass nor a definite failure.')],
        'A slower run would establish evidence for a different condition.')
    ],
    defend:'Specify what you would preserve from this replay and what new observation would narrow the lost-time interval. Explain the limit of the reduced-speed calculation.',
    review:[
      t('Retain the raw stamps, calibration fit, suspected pause event, software revision and both comparison intervals. Synchronization markers on either side of the pause could measure the offset step.'),
      t('The lower speed assumes the delay interval and spatial bound stay fixed. It does not demonstrate actual timing after a change or settle the original run.')
    ]},
  rubric:['Did I compare all events on one clock before converting to distance?','Did I account for each uncertainty once and preserve the direction of the possible pause?','Did I distinguish an inconclusive run from both a definite failure and a guarded pass?']
} satisfies StudyCase
