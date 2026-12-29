import figures from '../figures/mechatronics/02'
import {discrete} from '../discrete'
import type {Week} from '../types'

export default {
  figures,
  id:'02', title:'Timers, interrupts and digital inputs',
  question:'An input changes before the control deadline. Why does the firmware sometimes respond one cycle late?',
  goals:['Map a peripheral clock through a prescaler and inclusive timer limit.','Compute a worst-case completion time including blocking and preemption.','Replay a debounced input and bound the delay to recognition.'],
  needs:['Frequency and period','Integer division and remainder','Binary input states'],
  workshop:'01-01',
  sections:[
    {title:'Count clock intervals, including zero',steps:[
        {text:'A peripheral timer increments at a clock frequency divided by a prescale factor P. Specify which clock feeds it. A processor may execute instructions at a different rate from its peripheral bus.'},
        {text:'Use an ideal up-counter that visits every integer from zero through register value R and resets on the next tick. Each period therefore contains R plus one ticks. Real hardware may instead compare on a different edge, so the counting convention belongs in the calculation.',math:String.raw`T_{\rm tick}=P/f_{\rm clk},\qquad T_{\rm event}=(R+1)P/f_{\rm clk}`},
        {text:'A free-running w-bit unsigned timer returns to zero after 2 to the power w ticks. For a known elapsed interval shorter than one complete wrap, subtract the readings modulo the counter range. Without that interval bound an unseen whole wrap is possible.'},
      ]},
    {title:'Account for the time after the interrupt',steps:[
        {text:'A hardware event can latch a time even while the processor is busy. An interrupt requests service. A masked interval or higher-priority handler may delay the first instruction. A captured time and a software read of the current timer therefore answer different questions.'},
        {text:'Bound the response of a simple job from release to completion by adding its own worst-case execution, blocking from an indivisible section and every permitted higher-priority interruption. Include context overhead within the given terms.',math:String.raw`R_{\rm job}\le B+C+\sum_i N_i C_i`},
        {text:'For periodic interference the number of arrivals may depend on this very response time. As a simple example with no prior work pending, suppose blocking and execution total 92 μs. One higher-priority task can arrive at release and every 100 μs thereafter, taking 12 μs each time. One arrival raises the bound to 104 μs and admits another arrival. Two give 116 μs, which finishes before a third can arrive. Average utilization below 100 percent alone cannot establish a short deadline.'},
      ]},
    {title:'Qualify a sampled switch',steps:[
        {text:'A bouncing switch can alternate between logic levels before settling. In a simple digital filter, increment a run count for each asserted sample and reset it on any deassertion. Declare the level qualified on the Nth consecutive asserted sample.'},
        {text:'If a clean transition arrives just before sampling, the Nth asserted sample occurs roughly N minus one intervals later. Just after sampling it can take almost N full intervals. A narrow pulse may never qualify.',math:String.raw`(N-1)T_s\le t_{\rm qualify}-t_{\rm edge}\le NT_s`},
        {text:'This bound starts at a clean edge with the run counter at zero, regular samples and no further processing delay. If bounce has already produced consecutive high samples, the qualifier could assert sooner after the last physical edge. Input synchronization, bounce and a delayed task can each add time. Record raw and qualified states separately for diagnosis.'},
      ]},
    {title:'Can one qualifier reject short pulses and report in time?',steps:[
      {text:'A simulated input starts low with zero qualifying samples. Each sampling interval lies between 0.47 and 0.53 ms. Reject every isolated high pulse lasting at most 1.25 ms. Report a persistent high within 2.28 ms of its edge, including up to 0.18 ms after the qualifying sample.'},
      {text:'The shortest span containing N sample instants uses the minimum interval. Assume even an edge at a sample could count as high. To exclude every short pulse, make that span longer than the pulse.',
        math:'(N-1)(0.47)>1.25\\ \\Rightarrow\\ N\\ge4'},
      {text:'The longest recognition time includes waiting for the first high sample. At N = 4 the upper delay is 4(0.53) + 0.18 = 2.30 ms. A high starting just after a sample could miss the deadline.',
        math:'T_{\\max}\\le\\frac{2.28-0.18}{4}=0.525\\ \\mathrm{ms}'},
      {text:'A tighter maximum interval of 0.525 ms works if the minimum stays at 0.47 ms. Dropping to three samples would let some short pulses through.'}
    ]},
  ],
  worked:[
    {title:'The register is one count short of the period',prompt:'A 48 MHz peripheral clock is divided by 8. A timer includes zero and its upper register value on every cycle. Find that value for a 500 μs period and test whether it fits a 12-bit register.',
      steps:[
        {text:'The counter increments at 6 MHz, or six times per microsecond. A 500 μs interval therefore requires 3,000 ticks.'},
        {text:'The inclusive sequence runs from zero through 2,999. A 12-bit maximum of 4,095 permits it.'},
        {text:'Loading 3,000 instead would add one tick, about 0.167 μs, to every interval. That timing error accumulates against an independent reference clock.'},
      ],check:'Two intended periods contain 6,000 ticks, exactly one millisecond at the divided clock rate.'},
    {title:'Replay a contact trace',prompt:'At 1 ms intervals from time zero, the raw states are 0, 1, 0, 1, 1, 1, 1. A qualifier begins at zero and requires three consecutive highs. When does its first assertion occur?',
      steps:[
        {text:'The isolated high at 1 ms leaves no credit after the low at 2 ms. A new run begins at 3 ms.'},
        {text:'Predict the first qualifying sample time. The simulated input is a recorded sequence, independent of interrupt service order.',program:{source:String.raw`run = 0
for t, level in enumerate([0, 1, 0, 1, 1, 1, 1]):
    run = run + 1 if level else 0
    if run == 3:
        print(t)
        break`,output:'5',explain:'The reset at sample two discards the isolated high. Index five corresponds to 5 ms because sampling began at zero.'}},
        {text:'The count reaches three at 5 ms. That is two sampling intervals after the first high of the final run.'},
      ],check:'The physical transition could have happened between samples. Its exact time is absent from this trace.'},
    {
      title:"How many interrupts can delay one latch?",
      prompt:"A timer requests a simulated latch update at time zero. Interrupts are masked for the first 19 μs, then the update needs 65 μs of processor time. A higher-priority handler takes 12 μs per release at times 0, 50, 100 μs and so on. Its releases queue while masked and preempt the update immediately when possible. Ignore all other costs. Does the latch complete within 115 μs?",
      steps:[
        {text:"Without preemption the completion time would be 84 μs. That window already contains two higher-priority releases, including the queued one at time zero."},
        {text:"Count every release strictly before the candidate finish. Adding the interference can extend the window far enough to admit another release.",math:"R_{j+1}=84+12\\left\\lceil R_j/50\\right\\rceil\\quad(\\mathrm{\\mu s}),\\qquad84\\to108\\to120\\to120"},
        {text:"The release at 100 μs falls inside the extended window. All three handlers run before the latch finishes at 120 μs, missing the deadline by 5 μs."},
      ],
      check:"Trace the processor directly. The latch runs from 31 to 50 μs and from 62 to 100 μs, a total of 57 μs. Its remaining 8 μs start at 112 μs. Even a lightly loaded processor can miss a short deadline.",
    },
  ],
  practice:[
    discrete({kind:'number',label:'Upper timer register',unit:'',value:999,abs:0.01,slips:[
        {value:1000,feedback:'Zero consumes one tick in the stated counter sequence.'},
      ],prompt:'A peripheral clock of 16 MHz passes through a divider of 16. A counter visits zero through R inclusively. Find R for a 1 ms control period.',hint:'Find the number of ticks first, then convert count length to the last value.',
      solution:[
        {text:'The divided clock is 1 MHz. One millisecond contains 1,000 ticks.'},
        {text:'An inclusive sequence of this length ends at 999.'},
      ],check:'The resulting event frequency is 1,000 Hz.'},{count:['code','register value','TOP']}),
    {kind:'number',unitWords:'v1',label:'Elapsed time',unit:'μs',value:86,abs:0.05,slips:[
        {value:85,feedback:'The transition from 65,535 to zero consumes a tick as well.'},
      ],prompt:'A free-running 16-bit unsigned timer ticks once per microsecond. It reads 65,500 at event A and 50 at a later event B. The interval is less than one full wrap. How long elapsed?',hint:'A 16-bit counter has 65,536 distinct values.',
      solution:[
        {text:'It takes 36 increments to reach zero from 65,500.'},
        {text:'Another 50 increments reach 50, so 86 μs elapsed.'},
      ],check:'Adding 86 to the earlier value and taking the remainder modulo 65,536 recovers 50.'},
    {kind:'choice',correct:2,options:[
        {text:'The current timer read at the end of the handler.',feedback:'This includes variable delay after the event.'},
        {text:'The nominal start of the next control period.',feedback:'The sensor can change anywhere in the period.'},
        {text:'The timer value captured on the edge.',feedback:'The capture event uses the hardware clock at the edge, subject to its timing uncertainty. A variable delay shifts the later software read.'},
      ],prompt:'A capture peripheral latches a timer value when a sensor edge arrives. Software later reads the current timer after a variable blocking delay. Which value best represents the edge time if the capture did not overflow or get overwritten?',hint:'Identify which operation is directly triggered by the physical event.',
      solution:[
        {text:'The edge causes the peripheral to copy the clock value into a capture register.'},
        {text:'An interrupt merely announces that new data is available. Delayed service affects age at use but need not change the recorded event time.'},
      ],check:'A capture overrun would invalidate the correspondence and requires a separate status check.'},
    {kind:'number',label:'Worst-case completion time',unit:'μs',value:143,abs:0.05,slips:[
        {value:125,feedback:'Two higher-priority arrivals are allowed within the interval.'},
      ],prompt:'One released control job executes for at most 90 μs. It may be blocked for 17 μs and interrupted by at most two 18 μs handlers. Include all overhead in those terms. What completion-time bound follows if all maxima can coincide?',hint:'Add the work that can occur between job release and its completion.',
      solution:[
        {text:'The two handlers can consume 36 μs in addition to the 17 μs block.'},
        {text:'Adding the job’s own 90 μs gives a bound of 143 μs.'},
      ],check:'A 150 μs deadline leaves just 7 μs for any omitted delay under this model.'},
  ],
  assignment:{title:'Audit an interrupt budget against an input deadline',brief:'A 24 MHz clock with prescale 12 drives an inclusive timer for 0.5 ms sampling. A stable high requires four consecutive samples. Input sampling occurs at scheduled hardware instants. After each sample, a job needs at most 170 μs of CPU time plus a possible 45 μs block and up to two 30 μs interruptions. A report is available at job completion. The edge-to-report requirement is at most 2.20 ms. Ignore synchronization delay and assume a clean edge.',
    deliverables:['Select the timer register and bound job completion relative to the sample.','Bound recognition and reporting time for arbitrary edge phase and evaluate both the local period and end-to-end deadline.','Compare reducing qualification to three samples with retaining four and shortening the sample period to 0.45 ms. State the test needed before changing the filter.'],
    review:[
        {text:'At 2 MHz a 500 μs period needs 1,000 ticks and register 999. The worst job completes within 275 μs, before the next release.'},
        {text:'Four stable samples may consume up to 2 ms before the final job begins. The 2.275 ms report bound exceeds the requirement by 0.075 ms. For an edge 0.010 ms after sampling, four highs arrive 0.490, 0.990, 1.490 and 1.990 ms later. If the last job takes 0.275 ms, the report arrives after 2.265 ms. Timely individual jobs alone are insufficient.'},
        {text:'Three samples at the original period give 1.775 ms. Four at 0.45 ms give 2.075 ms and require register 899. Check that the interference bound remains valid at the higher rate.'},
        {text:'Replay recorded bounce and narrow pulses at different phases. Either revision changes which disturbances can masquerade as a valid input.'},
      ]},
  readings:[
    {title:'Northwestern, timer operation and prescaling',url:'https://hades.mech.northwestern.edu/index.php/NU32%3A_Counters_and_Timers',lookFor:'Check the distinction between peripheral clock, prescale and counter period.'},
    {title:'Microchip, PICDEM Lab switch debouncing exercise',url:'https://ww1.microchip.com/downloads/aemDocuments/documents/OTH/ProductDocuments/UserGuides/40001369C.pdf',lookFor:'Identify the repeated samples used to reject a transient switch level.'},
    {title:'MIT 2.737, real-time control of an RC filter',url:'https://ocw.mit.edu/courses/2-737-mechatronics-fall-2014/resources/mit2_737f14_lab1/',lookFor:'Find where a real-time loop samples a plant and when its output becomes available.'},
  ],
} satisfies Week
