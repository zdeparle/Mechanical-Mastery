import type {Pair} from '../types'

export default {
  from:'mechatronics', before:'05', to:'capstone2', after:'06',
  title:'A flume exhibit times a dye pulse',
  setup:'In a simulated teaching flume, a sensor captures a flow reading and timestamps it before transmission. A controller uses the reading to authorize a dye pulse. All times share one exact clock. Use complete serial frames, one bit per symbol and no gaps within a frame.',
  compare:'Why can a reading arrive on time and still be too old to use?',
  reason:'Age starts at capture and keeps increasing after receipt. At scheduling, the 25.5 ms frame is only 4.5 ms old. By the latest pulse it is 6.5 ms old. The 26.0 ms frame from run B stays within the limit even at that latest onset.',
  recall:{
    kind:'number',
    prompt:'A reading waits 0.35 ms after capture before its frame starts. The complete frame has 18 bytes, with one start bit, eight data bits and one stop bit per byte. It travels at 200 000 bits/s. The controller consumes it 0.45 ms after the final bit. Find the reading’s age at consumption.',
    label:'Reading age', unit:'ms', value:1.7, abs:0.002,
    slips:[
      {value:1.35, feedback:'This starts the age clock at transmission. The reading already waited at the source.'},
      {value:1.52, feedback:'This counts eight data bits per byte. The two framing bits occupy time as well.'},
    ],
    hint:'List the wait at the source, the time on the wire and the delay at the receiver.',
    solution:[
      {text:'Each byte takes ten wire bits. The frame occupies 0.90 ms.', math:'t_{\\mathrm{wire}}=\\frac{18(1+8+1)}{200000}\\ \\mathrm s'},
      {text:'The age starts at acquisition and ends at consumption.', math:'t_{\\mathrm{age}}=0.35+0.90+0.45=1.70\\ \\mathrm{ms}'},
    ],
    check:'The wire uses 180 bit periods. The two waits add another 0.80 ms.',
  },
  apply:{
    kind:'choice',
    prompt:'A new trial requires that the pulse use a reading from the current run, aged at most 6.0 ms at pulse onset. At controller time 30.0 ms in run B, it can schedule a pulse 1.0 to 2.0 ms later. Three complete frames are present, labeled by run and capture time in ms. Another flume channel runs trial A at the same time and shares this queue. Which decision meets the rule for every allowed delay while scheduling a pulse whenever feasible?',
    math:'(B,25.5),\\quad(A,29.0),\\quad(B,26.0)',
    options:[
      {text:'Schedule from B at 25.5 ms.', feedback:'This frame is recent enough at scheduling. With the longest actuation delay its age reaches 6.5 ms.'},
      {text:'Schedule from A at 29.0 ms.', feedback:'Its age is small, but the record belongs to the other channel. A time check alone cannot establish run identity.'},
      {text:'Schedule from B at 26.0 ms.', feedback:'The record belongs to this run and reaches exactly the allowed age at the latest possible pulse.'},
      {text:'Defer until another B frame arrives.', feedback:'The limit includes equality. One current-run frame is already usable through the entire actuation window.'},
    ],
    correct:2,
    hint:'Filter by run identity and evaluate each remaining capture at the latest possible pulse time.',
    solution:[
      {text:'The latest pulse begins at 32.0 ms. Exclude run A before comparing ages.', math:'t_{\\mathrm{capture}}\\ge32.0-6.0=26.0\\ \\mathrm{ms}'},
      {text:'The two B readings reach ages of 6.5 and 6.0 ms. Only the second meets the limit through the whole window.', math:'32.0-25.5=6.5,\\qquad32.0-26.0=6.0'},
    ],
    check:'At the earliest pulse, the selected reading is 5.0 ms old. Every intermediate delay also satisfies the inclusive limit.',
  },
} satisfies Pair
