import { marks } from '../art/calculus-lens'
import { ask, detail, diagram, machine, pair, say, trace, type Episode } from '../storyboard'

const dolly={duration:4,v1:.8,v2:.8,v3:.4,origin:0,window:0}
const moved={...dolly,origin:3}
const middle={...moved,window:2}
const first={...dolly,window:1}
const last={...dolly,window:3}
const loop={...dolly,v2:0,v3:-.8}
const episode:Episode={
  illustrations:marks,
  id:'02-01',title:'Two marks on a dolly track',poster:[0,.38],
  checks:[
    {set:dolly,expect:{first:0,last:2,width:4,average:.5}},
    {set:moved,expect:{first:3,last:5,width:4,average:.5}},
    {set:middle,expect:{first:3.4,last:4.8,width:2,average:.7}},
    {set:first,expect:{first:0,last:.4,average:.4}},
    {set:last,expect:{first:1.8,last:2,average:.2}},
    {set:loop,expect:{average:0,speed:.4}},
  ],
  scenes:[
    {
      title:'A different strip of tape',
      description:'A camera dolly rolls from zero to the two-meter mark in four seconds. A second tape can be installed with its three-meter mark at the same starting point.',
      shots:[machine(0,dolly),machine(2,dolly,1,1)],
      lines:[
        'Watch the carriage come to rest.',
        say('The pointer moved from 0 to 2 m in 4 s.', 'The pointer moved from zero to two meters in four seconds.'),
        'Suppose we replace the tape along this track.',
        say('The new tape reads 3 m at the starting point.', 'The new tape reads three meters at the starting point.'),
        'If the motor repeats the same move, what happens to the average velocity?',
      ],decision:ask('predict','Will a three-meter shift in the tape change the slope between the first and last frames?',dolly),
    },
    {
      title:'Use two readings',
      description:'The same carriage motion now starts at 3 m and ends at 5 m. The position curve moves upward by 3 m. The difference between its endpoints stays at two meters.',
      shots:[detail(0,'registration',moved),pair(2,'average','Start at zero',dolly,'Start at 3 m',moved)],
      lines:[
        say('The final frame reads 5 m. Dividing that by 4 s would count extra travel.', 'The final frame reads five meters. Dividing that by four seconds would count extra travel.'),
        'Read the first frame too.',
        'Subtract the earlier position from the later position.',
        say('Both tapes give a rise of 2 m over 4 s.', 'Both tapes give a rise of two meters over four seconds.'),
        say('Either way, the average velocity is +0.50 m/s.', 'Either way, the average velocity is positive half a meter per second.'),
        say('The tempting shortcut gives 1.25 m/s.', 'The tempting shortcut gives one point two five meters per second.'),
        'That would beat the fastest part of the move.',
        'A common offset cancels as soon as we subtract the two readings.',
      ],
    },
    {
      title:'A straight line through two points',
      description:'The straight line through the two endpoint positions has the same average slope as the entire curved trace. Its slope need not equal the local slope of the trace at either endpoint.',
      shots:[detail(0,'straightedge',moved),trace(3,1,moved)],
      lines:[
        'Join the two endpoint marks with a straight line.',
        'The slope of that line represents the average rate of change.',
        'Follow the actual curve. It starts nearly horizontal, then steepens.',
        'The velocity trace explains why.',
        'The motor starts from rest, speeds up, then slows down again before stopping.',
      ],
    },
    {
      title:'Only the middle of the shot',
      description:'A new measurement window starts one second into the take and ends at three seconds. The tape readings are 3.40 m and 4.80 m. The full take still lasts four seconds.',
      shots:[trace(0,0,middle),diagram(2,moved,.25,.75)],
      lines:[
        'The editor only needs the middle half of the take.',
        say('At 1 s, the pointer reads 3.40 m.', 'At one second, the pointer reads three point four meters.'),
        say('At 3 s, it reads 4.80 m.', 'At three seconds, it reads four point eight meters.'),
        'Which time interval belongs under that change in position?',
      ],decision:ask('calculate','Find the average velocity from 1 s to 3 s. Select the middle half to check.',moved,'diagram'),
    },
    {
      title:'Shorter windows',
      description:'The middle interval covers 1.40 m in 2 s, giving 0.70 m/s. The first and last quarters each last a second. The first covers 0.40 m and the last 0.20 m.',
      shots:[machine(0,middle),pair(2,'average','First second',first,'Last second',last,'diagram')],
      lines:[
        say('Use 2 s. That’s the difference between the two times.', 'Use two seconds. That’s the difference between the two times.'),
        say('The middle average is 0.70 m/s.', 'The middle average is zero point seven meters per second.'),
        'Compare the first second with the last.',
        'Each window has the same width, but the last one covers only half as much ground.',
        say('In the first second we covered 0.40 m. In the last, just 0.20 m.', 'In the first second we covered zero point four meters. In the last, just zero point two meters.'),
      ],
    },
    {
      title:'An average can hide a reversal',
      description:'A different command returns the dolly to its original position. The endpoint line is horizontal while the position curve rises and falls. Average velocity is zero despite actual travel.',
      shots:[machine(0,loop),detail(2,'odometer',loop),diagram(4,loop,1,1)],
      lines:[
        'Here’s a loop that brings the dolly back to its first mark.',
        'Join the endpoints again.',
        'The line is horizontal. The average velocity is zero.',
        'The wheels still covered ground in both directions.',
        'If you were choosing the motor, what part of the trace would you inspect next?',
        'Read the highest speed in either direction, then check the steepest ramp.',
        'To size the motor you also need the moving mass and resisting forces.',
      ],
    },
  ],
}
export default episode
