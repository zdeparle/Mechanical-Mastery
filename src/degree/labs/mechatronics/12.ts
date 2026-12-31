import drawing from '../../figures/labs/mechatronics/12'
import type {Investigation} from '../types'
import {text as t,numerical as num,decide,assignment,reading} from '../../instruction'

export default {
  drawing,
  title:'Which home event should own the coordinate?',
  question:'A simulated axis logs a switch edge immediately, then waits for stable samples before accepting it. Can the position at confirmation serve as the home reference after one fixed time correction?',
  predict:'Predict whether reversing the direction of travel reverses the position error from a confirmation delay. Would the delay itself become negative?',
  context:[
      t('Increasing coordinate is positive. An increasing traverse sees the switch rise, and a decreasing traverse sees it fall. Compare like directions first because the switch can have distinct operating and release positions. Each traverse has a constant signed velocity v over the recorded interval.'),
      t('An independent edge latch stores the raw position. A periodic task samples every 2 ms and requires four consecutive readings of the new state before acceptance. The first qualifying sample can occur anywhere from zero to just under 2 ms after the raw transition. The supplied traverses have clean transitions.'),
      t('A proposed algorithm uses the position at confirmation and subtracts the signed distance traveled in 7 ms. Keep time in seconds when using millimeters per second.',String.raw`\Delta t=\frac{x_{\rm confirm}-x_{\rm edge}}{v},\qquad \widehat x_{\rm edge}=x_{\rm confirm}-0.007v`),
    ],
  record:{
    title:'Alternating switch traverses',
    method:'Synthetic positions combine a direction-dependent edge coordinate, small repeat variation and different sample phases. Position is rounded to 0.001 mm and signed velocity is exact. Use trials 1 through 6 for directional references. Reserve trials 7 and 8 as the high-speed check.',
    columns:['Trial', 'v (mm/s)', 'Edge (mm)', 'Confirm (mm)'],
    rows:[
      [1,4,10.008,10.033],
      [2,-4,9.986,9.957],
      [3,8,10.009,10.063],
      [4,-8,9.985,9.925],
      [5,16,10.007,10.123],
      [6,-16,9.987,9.887],
      [7,24,10.008,10.194],
      [8,-24,9.986,9.824],
    ]
  },
  tasks:[
    num('Using trials 1 through 6, estimate the mean increasing edge position minus the mean decreasing edge position.',
      'Directional separation','mm',0.022,0.0002,
      'Group the edge latch readings by the sign of velocity. Delay affects the other position column.',[
      t('The increasing-direction edges average (10.008 + 10.009 + 10.007)/3 = 10.008 mm.'),
      t('The decreasing-direction mean is (9.986 + 9.985 + 9.987)/3 = 9.986 mm. Their difference is 0.022 mm.'),
    ],'All calibration edges lie within 0.001 mm of their own directional mean. A single pooled reference would lose the separation.',[
      [-0.022,'The increasing edge is at a larger coordinate than the decreasing edge.'],
      [0.37,'The confirmation separation at the highest speed combines switch behavior and travel during the wait.']
    ]),
    num('Reconstruct the delay for each reserved high-speed traverse. What is the larger delay?',
      'Largest confirmation delay','ms',7.75,0.01,
      'Divide signed travel by signed velocity. Both change sign together.',[
      t('Trial 7 advances by 0.186 mm at 24 mm/s. Its delay is 0.00775 s.'),
      t('Trial 8 travels −0.162 mm at −24 mm/s, giving 0.00675 s. The larger delay is 7.75 ms.'),
    ],'Both values fall within the expected 6 to 8 ms window. The four readings span three sample intervals plus the first wait.',[
      [6.75,'This is the delay of the decreasing traverse. Compare it with the increasing traverse.'],
      [8,'The task needs three complete intervals after the first qualifying sample. Its start phase varies.']
    ]),
    num('Apply the 7 ms correction to both reserved confirmation positions. What is the largest absolute error relative to the corresponding calibrated directional mean?',
      'Worst compensated miss','mm',0.018,0.0002,
      'Use the sign of the velocity and compare each corrected coordinate with its own reference.',[
      t('In trial 7 the correction removes 0.168 mm from 10.194 mm. The resulting 10.026 mm is 0.018 mm above the positive reference.'),
      t('In trial 8 the correction adds 0.168 mm to 9.824 mm, giving 9.992 mm. Its miss is 0.006 mm.'),
    ],'A midpoint delay correction removes a systematic term but leaves an error that grows with speed and sampling phase.',[
      [0.186,'That is the raw travel in trial 7. Apply the delay correction before comparing positions.'],
      [0.006,'This is the smaller residual in trial 8. Check the longer delay on the positive approach.']
    ]),
    decide('A simulated reference must be confirmed and then agree with its directional mean within 0.012 mm in both high-speed trials. Which policy passes the supplied record?',[
      ['Use the raw edge before waiting for confirmation.','This skips the confirmation requirement. A transient edge could become a reference.'],
      ['Retain the fixed 7 ms compensation on confirmation positions.','The increasing high-speed miss exceeds the limit by 0.006 mm.'],
      ['Confirm first, then commit the saved edge position.','Both reserved edge latches agree with their directional means. The confirmation can occur later.']
    ],2,
      'Separate the instant that identifies the position from the later event that grants permission to use it.',[
      t('On a clean transition, the candidate position belongs to the physical event while the qualification is a later decision.'),
      t('If the new state disappears before the fourth qualifying sample, invalidate the candidate. A fresh edge must start a new qualification.'),
    ],'This result describes the supplied state logic. It leaves switch behavior under bounce, encoder faults and end-of-travel protection unverified.'),
  ],
  report:assignment('Derive a speed screen for the fallback',
    'Suppose the edge latch is unavailable in a simulation. Keep the 7 ms compensation. Assume an independently established combined bound of 0.002 mm on all position errors other than sample phase. Find a speed ceiling that guarantees the 0.012 mm model limit under these assumptions.',
    ['Bound the timing mismatch.', 'Compute a conservative speed and compare it with the high-speed traverses.', 'Write a test that distinguishes a stable candidate from a stale one.'],[
      t('With four stable samples, the total delay spans 6 to just under 8 ms. Its absolute difference from 7 ms is at most 1 ms.'),
      t('The remaining position budget is 0.010 mm. Dividing by 0.001 s gives a maximum speed magnitude of 10 mm/s. At 24 mm/s the combined bound reaches 0.026 mm.'),
      t('Inject three samples at the new level followed by the old level. No reference may be committed. Four qualifying samples after a fresh edge must commit only the fresh candidate.'),
    ]),
  readings:[
    reading('LinuxCNC, homing sequence and coordinate references','https://www.linuxcnc.org/docs/stable/html/config/ini-homing.html','Locate the distinction between the coordinate of the reference event and the final stopped position.'),
    reading('University of Washington, finite state machines in embedded applications','https://courses.washington.edu/mengr477/resources/StateMachine.pdf','Check where state memory and a transition guard belong in a confirmation sequence.'),
  ]
} satisfies Investigation
