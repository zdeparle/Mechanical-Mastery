import figures from '../figures/mechatronics/13'
import type {Week} from '../types'

export default {
  figures,
  id:'13', title:'Fault diagnosis from synchronized records',
  question:'Two position channels disagree. Which failures can the diagnostic actually isolate?',
  goals:['Construct a comparison residual in a shared coordinate and time frame.','Set an explicit threshold and persistence rule with a missing-data branch.','Distinguish a detected inconsistency from an identified failed component.'],
  needs:['Signed error bounds','Synchronized measurements','Finite state transitions'],
  workshop:'04-04',
  onPaper: {
    after:"Ask what each monitor can miss",
    title:"Can three scales isolate a bad channel?",
    ask:"Three simultaneous readings of the same stationary slide are A = 1002, B = 1011 and C = 1018 μm in one calibrated coordinate system. A healthy scale has an inclusive absolute error bound of 4 μm. At most one scale may violate it. Can you identify the reading outside its bound? Would the answer change if A read 1003 μm instead?",
    steps:[
      {text:"A pair of healthy readings must have a common possible true position. Write the intervals in μm before choosing a pair.",
        math:"\\begin{aligned}I_A&=[998,1006]\\\\I_B&=[1007,1015]\\\\I_C&=[1014,1022]\\end{aligned}"},
      {text:"A is disjoint from each other interval. B and C have a common interval. Because at least two scales are healthy, A must be outside its error bound.",
        math:"I_B\\cap I_C=[1014,1015]\\ \\mathrm{\\mu m}"},
      {text:"After the change, A and B can both be healthy at 1007 μm. B and C remain compatible near 1014 μm. The readings still establish a mismatch, but either A or C could now be at fault."},
    ],
    verify:"At 1007 μm the revised signed reading errors are −4, +4 and +11 μm. At 1014 μm they are −11, −3 and +4 μm. Both explanations meet the one-fault assumption.",
  },
  sections:[
    {title:'Build a residual from independent evidence',steps:[
        {text:'A residual is an observed quantity minus its model prediction. Convert motor counts into an estimated carriage position xₘ. Compare this with a load-side reading xₗ after transforming both to the same origin and direction. Define residual as load reading minus motor estimate.'},
        {text:'For healthy operation, suppose calibrated absolute error bounds are Eₗ and Eₘ and transmission discrepancy is bounded by B. If the readings differ in acquisition time by at most Δt and speed is bounded by V, add the possible intervening motion.',math:String.raw`r=x_l-x_m,\qquad |r|\le E_l+E_m+B+V|\Delta t|`},
        {text:'This is a conservative screen with explicit assumptions. A violation rejects the joint model of sensors, mechanics and timing. It does not say which assumption failed. Common movement of both references can keep the residual small while the actual load misses its target.'},
      ]},
    {title:'Keep value, validity and time separate',steps:[
        {text:'Define an observation as valid only when both channels are fresh, use a coherent reference and carry no relevant diagnostic fault. An invalid reading cannot be substituted with zero residual. Mark the comparison unavailable and follow a separate validity response.'},
        {text:'For a supplied simulation, require three consecutive valid residuals strictly above a threshold in magnitude to latch a mismatch. An in-band sample resets the run count. A missing sample interrupts the run and raises a data-quality flag. Keep both the first threshold crossing and the later confirmation time.'},
        {text:'With period T and uninterrupted valid sampling, a persistent excursion beginning at arbitrary phase can take up to 3T to confirm. Repeated gaps can postpone confirmation indefinitely even while a separate data-quality flag is active. Extra processing and communication delays remain. A shorter excursion may never be confirmed.'},
      ]},
    {title:'Ask what each monitor can miss',steps:[
        {text:'A watchdog timer can detect missing service by a software task. If an unrelated periodic interrupt keeps servicing it while the control state stops changing, the watchdog may stay quiet. A progress check should refer to a completed valid sequence of operations.'},
        {text:'For an unchanged encoder value, consider both rest and lost feedback. Compare time stamps, command, current, independent load motion and any saturation indicators. A large current with no measured motion could be a hold, an obstruction, static friction or a broken observation path.'},
        {text:'Use controlled simulated fault injections to separate hypotheses. A forced bias, frozen value and frozen timestamp challenge different checks. Confirm that a genuine stationary hold does not generate a motion fault without a commanded motion or other contrary evidence.'},
      ]},
    {title:'Can direction changes distinguish a clock error from a zero shift?',steps:[
      {text:'In a simulated constant-speed test the load reading follows the motor reading by an unknown fixed delay d. Model the load-minus-motor residual as one constant bias b plus motion during that delay. Speeds +50 and −50 mm/s give residuals +17 and +5 μm. Assume no mechanical difference between approaches.'},
      {text:'Use micrometers and milliseconds. Reversing speed reverses the timing term. Taking the mean isolates the fixed bias and subtracting isolates the delay.',
        math:'r=b+vd,\\qquad b=(17+5)/2=11\\ \\mathrm{\\mu m},\\quad d=(17-5)/100=0.12\\ \\mathrm{ms}'},
      {text:'Each measured residual has a hard bound of ±1 μm. Predict the residual at +100 mm/s directly from the original pair so their shared influence is counted correctly.',
        math:'r(100)=1.5r(50)-0.5r(-50)=23\\pm2\\ \\mathrm{\\mu m}'},
      {text:'A withheld +31 ± 1 μm reading cannot fit. Test speed-dependent timing and directional mechanics separately. The disagreement alone cannot select the cause.'}
    ]},
  ],
  worked:[
    {title:'An apparent discrepancy due to sample skew',prompt:'A motor estimate of 20.000 mm precedes a load reading of 20.065 mm by 0.40 ms. Absolute speed is bounded by 100 mm/s. Combined sensor and transmission bounds total 30 μm. Does the discrepancy alone violate the healthy model?',
      steps:[
        {text:'The signed residual is positive 65 μm. Between observations the stage could travel as much as 40 μm.'},
        {text:'Adding 30 μm of static allowance gives a 70 μm comparison bound. This pair is compatible with the healthy model.'},
        {text:'If the same residual persisted with measured skew no larger than 0.10 ms at the same speed bound, the allowed total would fall to 40 μm and the residual would violate it.'},
      ],check:'A residual inside the bound leaves healthy operation possible. An equal bias in both estimates remains invisible to the comparison.'},
    {title:'A missing sample breaks persistence',prompt:'Samples arrive at integer milliseconds starting at zero. Residuals in μm are 18, 26, 28, missing, 32, 30, 31. The threshold is 25 μm and the three-sample rule applies. Find the data-quality and mismatch event times.',
      steps:[
        {text:'The samples at 1 and 2 ms form a two-sample excursion. The missing value cannot confirm the third observation.'},
        {text:'Predict the first quality flag and confirmed mismatch times.',program:{source:String.raw`run = 0
bad, latch = None, None
for t,x in enumerate([18,26,28,None,32,30,31]):
    if x is None:
        bad, run = t, 0
        continue
    run = run+1 if abs(x)>25 else 0
    if run == 3 and latch is None:
        latch = t
print(bad, latch)`,output:'3 6',explain:'The missing sample flags a data problem immediately. The later three valid violations generate the independent mismatch event.'}},
        {text:'The missing pair is flagged at 3 ms. A fresh run from 4 to 6 ms then confirms mismatch at 6 ms.'},
      ],check:'A stale-value substitution at 3 ms could have created false confirmation using a measurement that never occurred.'},
    {
      title:"Which probe can be trusted when three disagree?",
      prompt:"Three synchronized probes measure the same signed tool error. A reads +12 μm, B reads +20 μm and C reads +31 μm. Healthy error bounds are ±5, ±5 and ±8 μm respectively. At most one probe may be faulty, with arbitrary output. Which probes must be healthy? Can the record certify a ±22 μm tool tolerance?",
      steps:[
        {text:"Convert each reading into the interval of possible true errors if that probe is healthy.",math:"A=[7,17],\\quad B=[15,25],\\quad C=[23,39]\\qquad(\\mathrm{\\mu m})"},
        {text:"A and C have disjoint intervals. One of those two must be faulty. Since the model allows at most one fault, B must be healthy. Both candidate healthy pairs include B."},
        {text:"Intersect within each pair, then keep both possibilities. The tool may be inside or outside tolerance.",math:"(A\\cap B)\\cup(B\\cap C)=[15,17]\\cup[23,25]\\qquad(\\mathrm{\\mu m})"},
      ],
      check:"A true error of 16 μm fits A and B. An error of 24 μm fits B and C. The median reading of 20 μm fits neither pair as an exact tool error, even though the probe reporting it is healthy.",
    },
  ],
  practice:[
    {kind:'number',label:'Comparison threshold',unit:'μm',value:42,abs:0.01,slips:[
        {value:22,feedback:'This omits motion during asynchronous acquisition.'},
      ],prompt:'The load and motor sensors have separate absolute bounds of 5 and 7 μm. Mechanical deviation is bounded by 10 μm. Speed is bounded by 80 mm/s and actual time skew by 0.25 ms. Find the combined deterministic threshold.',hint:'Convert the speed and the skew into a displacement before combining the terms.',
      solution:[
        {text:'The possible travel is 80 μm per millisecond times 0.25 ms, or 20 μm.'},
        {text:'The three static contributions add another 22 μm, giving 42 μm total.'},
      ],check:'Time-aligned samples would reduce this particular bound to 22 μm if all static assumptions held.'},
    {kind:'choice',correct:0,options:[
        {text:'The shift can vanish from the difference.',feedback:'Agreement relative to the moved fixture leaves the camera-relative displacement unknown.'},
        {text:'The shift doubles in the residual.',feedback:'The residual subtracts readings with the same signed offset.'},
        {text:'Agreement proves accurate camera-relative placement.',feedback:'Both sensors can be internally consistent in the wrong frame.'},
      ],prompt:'An encoder channel and an independent load probe agree throughout a move. Both use an origin derived from a fixture that shifted relative to the camera. What can the comparison detect about this common shift?',hint:'Subtract two readings carrying the same additive reference error.',
      solution:[
        {text:'A common addition to both sensor coordinates cancels in their difference.'},
        {text:'A separate reference artifact tied directly to the camera can expose this failure. Include such a check in a separate acceptance trial.'},
      ],check:'Injecting an equal simulated bias into both channels should preserve the residual while changing each coordinate.'},
    {kind:'number',label:'Confirmation time',unit:'ms',value:10,abs:0.01,slips:[
        {value:6,feedback:'At 6 ms the new run contains just one violation. The earlier 20 μm observation reset it. A latch needs two more consecutive violations.'},
      ],prompt:'At times 0, 2, 4, 6, 8 and 10 ms, valid residual magnitudes are 20, 21, 20, 22, 24 and 23 μm. The latch requires three consecutive magnitudes strictly greater than 20 μm. At which time is the latch first set?',hint:'Equality resets this specified run because the comparison is strict.',
      solution:[
        {text:'The 21 μm observation at 2 ms is followed by equality at 4 ms, which clears the run.'},
        {text:'The samples at 6, 8 and 10 ms all exceed 20 μm. Confirmation occurs at 10 ms.'},
      ],check:'The excursion begins in the record at 6 ms but confirmation needs two additional sample intervals.'},
    {kind:'number',label:'Minimum unexplained discrepancy',unit:'μm',value:12,abs:0.02,slips:[
        {value:57,feedback:'That difference has not yet allowed for travel between measurements.'},
      ],prompt:'Two readings differ by 82 μm in magnitude. Static discrepancies are bounded by 25 μm. Speed is at most 150 mm/s and time skew at most 0.30 ms. What minimum magnitude remains beyond the stated allowances?',hint:'Give each healthy contribution its largest possible value in the observed direction.',
      solution:[
        {text:'Skew permits up to 45 μm of travel, and static discrepancy permits 25 μm.'},
        {text:'At most 70 μm is explained, leaving a 12 μm shortfall under the stated healthy model.'},
      ],check:'The excess cannot be assigned uniquely to a particular sensor or a single mechanical fault.'},
  ],
  assignment:{title:'Diagnose a late mismatch from the log',brief:'At 1 ms intervals from zero the load-minus-motor residuals in μm are 6, 33, 37, 35, missing, 41, 45, 40. Maximum acquisition skew in ms at valid samples is respectively 0.05, 0.20, 0.25, 0.20, then 0.05, 0.05 and 0.05 after the gap. Use a 100 mm/s speed bound, 15 μm combined static allowance and three consecutive strict threshold violations. A gap resets the count and raises a separate flag. Repeating the final interval under verified stationary conditions gives 29, 31, 30 μm with synchronized channels and unchanged static allowance.',
    deliverables:['Compute a separate healthy bound and decision for every valid sample.','Record the first data-quality event and the first confirmed mismatch. Evaluate the stationary repeat.','Propose two distinct causes that remain possible and a simulated injection or independent measurement to distinguish them.'],
    review:[
        {text:'The first four thresholds are 20, 35, 40 and 35 μm. None is exceeded. At 3 ms the residual equals the threshold exactly.'},
        {text:'Missing data at 4 ms raises its own event. Each subsequent threshold is 20 μm. The residuals at 5, 6 and 7 ms confirm a mismatch at 7 ms.'},
        {text:'Start the separate stationary replay with a cleared latch and run count. Its zero-skew threshold is 15 μm. All three residuals exceed it, so the third confirms a new mismatch. This challenges a pure skew explanation.'},
        {text:'A sensor zero shift and a physical displacement between the two reference points could both persist at rest. Compare with an independent fixture reference and inject separate timing and offset errors to verify the diagnostic responses.'},
      ]},
  readings:[
    {title:'NASA, fault protection practices',url:'https://extapps.ksc.nasa.gov/reliability/Documents/Preferred_Practices/1243.pdf',lookFor:'Identify the separate roles of detection, confirmation and response in a fault monitor.'},
    {title:'Microchip, watchdog timer reset',url:'https://developerhelp.microchip.com/xwiki/bin/view/products/mcu-mpu/8bit-pic/reset-options/watchdog-timer-reset/',lookFor:'Check which event services a watchdog and what behavior can leave the timer uninformative.'},
    {title:'NIST, precision timing for distributed measurements',url:'https://www.nist.gov/programs-projects/precision-timing-smart-grid-systems',lookFor:'Inspect how timestamp uncertainty enters comparison of observations from different devices.'},
  ],
} satisfies Week
