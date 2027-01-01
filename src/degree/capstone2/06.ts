import {discrete} from '../discrete'
import type {Week} from '../types'
import {text as t,section as s,example as ex,numerical as num,decide,assignment,reading} from '../instruction'

import {withDrive} from '../project/drive/study'
import study from '../project/drive/case20'

export default withDrive({
  id:'06', title:'Integrate control and fault responses',
  question:'After a timing fault the last file looks complete. Which event should prevent the archive from accepting it?',
  goals:['Define state transitions and requirements that hold throughout a job.','Bound monitoring delay including unfavorable sample phase.','Check recovery for stale events and duplicate file commits.'],
  needs:['Sampled signals and event traces.','Time and position conversions.'],workshop:'07-01',
  sections:[
    s('Describe the controller by observable events',
      t('Draw a state diagram for the simulated station. Begin idle. A verified job identity and available acquisition path allow arming. A valid start begins capture. The last expected exposure moves the job to verification. Only a complete, correctly associated image can be accepted.'),
      t('A stale position, unexpected index or missing completion can move the attempt into a fault state. Preserve that attempt and keep its file visibly invalid. Recovery creates a new attempt under the same sheet identifier. A delayed success event must carry the identifier of the attempt that generated it.'),
      t('Write an invariant, a statement required in every reachable state. Let A mean accepted, I correct identity, C complete mapping and F an unresolved acquisition fault for this attempt.',String.raw`A\Rightarrow I\land C\land\neg F`)),
    s('Count the sampling phase',
      t('Consider a monitor polling every T seconds. It declares a fault after k consecutive stale polls. The event can begin just after a successful poll. The first stale observation may then be nearly T away.'),
      t('For a persistent stale condition visible on the next poll, the worst detection delay is bounded by kT. Let T bound the interval between actual polls, including any variability before the next poll. Add scheduler latency J after the deciding observation and downstream response delay R only if these are separate delays.',String.raw`d_{\max}=kT+J+R,\qquad \Delta x_{\max}\le v_{\max}d_{\max}`),
      t('The distance expression covers the delay only. Use a separate dynamics model for later motion. A threshold based on packet age may add a timeout before the first stale poll. A shorter transient can fall between samples entirely.')),
    s('Challenge recovery as well as detection',
      t('In a software replay, issue a fault just before the last exposure, immediately after the last exposure and during verification. Delay a completion message from an abandoned attempt until a replacement has started. The visible outcome and saved record should agree.'),
      t('Protect file identity against repeat notifications. A duplicate completion for the same job and attempt should have the same effect as one completion. A repeat write for the same attempt and identical content can return the existing record. A write with a different image under that same identity is a conflict, even if it contains the correct number of rows. A timeout does not establish whether the receiving system actually stored a job.'),
      t('Keep imaging quality interlocks separate from claims about physical protection. This state model governs simulated file acceptance. No simulated stop flag establishes safe human access to real machinery.')),
    {title:'Rehearse every ordering that the log permits',steps:[
      {text:'A fictional controller records three events within one coarse clock tick. A row closes, its file is verified and a fault is latched. Verification must follow row closure. There is no reliable order between either event and the fault. Any fault in this tick invalidates the job in this exercise.'},
      {text:'Call the events C, V and F. The constraint leaves three possible orders. In which one would immediate acceptance on V get ahead of the latch?',
        math:'FCV,\\qquad CFV,\\qquad CVF'},
      {text:'In CVF the record can escape before the fault is visible. Hold the result pending until the tick closes and all three sources have reported their status for that tick. That rule needs a defined response to a missing report. Replay each order and a lost report in the model, checking that no invalid file is released.'}
    ]}
  ],
  worked:[
    ex('Compute a timeout','A missing message is declared stale after 12 ms of age. A monitor then checks every 5 ms and requires two consecutive stale checks. A further 3 ms is allowed for response. Bound delay from the last valid message.',[
      t('Wait 12 ms for the age condition, then up to 2 × 5 ms for two checks.'),
      t('Response adds 3 ms for a total bound of 25 ms. At 50 mm/s this covers 1.25 mm of travel before that response.')],
      'The age threshold and the poll count describe separate delays.'),
    ex('Trace a late message','Attempt 7 faults while verifying. Attempt 8 starts on the same sheet. A valid completion for attempt 7 then arrives. Should it finish attempt 8?',[
      t('The sheet identifier agrees but the attempt identifier differs. Preserve the message under attempt 7.'),
      t('Attempt 8 remains incomplete until its own evidence arrives. The old fault has not been cleared by a late packet.')],
      'A shared sheet identifier alone would allow the wrong file through.'),
    ex('Find an unobserved event','A condition lasts 3 ms. Instantaneous polls occur at 0 and 5 ms. Can a single-poll monitor guarantee detection?',[
      t('An event beginning at 1 ms and ending at 4 ms lies entirely between polls.'),
      t('The two recorded samples can be identical to the no-event case. Consider a latched event in the simulated interface or an independent higher-rate log.')],
      'More consecutive polls increase the persistence needed for detection.')
  ],
  practice:[
    num('A persistent fault can start at any instant. The controller polls every 2 ms and needs three consecutive detections. Scheduling can then take up to 4 ms and response up to 6 ms. Both delays can reach their maxima together. Find the smallest guaranteed upper bound on delay from fault onset.','Delay bound','ms',16,.001,'Include a full period for the first observation.',[
      t('The first poll can be almost 2 ms away. Two more polls take 4 ms. The total delay can therefore approach 2 + 4 + 4 + 6 = 16 ms.')],'This assumes no separate age threshold.',[[14,'The fault can begin just after a poll.']]),
    num('A second carriage travels at a constant 40 mm/s throughout a 20 ms monitoring delay. Find the distance traveled in that interval.','Delay travel','mm',.8,.0001,'Convert milliseconds to seconds.',[
      t('Travel is 40 × 0.020 = 0.80 mm.')],'No later braking motion is included.'),
    decide('A timed-out write may already have saved the image. The simulated service remembers completed operations by job and attempt ID. Which recovery can confirm one accepted copy without creating a duplicate?',[
      ['Resend under a fresh ID and wait for confirmation.','This can create a second record for one sheet.'],['Treat the original write as successful on timeout.','The file might never have arrived.'],['Query the original ID and retry under it if needed.','The receiver can recognize an already completed operation.']],2,'Consider both possible outcomes of the first request.',[
      t('Persist the requested identity and require a matching completion record before acceptance.')],'Exercise both delivery histories in the replay.'),
    discrete(num('A line stream at 500 Hz must retain 40 ms of pre-event history and 20 ms from the event onward. Use consecutive half-open intervals aligned with line times. How many samples are required?','Samples','',30,0,'Combine the intervals and count the event time once.',[
      t('At 2 ms spacing, the pre-event interval contains 20 samples from −40 to −2 ms. The next interval includes the event and runs from 0 to 18 ms for 10 more. Together they give 30.')],'A closed interval at both outer ends would change the count.'),{count:['sample','samples','record','records','line','lines']})
  ],
  assignment:assignment('Replay the last-line race','A simulated trace contains start A, completion of all requested rows A, stale-position fault A, file completion A, recovery to idle, start B, duplicate completion A, and only then the first row B. Both attempts refer to the same facsimile identifier. The monitor has a 5 ms poll, two stale observations and 6 ms additional response. No age threshold applies.',
    ['Draw the state and file-validity record after every event.','Find the worst monitoring delay and travel at 52 mm/s before response.','Add an adversarial ordering and an assertion that would expose incorrect acceptance.'],[
      t('Start A leaves A unaccepted in capture. All rows A move it to verification. The stale-position fault marks A invalid. File completion A records a saved file with that same invalid status. Recovery returns to idle without changing A. Start B creates an unaccepted capture. Duplicate completion A changes neither record. Row one B advances only B’s count, leaving both attempts unaccepted.'),
      t('The delay bound is 2 × 5 + 6 = 16 ms. At 52 mm/s travel is 0.832 mm during this delay.'),
      t('Replay a stale event and file completion stamped at the same instant. Define a deterministic conflict rule that withholds acceptance pending reconciliation. Assert that every accepted attempt has its own complete event set and no unresolved acquisition fault.')]),
  readings:[reading("NASA · Product realization","https://www.nasa.gov/reference/5-0-product-realization/",'Identify the role of interface integration before a system-level test.'),reading("NASA · Technical risk management","https://www.nasa.gov/reference/6-4-technical-risk-management/",'Separate a failure scenario from the evidence that its controls are effective.')]
} satisfies Week,study)
