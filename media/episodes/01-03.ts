import { returnStroke } from '../art/returnStroke'
import { ask, detail, diagram, machine, pair, say, trace, type Episode } from '../storyboard'

const route={reverse:3,out:1,back:.5,seconds:5}
const home={...route,reverse:2,seconds:6}
const beyond={...home,back:1}
const episode:Episode={
  illustrations:returnStroke,
  id:'01-03',title:'The returning tray',poster:[0,.5],
  checks:[
    {set:route,t:.4,expect:{x:2,distance:2,velocity:1}},
    {set:route,t:.6,expect:{x:3,distance:3,velocity:-.5}},
    {set:route,expect:{x:2,distance:4,velocity:-.5,avgV:.4,avgS:.8}},
    {set:home,expect:{x:0,distance:4,avgV:0,avgS:2/3}},
    {set:beyond,expect:{x:-2,distance:6,avgV:-1/3,avgS:1}},
  ],
  scenes:[
    {
      title:'The second pass',
      description:'A tray heads right along a straight belt. The moving index reaches the two-meter mark and continues toward the reversal point. The position and distance counters agree during this outward leg.',
      shots:[machine(0,route,0,.4),machine(2,route,.4,.6)],
      lines:[
        say('Keep your eye on the 2 m mark.', 'Keep your eye on the two meter mark.'),
        'The tray passes it on the way out.',
        'At the next whole meter the drive will reverse.',
        {text:'Imagine stopping the tray when it comes back to that mark.',pause:.47},
        'Will both counters show the same numbers you saw on the way out?',
      ],
      decision:ask('predict','Which reading will repeat at the two-meter mark, position or total distance?',route),
    },
    {
      title:'The return trip',
      description:'The tray travels three meters right and one meter left. The position returns to 2 m. The path counter continues upward to 4 m because every part of the route adds to distance.',
      shots:[machine(0,route,.6,1),detail(2,'twoPasses',route),trace(5,0,route)],
      lines:[
        'Here it comes, moving left.',
        {text:'Stop there. The index is back over the same mark.',pause:.69},
        say('The position reads 2 m again.', 'The position reads two meters again.'),
        say('The trip counter now reads 4 m.', 'The trip counter now reads four meters.'),
        'Both readings are useful. They answer different questions.',
        'For a pickup location you need the position.',
        'For a wear estimate you need every millimeter that slid past the guide.',
      ],
    },
    {
      title:'Give the return a sign',
      description:'Rightward motion is positive. Speed is 1 m/s for three seconds and 0.5 m/s for two seconds on the return. The signed velocity jumps from +1 to −0.5 m/s at the idealized reversal.',
      shots:[diagram(0,route,0,.6),detail(2,'signedAreas',route),diagram(5,route,.6,1)],
      lines:[
        'Take right as positive and start at zero.',
        say('The tray travels at 1 m/s for 3 s.', 'The tray travels at one meter per second for three seconds.'),
        'The first part of this velocity trace sits above zero.',
        say('On the way back, velocity is −0.50 m/s.', 'On the way back, velocity is minus half a meter per second.'),
        say('Over 2 s this contributes −1 m of displacement.', 'Over two seconds this contributes minus one meter of displacement.'),
        'Displacement tells you how much the position changed.',
      ],
    },
    {
      title:'Two averages',
      description:'Signed displacement is 3 m minus 1 m. Path length is 3 m plus 1 m. Dividing each by the full five seconds gives a mean velocity of +0.40 m/s and mean speed of 0.80 m/s.',
      shots:[detail(0,'twoAverages',route),detail(2,'meanRates',route),machine(5,route,1,1)],
      lines:[
        'For displacement, add the signed changes.',
        'For distance, add the lengths of the two legs.',
        'Now divide each result by the full five seconds.',
        say('Average velocity is 2 over 5, or +0.40 m/s.', 'Average velocity is two over five, or positive zero point four meters per second.'),
        say('Average speed is 4 over 5, or 0.80 m/s.', 'Average speed is four over five, or zero point eight meters per second.'),
        'The tray never actually travels at either average.',
      ],
    },
    {
      title:'Get the tray home',
      description:'A new cycle reverses at two seconds and ends at six seconds. The outward speed is still 1 m/s. The return speed stays at 0.5 m/s.',
      shots:[machine(0,home,0,1/3),machine(2,home,1/3,1/3)],
      lines:[
        'Move the reversal earlier.',
        say('Give the tray 2 s out and 4 s back.', 'Give the tray two seconds out and four seconds back.'),
        'The return still runs at half the outward speed.',
        'Where will it finish? What will the average velocity be?',
      ],
      decision:ask('calculate','Predict the final position and mean velocity for this six-second cycle.',home),
    },
    {
      title:'Past zero',
      description:'The six-second trip ends at the origin with four meters on the distance counter. A faster return carries the tray two meters to the left of where it started.',
      shots:[machine(0,home,1/3,1),pair(2,'x','Return 0.50 m/s',home,'Return 1.00 m/s',beyond),detail(4,'reversal',beyond)],
      lines:[
        'The two displacements cancel. Average velocity is zero.',
        say('The bearings still carried the tray through 4 m of travel.', 'The bearings still carried the tray through four meters of travel.'),
        'Double the return speed and the index goes past home.',
        'The final position is negative. The distance counter keeps climbing.',
        'That sharp corner in velocity hides the real motor turnaround.',
        'To estimate the force during reversal, what time interval would you need?',
        'Measure how long it actually takes the tray to change velocity.',
        'A shorter reversal gives a larger average force for the same change.',
      ],
    },
  ],
}
export default episode
