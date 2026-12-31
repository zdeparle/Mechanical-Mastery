import { shutterCuts } from '../art/calculus-lens'
import { ask, detail, diagram, machine, pair, say, sweep, trace, type Episode } from '../storyboard'

const shutter={duration:4,v1:.8,v2:.8,v3:.4,shutter:25,interval:200}
const near={...shutter,interval:20}
const close={...shutter,interval:1}
const later={...shutter,shutter:50}
const smooth={...shutter,shutter:75}
const episode:Episode={
  illustrations:shutterCuts,
  id:'02-02',title:'How fast at the shutter click?',poster:[0,.47],
  checks:[
    {set:shutter,expect:{time:1,local:.8,before:.72,after:.8,aLeft:.8,aRight:0}},
    {set:near,expect:{before:.792,after:.8,local:.8}},
    {set:close,expect:{before:.7996,after:.8},tolerance:1e-7},
    {set:later,expect:{time:2,before:.8,after:.76,local:.8,aLeft:0,aRight:-.4}},
    {set:smooth,expect:{time:3,before:.44,after:.36,local:.4,aLeft:-.4,aRight:-.4}},
  ],
  scenes:[
    {
      title:'Three frames, two estimates',
      description:'The shutter clicks one second into a four-second camera move. Comparing the click with frames 0.20 s earlier and later produces different average velocities.',
      shots:[machine(0,shutter),diagram(2,shutter,1,1)],
      lines:[
        'Pause the carriage at the instant the shutter clicks.',
        'One frame just before the click and one just after it give us two short trips.',
        say('Each lasts 200 ms.', 'Each lasts two hundred milliseconds.'),
        'The earlier trip gives a smaller average velocity.',
        'What would happen to that disagreement if we brought the frames closer?',
      ],decision:ask('predict','As frame spacing shrinks, do these two estimates approach a single velocity?',shutter,'diagram'),
    },
    {
      title:'The earlier frame',
      description:'Between 0.80 s and 1.00 s the carriage moves from 0.256 m to 0.400 m. The average velocity over the interval is 0.72 m/s. The following interval has a constant velocity of 0.80 m/s.',
      shots:[detail(0,'frames',shutter),machine(3,shutter,1,1)],
      lines:[
        'Start with the earlier frame and the click.',
        say('The carriage moved 144 mm in 0.20 s.', 'The carriage moved a hundred forty four millimeters in two tenths of a second.'),
        say('That gives a slope of 0.72 m/s.', 'That gives a slope of zero point seven two meters per second.'),
        say('The next interval gives 0.80 m/s.', 'The next interval gives zero point eight meters per second.'),
        'Each estimate describes its own interval correctly.',
      ],
    },
    {
      title:'Move the frames inward',
      description:'Reducing the spacing to 20 ms raises the earlier slope to 0.792 m/s. At 1 ms it is 0.7996 m/s. The later slope stays fixed because that part of the position graph is straight.',
      shots:[sweep(0,'interval','before',200,20,shutter),pair(2,'before','20 ms',near,'1 ms',close,'diagram'),diagram(4,close,1,1)],
      lines:[
        'Leave the click at the same instant. Shorten both intervals.',
        say('At 20 ms, the earlier estimate rises to 0.792 m/s.', 'At twenty milliseconds, the earlier estimate rises to zero point seven nine two meters per second.',.93),
        'At one millisecond the gap is barely visible.',
        'Both sides approach the same slope.',
        'That limiting slope is the derivative of position, our instantaneous velocity.',
      ],
    },
    {
      title:'A corner in velocity',
      description:'The velocity is continuous at one second. Its slope changes from +0.80 m/s² to zero. The acceleration therefore has two distinct one-sided limits at this idealized join.',
      shots:[detail(0,'corner',shutter),trace(3,2,shutter)],
      lines:[
        'Now inspect the velocity graph at the same click.',
        'Just before it, the motor is still speeding up.',
        'Just after it, velocity holds steady.',
        say('The acceleration changes from 0.80 m/s² to zero.', 'The acceleration changes from zero point eight meters per second squared to zero.'),
        'At this sharp corner there’s no single acceleration that describes both sides.',
      ],
    },
    {
      title:'Click during the slowdown',
      description:'A new click is planned at three seconds. Here velocity slopes down steadily across the click. The two surrounding 200 ms intervals will give different estimates again.',
      shots:[trace(0,1,shutter),machine(2,shutter,1,1)],
      lines:[
        say('Move the click to 3 s, three quarters of the way through the shot.', 'Move the click to three seconds, three quarters of the way through the shot.'),
        'The carriage is slowing down there.',
        'Which interval should now give the higher estimate?',
        'Predict the velocity at the click itself.',
      ],decision:ask('calculate','Set the shutter to 75%. Estimate the velocity there and compare the two neighboring slopes.',shutter),
    },
    {
      title:'How close is close enough?',
      description:'The earlier and later estimates are 0.44 and 0.36 m/s. They bracket the true local velocity of 0.40 m/s. In real measurements shrinking the frame spacing can magnify position error.',
      shots:[diagram(0,smooth,1,1),sweep(2,'interval','before',200,1,smooth),detail(3,'uncertainty',smooth),machine(7,{...smooth,interval:1},1,1)],
      lines:[
        say('The earlier estimate is 0.44 m/s. The later one is 0.36.', 'The earlier estimate is zero point four four meters per second. The later one is zero point three six.'),
        say('They close in on 0.40 m/s.', 'They close in on zero point four meters per second.'),
        'These simulated positions are exact.',
        'With real frames even a small reading error gets divided by that tiny time interval.',
        'Check the camera resolution before trusting your shortest interval.',
        say('Suppose a single frame is off by 1 mm.', 'Suppose a single frame is off by one millimeter.'),
        say('Over 200 ms that shifts our slope by just 0.005 m/s.', 'Over two hundred milliseconds that shifts our slope by just zero point zero zero five meters per second.'),
        say('Over 1 ms the same error shifts it by a whole meter per second.', 'Over one millisecond the same error shifts it by a whole meter per second.'),
      ],
    },
  ],
}
export default episode
