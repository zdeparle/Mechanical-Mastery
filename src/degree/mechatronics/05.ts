import figures from '../figures/mechatronics/05'
import type {Week} from '../types'

export default {
  figures,
  id:'05', title:'Data links, sample age and synchronization',
  question:'A controller receives one complete position packet every millisecond. How fresh is the position it acts on?',
  goals:['Calculate a serial packet’s duration and throughput under explicit framing.','Use synchronized clocks and offset bounds to estimate measurement age.','Compare queue policies when a producer briefly outruns a consumer.'],
  needs:['Bits, bytes and rates','Clock offset and fractional drift','Displacement from speed and elapsed time'],
  workshop:'10-02',
  onPaper: {
    after:"Count the bits actually transmitted",
    title:"How short must the background frames be?",
    ask:"What is the largest background payload per frame that protects this position deadline? On a 1 Mbit/s line each byte takes 10 bits. Every 1 ms a 12-byte position frame is ready at acquisition. It has priority but cannot interrupt a frame in progress. The controller uses it 60 μs after receipt. Maximum sample age is 350 μs. Background traffic sends 360 payload bytes every 5 ms, with two extra bytes per frame. Assume arbitrary phase, no idle gaps when queued and no other traffic. Check mean capacity too.",
    steps:[
      {text:"A position frame takes 120 μs. Whatever remains of the age budget can be spent waiting for one background frame.",
        math:"t_{\\rm block}\\le350-60-120=170\\ \\mathrm{\\mu s}"},
      {text:"At 10 μs per byte, a whole blocking frame may contain 17 bytes. Reserve the two overhead bytes. With this limit each position update finishes well before the next one arrives.",
        math:"B_{\\rm payload}\\le17-2=15\\ \\text{bytes}"},
      {text:"Fill frames to that limit. In 5 ms there are 24 background frames and five position frames. Their total fits in the 500 available byte times.",
        math:"U=\\frac{24(17)+5(12)}{500}=0.936"},
    ],
    verify:"With 16 payload bytes a background frame occupies 180 μs. A position sample arriving 1 μs after that frame starts reaches use at age 359 μs. Even ample average capacity would not prevent that miss.",
  },
  sections:[
    {title:'Count the bits actually transmitted',steps:[
        {text:'A universal asynchronous receiver and transmitter, or UART, can send each data byte with one start bit, eight data bits, no parity and one stop bit. This framing is often called 8N1. At one bit per symbol, each byte occupies ten symbol intervals.'},
        {text:'Count the entire frame, including headers, sequence, time, payload and any check bytes. If the line is idle between bytes or another packet occupies it first, add those intervals separately.',math:String.raw`t_{\rm wire}=10B/f_{\rm baud},\qquad U=f_{\rm packet}t_{\rm wire}`},
        {text:'A long-run utilization above one cannot fit on a single such channel. Even below one a long low-priority transaction can block a short message. Include the longest allowed wait in a deadline argument.'},
      ]},
    {title:'Start the age clock at acquisition',steps:[
        {text:'Mark the time of the physical sample, then the start and end of transmission, the consumer read and the command update. Latency is an elapsed interval between defined events. The age at use includes every interval since the sample was acquired.'},
        {text:'Two clocks may use different origins. Define δ as receiver time minus source time at the same instant. A positive δ means the receiver clock is ahead. Translate the sample time to the receiver’s clock before subtracting it from the use time.',math:String.raw`a=t_{\rm use,R}-(t_{\rm sample,S}+\delta)`},
        {text:'An offset estimate with a bounded residual adds uncertainty to the computed age. A relative rate error ρ can add at most ρ times the time since synchronization under a constant rate bound. Bound the relative drift of both clocks together.'},
      ]},
    {title:'How much synchronization time does one age check allow?',steps:[
      {text:'At synchronization, receiver time minus source time lies between +50 and +70 μs. Its subsequent change is bounded by 50 μs per elapsed source second. The receiver use timestamp minus the uncorrected source acquisition timestamp is 980 μs. Require age at use at most 1000 μs in receiver time.'},
      {text:'Translate acquisition into receiver time using the offset at acquisition. For a sample captured 2.00 s after synchronization, the offset can have either sign.',
        math:'50-100\\le\\delta\\le70+100,\\qquad a=980-\\delta\\quad(\\mathrm{\\mu s})'},
      {text:'The possible ages span 810 to 1030 μs. A receiver running behind at acquisition makes the sample older. For the same raw timestamp gap, constrain the synchronization interval t in seconds.',
        math:'980-(50-50t)\\le1000\\ \\Rightarrow\\ t\\le1.40\\ \\mathrm s'},
      {text:'This bound relies on the stated clock model and timestamp gap. A longer queue changes the gap and consumes the same age allowance.'}
    ]},
    {title:'Decide what to do with old messages',steps:[
        {text:'A queue that preserves every item can be essential for an event history. For absolute stage position a newer valid observation can supersede older ones. If messages carry position increments instead, dropping one changes every future integrated position.'},
        {text:'Use a sequence number to detect missing or reordered messages. A sequence gap alone cannot establish the actual delay. A valid check field can detect some transmission errors while a perfectly received message may already be too old.'},
        {text:'When a reading expires, mark the feedback unavailable and enter a specified response in the simulated controller. Preserve the old reading with its timestamp in the diagnostic record. Replacing its timestamp at reception conceals the failure.'},
      ]},
  ],
  worked:[
    {title:'The brief message that saturates a line',prompt:'A position source produces 12-byte packets at 1 kHz. The line uses 115,200 baud, 8N1 and one bit per symbol. Transmission is continuous with no added gaps. Can every packet arrive before the next is generated?',
      steps:[
        {text:'With 8N1 each byte needs a start bit, eight data bits and one stop bit. The 12-byte packet occupies 120 line bits. Its wire time is about 1.042 ms, already longer than the 1 ms generation interval.'},
        {text:'The generation demand is 120,000 bits per second. A fully occupied line carries at most 960 complete packets per second in the long-run average.'},
        {text:'The backlog grows by about 40 packets each second until some queue overflows or production is limited.'},
      ],check:'Counting only eight payload bits per byte predicts 96,000 bits per second and would miss the overload entirely.'},
    {title:'Waiting in a full history',prompt:'Three complete absolute-position packets are available at receiver time 10.0 ms. In the same clock their acquisition times were 6.1, 7.1 and 8.1 ms. A consumer uses one immediately. The allowed age is at most 2.0 ms.',
      steps:[
        {text:'Compare choosing the oldest packet with choosing the latest valid one. Preserve all three separately for logging.'},
        {text:'Predict the two decisions in packet order using integer microseconds.',program:{source:String.raw`samples = [6100, 7100, 8100]
valid = [0 <= 10000-t <= 2000 for t in samples]
print(valid[0], valid[-1])`,output:'False True',explain:'The comparison uses acquisition time. The oldest packet has already expired despite being readable now.'}},
        {text:'The three ages are 3.9, 2.9 and 1.9 ms. Only the most recent packet meets the 2.0 ms rule at this instant. Its remaining allowance to actual use is 0.1 ms.'},
      ],check:'If 0.2 ms elapses before the actual command takes effect, even the newest sample is 2.1 ms old at that later decision point.'},
    {
      title:"How old could a message be on an unequal return path?",
      prompt:"Two clocks run at the same rate. A receiver sends a timing request at 10.000 ms on its clock. The sensor records arrival at 9.850 ms and replies at 10.000 ms on its clock. The receiver sees the reply at 10.550 ms. Each one-way delay can independently range from 0.100 to 0.350 ms. A later sample stamped 12.000 ms by the sensor is buffered until 13.200 ms on the receiver clock. Does the record guarantee an age of at most 0.900 ms at use?",
      steps:[
        {text:"Let δ be receiver time minus sensor time at the same instant. Convert both sensor events to the receiver clock. The outbound and return delays are then known functions of δ in ms.",math:"d_1=\\delta-0.150,\\qquad d_2=0.550-\\delta"},
        {text:"Apply the delay limits separately. The first trip allows 0.250 to 0.500 ms of offset. The second allows 0.200 to 0.450 ms. Keep their intersection."},
        {text:"The smallest offset gives the oldest sample. The exchange cannot certify freshness for this use.",math:"a=13.200-(12.000+\\delta),\\qquad 0.750\\le a\\le0.950\\ \\mathrm{ms}"},
      ],
      check:"At δ = 0.250 ms, the two path delays are 0.100 and 0.300 ms. They fit the observations and yield an expired sample. Assuming equal paths instead gives 0.850 ms of age and hides this possibility.",
    },
  ],
  practice:[
    {kind:'number',label:'Wire time',unit:'ms',value:0.8,abs:0.001,slips:[
        {value:0.64,feedback:'Eight data bits alone omit the two framing intervals.'},
      ],prompt:'A 16-byte packet includes every field. A UART sends one bit per symbol at 200,000 baud using 8N1 with no idle gaps. How long does one packet occupy the line?',hint:'Include start and stop intervals on every byte.',
      solution:[
        {text:'Sixteen frames of ten bits yield 160 line bits.'},
        {text:'At 200,000 bits per second this takes 0.0008 s, or 0.8 ms.'},
      ],check:'A thousand such packets each second would consume 80 percent of the raw line time.'},
    {kind:'number',label:'Age at use',unit:'ms',value:2.3,abs:0.005,slips:[
        {value:3,feedback:'The two raw timestamps have different clock origins.'},
        {value:3.7,feedback:'An ahead receiver labels the same acquisition instant with a larger number.'},
      ],prompt:'A sensor clock records acquisition at 201.0 ms. The controller clock reads 0.7 ms ahead of the sensor at the same instant. The controller uses the reading at its own time 204.0 ms. Ignore drift. Find age at use.',hint:'Translate the acquisition instant onto the controller clock.',
      solution:[
        {text:'The controller clock read 201.7 ms when the source sampled.'},
        {text:'Subtracting 201.7 from 204.0 gives 2.3 ms.'},
      ],check:'Adding the elapsed 2.3 ms to the source sample and applying the 0.7 ms offset recovers the use timestamp.'},
    {kind:'choice',correct:0,options:[
        {text:'An unambiguous cumulative count from a known origin.',feedback:'Such a count can replace the state lost with the missing increments.'},
        {text:'A fresh receiver timestamp on the newest increment.',feedback:'This labels arrival without recovering the discarded displacement.'},
        {text:'A larger numerical precision for the last increment.',feedback:'Extra precision does not reveal earlier missing motion.'},
      ],prompt:'A stage sends signed encoder increments since the last packet. A receiver discards all queued packets except the newest to keep age low. What additional information could restore a valid position after a detected gap?',hint:'Compare a complete state observation with a change that assumes a known previous state.',
      solution:[
        {text:'Each signed change must be added to the state represented by the preceding packet.'},
        {text:'After loss, future changes preserve an unknown offset. Reanchor the estimate with a valid complete state or an independently confirmed reference.'},
      ],check:'An absolute-position stream can have different queue rules from an incremental stream even at the same byte rate.'},
    {kind:'number',label:'Maximum clock error',unit:'μs',value:65,abs:0.05,slips:[
        {value:50,feedback:'This covers the drift term only.'},
      ],prompt:'A synchronized clock pair starts with at most 15 μs residual offset. Relative rate error is bounded by 25 parts per million. What maximum timing error should be budgeted 2 seconds later?',hint:'One part per million accumulates one microsecond per second.',
      solution:[
        {text:'Over two seconds the relative error can grow by 50 μs.'},
        {text:'The initial 15 μs could have the same sign. Add the two to obtain 65 μs.'},
      ],check:'A more frequent synchronization can reduce drift growth while leaving the initial offset uncertainty.'},
  ],
  assignment:{title:'Reconstruct a late actuation',brief:'A synchronized trace in microseconds records acquisition at 1,000, start of transmission at 1,130, end at 1,530, receipt in a control task at 1,800 and actuation at 2,050. The packet has 10 bytes, uses 8N1 at 250,000 baud and repeats every 2 ms. Assume all times are exact except a possible residual clock offset of ±40 μs between acquisition and actuation. Stage speed is bounded by 120 mm/s. The measurement-age error allocation is 0.12 mm.',
    deliverables:['Reconcile observed wire duration with the packet format and calculate mean line utilization.','Allocate delay among the intervals and bound displacement attributable to age.','Propose one scheduling change and quantify the margin needed, including offset uncertainty.'],
    review:[
        {text:'The packet uses 100 line bits and 400 μs on the wire. One every 2 ms consumes 20 percent of the raw line time.'},
        {text:'The four nominal intervals are 130, 400, 270 and 250 μs. Age is 1,050 μs, bounded above by 1,090 μs. At the stated speed that permits 0.1308 mm of travel.'},
        {text:'The allocation permits 0.12/120 = 0.001 s, or 1,000 μs, from acquisition to use. With 40 μs reserved for clock error, the observed nominal intervals must total at most 960 μs. Recover at least 90 μs of worst-case nominal delay if the 40 μs clock uncertainty persists.'},
        {text:'Reducing the receive-to-task wait from 270 to at most 150 μs gives a revised bound of 970 μs and 0.1164 mm if other terms stay fixed. Check worst-case arrivals before treating one trace as a schedule guarantee.'},
      ]},
  readings:[
    {title:'Microchip, asynchronous serial frame structure',url:'https://onlinedocs.microchip.com/oxy/GUID-78D70ED6-D060-4984-8F25-B119A2A89ABB-en-US-3/GUID-BA123D56-04C4-40CB-93D5-644DF3FD9C1D.html',lookFor:'Identify the line intervals outside the eight data bits of a byte.'},
    {title:'NIST, precision timing for distributed measurements',url:'https://www.nist.gov/programs-projects/precision-timing-smart-grid-systems',lookFor:'Consider why distributed observations need an agreed time reference and an uncertainty budget.'},
    {title:'MIT 2.737, real-time control of an RC filter',url:'https://ocw.mit.edu/courses/2-737-mechatronics-fall-2014/resources/mit2_737f14_lab1/',lookFor:'Locate the sample and actuation instants in a periodic control loop.'},
  ],
} satisfies Week
