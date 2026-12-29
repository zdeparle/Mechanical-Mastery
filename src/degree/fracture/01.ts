import figures from '../figures/fracture/01'
import type {Week} from '../types'

export default {
  figures,
  id:'01', title:'Evidence, timelines and competing hypotheses',
  question:'A drive trips and a broken link is found afterward. Did an overload break the link, or did the broken link cause the trip?',
  goals:['Write a failure statement tied to an observed loss of function.','Align logs with uncertain timing and bound the true exposure.','Choose a discriminating test without destroying the evidence needed for another hypothesis.'],
  needs:['Time intervals and unit conversion','Forces and applied torque','Measurement bounds'],
  workshop:'12-02',
  sections:[
    {title:'Write what happened before explaining it',steps:[
        {text:'Start with the required function, configuration and operating state. A positioning stage must stop within 1 mm of the commanded point. A measured miss of 4.0 ± 0.2 mm exceeds that tolerance even if every part stays intact. A detached fastener is an observation. Why it detached and whether it caused the missed stop are separate questions.'},
        {text:'Use a record with one row per observation. Give the source, time basis, location, uncertainty and any processing applied. Keep original files and raw readings distinct from fitted curves and interpretations. Record changes to the assembly made after the event.'},
        {text:'Preserve the condition of mating surfaces, deposits, nearby debris and orientation. A qualified investigation establishes safe access, custody and a sequence of nondestructive observations before cleaning or sectioning. A destroyed deposit or rubbed fracture face cannot be recovered by a better stress model.'},
        {text:'Define plausible alternatives early. Include an instrument or record error when the evidence permits it. A final failure mechanism, a contributing condition and a correctable process cause can all describe different parts of one event.'},
      ]},
    {title:'Reconstruct time on a common clock',steps:[
        {text:'A time stamp can locate a sensor response rather than the physical event. Let a recorded time t include an uncertain delay d and an independently bounded clock offset e, both positive when they make the record later. Subtract each from the observed stamp.',math:String.raw`t_{\rm event}=t_{\rm record}-d-e`},
        {text:'For interval bounds, the earliest event uses the greatest delay and clock offset. If the latest possible time for A is earlier than the earliest possible time for B, the order is established under these bounds. Overlap leaves the order unresolved unless a shared error cancels.'},
        {text:'A trace recorded on the same clock as a second trace may share a constant offset. Subtract the two times before bounding independent channel delays. A drifting time base, filtering or an unsynchronized trigger needs additional accounting.'},
      ]},
    {title:'Convert service records into mechanical opportunities',steps:[
        {text:'Count the relevant physical exposure. One motor revolution, one stress cycle at a shoulder and one full carriage trip need not coincide. Use observed speed and active duration, with separate terms for stops, holds and reversals.',math:String.raw`N_{\rm rev}=\sum_i n_i\Delta t_i`},
        {text:'Here speed n is in revolutions per unit time and the duration uses the same time unit. For exposure, split the record at every reversal and use the magnitude of each segment speed in this sum. Taking the absolute value only after summing can still cancel revolutions that loaded the part. A stationary loaded dwell contributes no revolutions but can matter for creep or corrosion.'},
        {text:'Choose a test whose predicted outcomes differ among the leading explanations. An independent force trace before separation may distinguish a primary overload from a post-fracture jam. A peak measured only after the trip cannot establish which came first.'},
      ]},
  ],
  worked:[
    {title:'Correct two logged times',prompt:'A current alarm is stamped at 180 ms on a reference clock and its detection delay is 10 to 16 ms. A displacement change is stamped at 170 ms on the same clock with delay 2 to 6 ms. Can their physical order be established?',
      steps:[
        {text:'The current event lies between 180 − 16 = 164 ms and 180 − 10 = 170 ms.'},
        {text:'The displacement event lies between 170 − 6 = 164 ms and 170 − 2 = 168 ms.'},
        {text:'Subtract the corrected times. Current minus displacement can range from 164 − 168 = −4 ms to 170 − 164 = +6 ms. Both event orders fit the records. The later alarm stamp does not settle the order.'},
      ],check:'A constant offset shared by both channels would shift both intervals together and leave the ambiguity unchanged.'},
    {title:'Count stress cycles in a drive record',prompt:'A shaft carries a fixed transverse bending load while turning. It runs at 900 rpm for 20 min forward, rests under load for 10 min and runs at 600 rpm for 15 min in reverse. Estimate complete bending cycles at a surface point during the constant-speed segments.',
      steps:[
        {text:'With a fixed load direction, a material point completes one bending cycle per full revolution during each steady segment.'},
        {text:'The forward segment contributes 900(20) = 18000 cycles and the reverse segment 600(15) = 9000 cycles.'},
        {text:'Total exposure in these segments is 27000 cycles. The hold contributes time under load and no new full rotation.'},
      ],check:'The signed revolution count is only 9000. Counting that value would remove physically experienced cycles. Acceleration and reversal transients require separate records.'},
    {
      title:"Can a flat log exclude a repeated load pulse?",
      prompt:"A simulated fatigue fixture repeats every 20 ms. A proposed fault produces a 2 ms rectangular overload during each cycle at one fixed, unknown phase. A recorder samples instantaneously every 10 ms, always starting at cycle phase zero, and shows no overload. Test this explanation against the log. Would 20 samples taken 7 ms apart settle the question for a repeat run? Assume exact timing, full sensor bandwidth and the same fault.",
      steps:[
        {text:"Reduce each sampling time modulo the 20 ms period. At 10 ms intervals the recorder visits just two phases. A pulse from 3 ms up to 5 ms could be missed indefinitely.",math:"t_k\\bmod 20\\in\\{0,10\\}\\ \\mathrm{ms}"},
        {text:"Change the interval to 7 ms. A phase repeats only when 7k is a multiple of 20. Because 7 and 20 have no common divisor greater than one, the first 20 samples reach all integer phases.",math:"0,\\ 7,\\ 14,\\ 1,\\ 8,\\ 15,\\ 2,\\ \\ldots\\quad(\\mathrm{ms})"},
        {text:"The largest remaining gap is 1 ms. A 2 ms pulse with fixed phase must be sampled, even if its edges fall between integer times. A second flat record would contradict that particular persistent fault."},
      ],
      check:"Try the missed pulse directly. Counting the first sample as 1, sample 12 at 77 ms is still outside the pulse at phase 17 ms. The next at 84 ms lands at phase 4 ms, inside the pulse. An isolated past event need not repeat.",
    },
  ],
  practice:[
    {kind:'number',label:'Earliest possible event',unit:'ms',value:227,abs:0.05,slips:[
        {value:237,feedback:'Subtract both the delay and the positive clock offset. Use their upper bounds for the earliest event.'},
      ],prompt:'A recorder stamps a trip at 250 ms. Channel delay lies between 12 and 18 ms and the recorder clock runs 3 to 5 ms ahead of reference time. Find the earliest possible physical event time on the reference clock.',hint:'An early event can appear late because both the offset and the channel delay add to its stamp.',
      solution:[
        {text:'The largest combined time shift is 18 + 5 = 23 ms.'},
        {text:'Subtracting it from 250 ms gives 227 ms.'},
      ],check:'The latest possible time is 250 − 12 − 3 = 235 ms, so the answer belongs at the lower end.'},
    {kind:'choice',correct:1,options:[
        {text:'Remove it immediately and infer its original location from the cleaned metal.',feedback:'The original distribution and composition could be lost.'},
        {text:'Record the original surface and orientation before selective lab review.',feedback:'The initial record allows later observations to be interpreted against the original state.'},
        {text:'Press the mating halves together repeatedly to locate matching marks.',feedback:'Contact can damage small features and add transfer marks.'},
      ],prompt:'An investigator wants to remove a dark deposit from a suspected crack origin before the surface has been documented. Which sequence preserves the most diagnostic options?',hint:'The deposit may contain information about the environment or post-event handling.',
      solution:[
        {text:'First identify which surfaces may carry evidence of initiation, propagation or contamination.'},
        {text:'A documented examination plan can reserve material for later comparison before altering a surface.'},
      ],check:'A retained comparison sample from an unaffected region can help distinguish operating deposits from contamination.'},
    {kind:'number',label:'Loaded cycles',unit:'load cycles',value:28800,abs:0.2,slips:[
        {value:57600,feedback:'This counts the entire period as rotating duty despite a 50% active fraction.'},
      ],prompt:'A logger shows 8 h of operation. A 120 rpm indexing drum is active 50% of that time and one follower load cycle occurs per drum revolution. Estimate cycles during the logged period.',hint:'Convert active hours to minutes before multiplying by rpm.',
      solution:[
        {text:'Active time is four hours, or 240 min.'},
        {text:'At 120 cycles per minute the exposure is 28800 cycles.'},
      ],check:'Dividing by 480 elapsed minutes gives 60 cycles per elapsed minute, half the running rate.'},
    {kind:'number',label:'True event spacing',unit:'ms',value:31,abs:0.05,slips:[
        {value:39,feedback:'Channel B is delayed more, so the observed difference overstates the true spacing.'},
      ],prompt:'Channel B records an event 35 ms after channel A. Both use the same constant clock offset. Delays are exactly 10 ms for B and 6 ms for A. Find true B time minus true A time.',hint:'Subtract each delay before taking the difference. Keep the shared clock term in both expressions until it cancels.',
      solution:[
        {text:'The measured spacing equals the true spacing plus 10 − 6 = 4 ms.'},
        {text:'The true spacing is 35 − 4 = 31 ms.'},
      ],check:'Advancing both corrected times by an arbitrary common shift leaves the difference unchanged.'},
  ],
  assignment:{title:'Reconstruct a disputed jam',brief:'An indexer misses a position during a reversal. A controller logs a current threshold at 3.240 s with 6 to 12 ms detection delay. An independent camera reports visible decoupling at 3.245 s with 9 to 18 ms processing delay. Its clock is 2 to 4 ms ahead of the controller. A disassembled coupling has a fractured pin. Production records show 18 days at 6 operating hours per day, 15 complete index cycles per minute and two load reversals per cycle. The event data and exposure are illustrative.',
    deliverables:['Build an interval timeline on the controller clock. Explain whether observed order proves a cause.','Calculate the number of index cycles and reversals. List two additional records needed to estimate pin stress.','Present competing jam-first and damage-first hypotheses, one predicted observation for each and a way to preserve discriminating evidence.'],
    review:[
        {text:'The current event is between 3.228 and 3.234 s. The decoupling lies between 3.223 and 3.234 s. Decoupling minus current threshold can range from −11 to +6 ms. Either order is possible even after correcting both clocks. Visible decoupling may lag initiation of a crack by much longer than these intervals.'},
        {text:'There are 97200 complete index cycles and 194400 reversals. Pin area, actual transmitted force, joint geometry, contact and dynamic amplification are candidates for missing stress information.'},
        {text:'A jam-first scenario predicts a rise in transmitted load before separation. A damage-first scenario allows prior crack growth and a current rise when detached parts obstruct the mechanism. Neither is settled by one threshold alarm.'},
        {text:'Preserve the fracture faces and neighboring parts with orientation records. Seek original synchronized force and position data. Record evidence that could weaken either explanation before assigning a corrective action.'},
      ]},
  readings:[
    {title:'US Department of Energy, accident investigation handbook, volume 1',url:'https://www.energy.gov/sites/default/files/2026-04/DOE-HDBK-1208-2012_VOL1.pdf',lookFor:'Follow how evidence is collected, documented and kept distinct from interpretation.'},
    {title:'US Department of Energy, root cause analysis guidance',url:'https://www.energy.gov/sites/default/files/2026-04/DOE-NE-STD-1004-92.pdf',lookFor:'Distinguish the observed event, contributing conditions and a corrective cause.'},
    {title:'NTSB Materials Laboratory factual report 25-001',url:'https://data.ntsb.gov/Docket/Document/docBLOB?FileExtension=pdf&FileName=Materials+Laboratory+Factual+Report+25-001+%28ERA24LA333%29-Rel.pdf&ID=18333347',lookFor:'Compare the documented part positions with the laboratory observations used to interpret the surfaces.'},
  ],
} satisfies Week
