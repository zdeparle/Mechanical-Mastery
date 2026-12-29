import figures from '../figures/mechatronics/12'
import type {Week} from '../types'

export default {
  figures,
  id:'12', title:'Homing, modes and supervised transitions',
  question:'A stage sees a home switch and an index pulse on the same update. Which event establishes position?',
  goals:['Separate a reference event, a coordinate assignment and the final park position.','Specify transitions and fault priority for a simulated homing state machine.','Bound travel after detection and test ambiguous input records.'],
  needs:['Counts to position','Boolean conditions and prior state','Stopping distance at constant deceleration'],
  workshop:'01-03',
  sections:[
    {title:'What a switch level establishes',steps:[
        {text:'An incremental count can change accurately while its absolute origin remains unknown. A reference procedure identifies a reproducible physical event and associates that event with a machine coordinate. Use simulated records here. No real equipment motion is required.'},
        {text:'A switch can stay asserted over a range of positions. Its edge may also shift with approach direction. In the stage model, a qualified approach edge selects a coarse region. A subsequent encoder index supplies a finer latch within that region.'},
        {text:'Suppose the qualifying index occurs at stored count cᵢ and the specified coordinate of that index is xᵢ. Multiplying the count change by signed pitch p gives the current coordinate. A separate park command can take the stage to a different point.',math:String.raw`x(c)=x_i+p(c-c_i)`},
      ]},
    {title:'Make event order part of the model',steps:[
        {text:'A finite state machine keeps the current phase of a procedure in memory. Each transition has a guard, such as a fresh qualified edge, and an action, such as storing the count. Define what happens to unexpected events, timeouts and simultaneous inputs.'},
        {text:'In this simulation Search waits for a qualified switch edge. Armed accepts a fresh index only on a later sample. A valid latch moves the state to Referenced. An index arriving with the first switch edge is ambiguous at this time resolution, so the model faults.'},
        {text:'Allow only one transition per snapshot. An invalid measurement, timeout or conflicting edge has priority over ordinary progress. A fault clears reference validity in this model. Acknowledging the fault can return to an unreferenced state, with an independent request needed to start again.'},
      ]},
    {title:'Can a logged sequence prove the index arrived in time?',steps:[
      {text:'A simulated search logs the arming edge at 1.00 ms and an index at 3.90 ms on separate updates. The rule accepts a later index strictly before 3.00 ms have elapsed from arming. Otherwise timeout wins. No other guards intervene.'},
      {text:'The logged interval is 2.90 ms, so replay accepts. Each timestamp equals the physical event time plus one shared offset of up to ±0.25 ms and a separate error of up to ±0.06 ms. Subtract timestamps to eliminate the offset.',
        math:'\\Delta t_{\\rm actual}=2.90-e_i+e_s\\quad(\\mathrm{ms})'},
      {text:'The order is clear, but the physical deadline is uncertain. For equal individual error bounds b, require the entire interval to precede timeout.',
        math:'2.78\\le\\Delta t_{\\rm actual}\\le3.02,\\qquad 2.90+2b<3.00\\quad(\\mathrm{ms})'},
      {text:'Each separate bound would have to be below 0.05 ms. At equality a timeout is still possible. Retain the replay result and mark the physical timing claim unresolved.'}
    ]},
    {title:'Bound the distance traveled after an event',steps:[
        {text:'The carriage can keep moving after the encoder event. Assign the reference coordinate to the captured count and compute any later displacement relative to that count. For an ideal test case with speed magnitude v held through delay τ followed by constant deceleration magnitude a, post-event travel is the sum of reaction and braking distances.',math:String.raw`d=v\tau+\frac{v^2}{2a}`},
        {text:'If speed, maximum delay and minimum attainable braking magnitude are bounded, this expression gives a travel bound under those assumptions. Add separate allowances for reference uncertainty and mechanical motion outside the sensor coordinate.'},
        {text:'A control calculation cannot qualify hardware protection. This exercise checks simulated event ordering and a nominal travel budget only. Independent hardware behavior, energy isolation and actual failure response require their own engineering evidence.'},
      ]},
  ],
  worked:[
    {title:'Coordinate at the latch and at rest',prompt:'An index is assigned coordinate −2.000 mm when the encoder reads 12,000. Signed pitch is positive 2 μm per count. The carriage stops at count 12,090. Which coordinate applies at rest, and which count represents a park target of +1.000 mm?',
      steps:[
        {text:'The 90 counts after capture represent positive 0.180 mm. The stationary coordinate is therefore −1.820 mm.'},
        {text:'The park target lies 3 mm beyond the captured index, requiring another 1,500 counts measured from the original latch.'},
        {text:'The park count is 13,500. Starting the 1,500-count change at the stopped count instead would place the target 0.180 mm too far.'},
      ],check:'The remaining travel from rest to park is 1,410 counts, or 2.820 mm, equal to the difference between the two physical coordinates.'},
    {title:'One update contains both edges',prompt:'The simulated supervisor begins in Search. Each pair is a snapshot of fresh switch and index edges. Compare the sequences (1,0) then (0,1), and (1,1) then (0,0). There are no timeouts.',
      steps:[
        {text:'The first sequence gives a distinct arming event before a later index. The second has no evidence of order within the first observation.'},
        {text:'Predict the final states under the stated priority and one-transition rule.',program:{source:String.raw`def replay(samples):
    state = "Search"
    for switch,index in samples:
        if state == "Search" and switch:
            state = "Fault" if index else "Armed"
        elif state == "Armed" and index:
            state = "Referenced"
    return state
print(replay([(1,0),(0,1)]), replay([(1,1),(0,0)]))`,output:'Referenced Fault',explain:'The second branch is exclusive of the first. A newly armed state cannot process another event from the very same snapshot.'}},
        {text:'In the second record the next snapshot contains no new edges. The supervisor stays in Fault. An edge record alone cannot tell us whether the two input levels have returned low. Clearing input levels does not supply the missing order or grant a new origin.'},
      ],check:'A hardware event record with independently resolved timestamps could distinguish events that are inseparable at this sampling resolution.'},
    {
      title:"Can a later index pulse impersonate the first?",
      prompt:"A simulated search arms at a switch edge, then advances at exactly 100 mm/s. The first index lies 4.70 to 5.30 mm ahead of the switch, inclusive. Later marks repeat every 8.00 mm. If the first pulse drops out, the next must never establish home. With instantaneous event timing and acceptance strictly before timeout, which timeout values accept every valid first pulse and reject every second pulse?",
      steps:[
        {text:"Measure elapsed time from arming. At 0.100 mm per ms, the first mark arrives from 47 to 53 ms. Equality belongs to the timeout transition, so 53 ms itself would reject a valid first mark."},
        {text:"The next mark adds exactly one pitch of travel. Its earliest arrival combines that pitch with the shortest first-mark distance.",math:"t_{2,\\min}=\\frac{4.70+8.00}{0.100}=127\\ \\mathrm{ms}"},
        {text:"The timeout may equal that earliest second arrival. A setting of 80 ms lies comfortably inside the feasible interval.",math:"53\\ \\mathrm{ms}<T_{\\rm out}\\le127\\ \\mathrm{ms}"},
      ],
      check:"A 130 ms timeout could accept a second mark at 127 ms and shift the reference by 8.00 mm. A slower search or delayed timestamps would change the arrival windows and require a fresh calculation.",
    },
  ],
  practice:[
    {kind:'number',label:'Coordinate at rest',unit:'mm',value:1.7,abs:0.001,slips:[
        {value:2.3,feedback:'Increasing count moves this stage toward smaller coordinates.'},
      ],prompt:'A captured index has coordinate 2.00 mm at count 500. Signed pitch is negative 5 μm per count. The stage stops at count 560. Find the stationary coordinate.',hint:'The stored origin belongs to the event count, and the pitch has a negative sign.',
      solution:[
        {text:'The count increase of 60 produces a coordinate change of negative 300 μm.'},
        {text:'Subtract 0.300 mm from 2.000 mm to obtain 1.700 mm.'},
      ],check:'Returning to count 500 would restore the assigned coordinate of 2.00 mm.'},
    {kind:'choice',correct:1,options:[
        {text:'Latch the brief index pulse before processing timeout.',feedback:'Pulse duration does not supersede the specified priority.'},
        {text:'Enter Fault and leave the new coordinate invalid.',feedback:'This preserves the priority rule and avoids publishing an unverified reference.'},
        {text:'Latch a valid coordinate and silently clear the timeout.',feedback:'The record gives no evidence that the index arrived strictly before expiry.'},
      ],prompt:'A simulated stage is Armed. A fresh index and a timeout are reported on the same snapshot. The task specification gives timeout priority and clears validity on fault. Which result conforms?',hint:'Resolve conflicting guards before executing any ordinary transition action.',
      solution:[
        {text:'Both transition guards are true in the same snapshot. The declared ordering selects the fault path.'},
        {text:'The normal action that stores a valid coordinate must not run first. Keep the raw event record separately for diagnosis.'},
      ],check:'Changing the order of two software checks should be caught by a test containing precisely this collision.'},
    {kind:'number',label:'Post-event travel',unit:'mm',value:2.4,abs:0.002,slips:[
        {value:2,feedback:'This includes the braking phase only.'},
      ],prompt:'In an offline motion model the carriage continues at 100 mm/s for 4 ms after an event, then decelerates uniformly at 2,500 mm/s² to rest. Find the travel after the event.',hint:'Add the rectangular area during delay to the triangular braking area.',
      solution:[
        {text:'During the delay the carriage travels 0.4 mm. Deceleration then takes 0.040 s.'},
        {text:'Average braking speed is 50 mm/s, adding 2.0 mm. Total travel is 2.4 mm.'},
      ],check:'A zero-delay model would underpredict post-event travel by 0.4 mm.'},
    {kind:'number',label:'Maximum latch spread',unit:'μm',value:14,abs:0.01,slips:[
        {value:7,feedback:'That is the spread in counts before applying pitch.'},
      ],prompt:'Four same-direction reference trials produce index counts 8,004, 7,999, 8,006 and 8,001 in a common independent count frame. Pitch is 2 μm per count. Find the observed peak-to-peak position spread.',hint:'Use the largest and smallest readings, independent of trial order.',
      solution:[
        {text:'The extreme counts differ by seven.'},
        {text:'At 2 μm per count, the observed separation is 14 μm.'},
      ],check:'Four repeat readings characterize this sample only. They do not bound a future reference error.'},
  ],
  assignment:{title:'Write and challenge the reference sequence',brief:'Use Search, Armed, Referenced and Fault as defined here. A fresh index before arming is ignored unless a switch edge is simultaneous, which faults. From Armed, accept only a fresh later index strictly before 5 ms have elapsed since arming. Timeout wins at equality. Trial A has an index at 0 ms, switch at 2 and index at 6. Trial B has switch at 2 and index at 7. Trial C has both at 2. The valid index would map count 4,000 to −1.00 mm at positive 2 μm per count. The recorded stop for A is 4,080. Assume no other events.',
    deliverables:['Write a transition table with priorities, actions and reference validity.','Replay all three records and obtain the stationary coordinate only for a valid trial.','Compare A’s post-latch displacement with a nominal model of 40 mm/s through 1 ms followed by 8,000 mm/s² of constant braking. Propose a discriminating test for any mismatch.'],
    review:[
        {text:'Each record starts in Search with an invalid reference. An isolated switch edge enters Armed and starts the timeout. Only a later index before timeout latches a valid coordinate. A simultaneous first edge pair or a timeout enters Fault with the reference invalid. Search ignores A’s initial index. The switch arms at 2 ms, and the next index arrives 4 ms later, before timeout. Trial A alone reaches Referenced. B reaches the timeout boundary and C lacks a unique event order.'},
        {text:'The 80-count displacement is 0.160 mm, giving a final coordinate of negative 0.840 mm. B and C have no valid coordinate under this rule.'},
        {text:'The nominal displacement is 0.040 mm during delay plus 0.100 mm in braking, totaling 0.140 mm. The record exceeds it by 0.020 mm.'},
        {text:'An additional 0.5 ms at the same speed could explain that difference. At the stated 1 ms delay, the observed 0.160 mm would instead imply a braking distance of 0.120 mm and a constant deceleration near 6667 mm/s². Compare simulated actuation timestamps and the slope of a synchronized velocity trace to distinguish these two explanations.'},
      ]},
  readings:[
    {title:'LinuxCNC, homing sequence and coordinate references',url:'https://www.linuxcnc.org/docs/stable/html/config/ini-homing.html',lookFor:'Separate the coordinate assigned at the reference event from the final home position.'},
    {title:'University of Washington, finite state machines in embedded applications',url:'https://courses.washington.edu/mengr477/resources/StateMachine.pdf',lookFor:'Identify guards, state memory and transition actions in an embedded application.'},
    {title:'Northwestern, quadrature clock conversion',url:'https://hades.mech.northwestern.edu/index.php/NU32v2:_Using_the_LS7183_Quadrature_Clock_Converter',lookFor:'Locate the encoder signals needed to distinguish motion from a reference event.'},
  ],
} satisfies Week
