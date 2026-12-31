import { gate } from '../art/gate'
import { ask, detail, diagram, machine, say, trace, type Episode } from '../storyboard'

const late={release:3.5,height:1.22625,reverse:3,out:1,back:.5,sensor:0}
const returnPass={...late,release:3}
const encoder={...returnPass,sensor:1}
const outward={...encoder,release:2.25}
const short={...encoder,height:.30625}
const adjusted={...short,release:3.25}
const episode:Episode={
  illustrations:gate,
  id:'01-04',title:'Catch it on the way back',poster:[0,.55],
  checks:[
    {set:late,expect:{fall:.5,arrival:4,miss:-.25,x:2.5}},
    {set:returnPass,expect:{fall:.5,arrival:3.5,speed:4.905,x:2.75,reading:3.25,miss:0}},
    {set:encoder,expect:{reading:2.75,miss:0}},
    {set:outward,expect:{arrival:2.75,x:2.75,miss:0}},
    {set:{...encoder,release:3.2},expect:{miss:-.1}},
    {set:short,expect:{fall:.249872547,miss:.125063727}},
    {set:adjusted,expect:{miss:.000063727}},
  ],
  scenes:[
    {
      title:'A missed catch',
      description:'The tray reverses and passes under a waiting parcel. The gate opens at that instant. By the time the parcel reaches tray height, the tray center has moved 0.25 m left of the chute.',
      shots:[machine(0,late,0,.875),machine(2,late,.875,1),machine(4,late,1,1)],
      lines:[
        'Here comes the tray on its way back.',
        'Open the gate just as the center passes under the carton.',
        {text:'Watch the gap close.',pause:.93},
        say('We missed by 25 cm. The tray kept moving during the fall.', 'We missed by twenty five centimeters. The tray kept moving during the fall.'),
        'The gate delay is adjustable. Which way would you move it?',
      ],
      decision:ask('predict','Keep this height and return speed. Should the gate open earlier or later?',late),
    },
    {
      title:'The falling parcel',
      description:'The carton starts at rest. Ignoring air resistance, the downward speed grows in proportion to time after release. Its height above the tray follows a parabola.',
      shots:[diagram(0,late,.875,1),detail(3,'fallingSpeed',late),detail(6,'launch',late)],
      lines:[
        'Freeze the belt in your mind and look only at the vertical gap.',
        'The carton starts from rest. Ignore air resistance.',
        say('Gravity adds 9.81 m/s of downward speed every second.', 'Gravity adds nine point eight one meters per second of downward speed every second.',.93),
        'The average speed over the fall is half the final speed.',
        'Multiply that average by the flight time.',
        'The distance fallen is half the gravitational acceleration times time squared.',
        'Since the gate is fixed, the carton starts with no sideways speed.',
        'A moving gate would give it a sideways velocity to carry through the fall.',
      ],
    },
    {
      title:'The time between release and arrival',
      description:'For a 1.22625 m gap and g = 9.81 m/s², twice the gap divided by g is 0.25 s². Taking the positive square root gives 0.50 s of flight.',
      shots:[diagram(0,late,.875,.875),detail(1,'flightTime',late)],
      lines:[
        say('The gap is just over 1.22 m.', 'The gap is just over one point two two meters.'),
        'Use the full value on the dial. Double it and divide by gravity.',
        say('That gives 0.25 s².', 'That gives zero point two five square seconds.'),
        'Take the positive square root.',
        say('The gate needs a 0.50 s head start.', 'The gate needs a half second head start.'),
      ],
    },
    {
      title:'Find the return crossing',
      description:'The tray reaches 3 m at three seconds and returns at 0.50 m/s. The chute is fixed at 2.75 m. The return pass is required for this trial.',
      shots:[trace(0,0,late,false,[0]),diagram(2,late,.75,.875)],
      lines:[
        say('The tray turns around at 3 m, exactly 3 s into the run.', 'The tray turns around at three meters, exactly three seconds into the run.'),
        say('The chute sits at 2.75 m.', 'The chute sits at two point seven five meters.'),
        say('Moving left at 0.50 m/s, when will the tray reach the chute?', 'Moving left at half a meter per second, when will the tray reach the chute?'),
        'Work backward from that instant to set the release.',
      ],
      decision:ask('calculate','When should you open the gate to center the parcel on the return pass?',late,'diagram'),
    },
    {
      title:'A good catch and a bad reading',
      description:'Releasing at 3 s gives contact at 3.50 s. The path counter shows 3.25 m at contact while the actual position is 2.75 m. A signed encoder tracks the return correctly.',
      shots:[machine(0,returnPass),detail(2,'readings',returnPass),machine(4,encoder,.73,1)],
      lines:[
        say('The centers meet at 3.50 s.', 'The centers meet at three and a half seconds.'),
        'Open the gate at the reversal, half a second earlier.',
        say('But the panel reads 3.25 m. Where did that come from?', 'But the panel reads three point two five meters. Where did that come from?'),
        'It added the return travel. We need position at the chute.',
        'Use the signed encoder and repeat the shot.',
      ],
    },
    {
      title:'Two ways through the same point',
      description:'An earlier opening at 2.25 s also centers the parcel, this time on the outward pass. A lower chute changes the flight time. The acceptance band is 0.10 m either side of center.',
      shots:[detail(0,'crossings',encoder),machine(2,short)],
      lines:[
        say('Opening at 2.25 s also centers the carton.', 'Opening at two point two five seconds also centers the carton.'),
        'That catches it on the outward pass, so it misses our timing requirement.',
        'Now lower the gate to about a quarter of its original height.',
        'Find a new return catch within ten centimeters of center.',
      ],
      decision:ask('design','With the lower gate, set a new release. Keep the miss within 0.10 m on the return pass.',short),
    },
    {
      title:'A shorter drop',
      description:'The shorter fall takes about 0.25 s. Releasing at 3.25 s aligns the centers to within a millimeter in this ideal model. Alignment alone says nothing about rebound.',
      shots:[machine(0,adjusted,.78,1),diagram(2,adjusted,1,1)],
      lines:[
        'A quarter of the height gives about half the flight time.',
        say('Try 3.25 s for the release.', 'Try three and a quarter seconds for the release.'),
        'The centers nearly coincide. Whether the carton bounces out is another question.',
      ],
    },
  ],
}
export default episode
