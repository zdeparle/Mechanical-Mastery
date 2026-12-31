import { driveCuts } from '../art/vibration-drive'
import { ask, detail, diagram, machine, pair, say, trace, type Episode } from '../storyboard'

const move={radius:10,speed:300,rate:600,duration:.25}
const steady={...move,rate:0}
const large={...move,radius:20}
const reverse={...move,rate:-1200,duration:.5}
const episode:Episode={
  illustrations:driveCuts,
  id:'07-01',title:'A pulley turn becomes a line of print',poster:[0,.65],
  checks:[
    {set:move,t:0,expect:{travel:0,omega:10*Math.PI,speed:Math.PI/10,normal:Math.PI**2}},
    {set:move,expect:{turns:1.5625,travel:31.25*Math.PI,omega:15*Math.PI,speed:.15*Math.PI,tangent:.2*Math.PI}},
    {set:steady,expect:{turns:1.25,tangent:0,normal:Math.PI**2}},
    {set:large,expect:{turns:1.5625,travel:62.5*Math.PI,speed:.3*Math.PI}},
    {set:reverse,t:.5,expect:{turns:.625,travel:12.5*Math.PI,omega:0}},
    {set:reverse,expect:{turns:0,travel:0,omega:-10*Math.PI}},
  ],
  scenes:[
    {
      title:'A tooth beside a pencil mark',
      description:'A motor pulley pulls a belt attached to the printer head. A pulley tooth curves around the shaft while the toolhead follows a straight guide.',
      shots:[machine(0,move),machine(3,move,1,1)],
      lines:[
        'Put a pencil mark on a printer belt beside one tooth of its drive pulley.',
        'Run a short move. The tooth goes round. The head draws a straight line.',
        'Suppose we send the very same turns to a pulley twice as large.',
        'How far along the guide will the head go?',
      ],decision:ask('predict','Hold the motor’s rotation fixed. What changes about head travel if the pitch radius doubles?',move),
    },
    {
      title:'Measure the arc at the belt',
      description:'At a pitch radius of 10 mm the belt advances 20π mm per positive revolution. The calculation assumes no slip and no belt extension.',
      shots:[detail(0,'unwrap',steady),detail(5,'ticks',steady),machine(6,steady,.8,.8)],
      lines:[
        'Use the pitch radius, where the pulley drives the belt.',
        'With no slip, each full turn feeds one circumference onto the straight run.',
        say('A 10 mm radius gives just under 63 mm per turn.', 'A ten millimeter radius gives just under sixty three millimeters per turn.'),
        'For part of a turn, multiply the angle in radians by the radius.',
        'One radian feeds exactly one radius of belt.',
        say('An encoder that counts 500 ticks per turn assigns 1/500 turn to each tick.', 'An encoder that counts five hundred ticks per turn assigns one five hundredth of a turn to each tick.'),
        say('Here each tick stands for about 0.126 mm of belt travel.', 'Here each tick stands for about zero point one two six millimeters of belt travel.'),
      ],
    },
    {
      title:'The motor speeds up',
      description:'A constant ramp of 600 rpm per second raises motor speed from 300 to 450 rpm in 0.25 s. The area under the straight speed ramp gives the shaft rotation after unit conversion.',
      shots:[machine(0,move),trace(2,1,move,true),diagram(4,move,1,1)],
      lines:[
        say('Start at 300 revolutions per minute.', 'Start at three hundred revolutions per minute.'),
        say('Over a quarter second the motor climbs steadily to 450.', 'Over a quarter second the motor climbs steadily to four hundred and fifty.'),
        'Find the area under that speed ramp.',
        'Average the two speeds, then divide by sixty to get turns per second.',
        'How many turns fit into the quarter second?',
      ],decision:ask('calculate','Find the net turns during the 0.25 s ramp. Multiply by the circumference to get toolhead travel.',move,'diagram'),
    },
    {
      title:'From turns to travel',
      description:'The mean of 300 and 450 rpm is 375 rpm, or 6.25 turns per second. The pulley turns 1.5625 times and moves the toolhead 98.17 mm. A 20 mm radius doubles that travel.',
      shots:[trace(0,0,move),machine(2,move),pair(3,'travel','Small pulley',move,'Large pulley',large)],
      lines:[
        'The average is six and a quarter turns per second.',
        say('Multiply by a quarter second. We get 1.5625 turns.', 'Multiply by a quarter second. We get one point five six two five turns.'),
        say('That feeds about 98 mm of belt.', 'That feeds about ninety eight millimeters of belt.'),
        'Double the radius and we feed twice as much, provided the motor follows the command.',
      ],
    },
    {
      title:'Which acceleration reaches the head?',
      description:'At a steady 300 rpm the tangential acceleration is zero. A point on the pulley still has inward acceleration of about 9.87 m/s². Only the first component drives the straight belt run.',
      shots:[machine(0,steady),detail(2,'turning',steady),trace(4,1,steady)],
      lines:[
        'Hold the shaft at a steady speed.',
        'The toolhead now moves at constant velocity.',
        'A pulley tooth keeps changing direction, even at constant speed.',
        'Its inward acceleration is speed squared divided by radius.',
        'The guide keeps the head moving straight. It follows the belt’s tangential motion.',
      ],
    },
    {
      title:'The mark comes home',
      description:'A new command ramps from +300 to −300 rpm in half a second. The head advances 39.27 mm before reversing. The net displacement is zero at the end, with velocity still negative.',
      shots:[detail(0,'areas',reverse),machine(2,reverse,0,.5),machine(3,reverse,.5,1),trace(5,0,reverse)],
      lines:[
        'Try a ramp that crosses through zero to the same speed in reverse.',
        'The two signed areas cancel.',
        'The head first moves right, then comes all the way back.',
        'Our belt mark is home. The motor is still turning backward.',
        'Would you send that command if the next line had to start from rest?',
        'Check final speed as well as final position.',
        say('Halfway through, speed is zero but the head is still 39.3 mm from home.', 'Halfway through, speed is zero but the head is still thirty nine point three millimeters from home.'),
        'A sensor that reports only “home” would miss the backward motion.',
      ],
    },
  ],
}
export default episode
