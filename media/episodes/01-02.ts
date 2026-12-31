import { sorter } from '../art/sorter'
import { ask, detail, diagram, machine, pair, say, sweep, trace, type Episode } from '../storyboard'

const belt={angle:30,speed:1.2,seconds:2}
const north={...belt,angle:90}
const west={...belt,angle:150}
const south={...belt,angle:-30}
const episode:Episode={
  illustrations:sorter,
  id:'01-02',title:'The diagonal sorter',poster:[0,.51],
  checks:[
    {set:belt,expect:{vx:1.039230485,vy:.6,x:2.078460969,y:1.2}},
    {set:north,expect:{vx:0,vy:1.2,x:0,y:2.4}},
    {set:{angle:-90},expect:{vx:0,vy:-1.2,x:0,y:-2.4}},
    {set:west,expect:{vx:-1.039230485,vy:.6,x:-2.078460969,y:1.2}},
    {set:south,expect:{vx:1.039230485,vy:-.6,x:2.078460969,y:-1.2}},
    {set:{angle:60},expect:{vx:.6,vy:1.039230485}},
  ],
  scenes:[
    {
      title:'The gate sees one direction',
      description:'Viewed from overhead, the sorter carries a parcel northeast. A gate that reads only the east coordinate sees a shorter trip than the parcel actually makes along the belt.',
      shots:[machine(0,belt),machine(2,belt,.43,1)],
      lines:[
        'Follow the carton diagonally across the sorter.',
        'The gate beside it only tracks motion to the right or left.',
        'Imagine turning the entire belt before the next run.',
        {text:'Could a moving carton look stationary to this gate?',pause:.61},
        'Pick a direction that would make that happen.',
      ],
      decision:ask('predict','At what heading would the east coordinate stay fixed while the carton moves?',belt),
    },
    {
      title:'A flat trace',
      description:'At a heading of 90° the parcel moves due north. Its north coordinate rises at 1.2 m/s and the east coordinate stays at zero. Due south would give the same east reading.',
      shots:[sweep(0,'angle','vx',30,90,belt),trace(2,0,north),diagram(4,{...belt,angle:-90})],
      lines:[
        'Point the belt north. On this plan, north is up and east is right.',
        'Run it without changing the speed.',
        'The east reading stays at zero while the north reading climbs.',
        say('The carton still covers 2.4 m in 2 s.', 'The carton still covers two point four meters in two seconds.'),
        'Pointing south also fools the gate.',
      ],
    },
    {
      title:'Read the triangle',
      description:'The velocity arrow points 30° counterclockwise from east. Its horizontal projection is adjacent to the angle. The vertical projection is opposite. Their signed lengths are the velocity components.',
      shots:[machine(0,belt),diagram(1,belt),detail(2,'components',belt)],
      lines:[
        say('Set the heading back to 30° north of east.', 'Set the heading back to thirty degrees north of east.'),
        'The long arrow tells you speed and direction together. That’s velocity.',
        'Drop a perpendicular from its tip to the east axis.',
        'Those two shorter arrows are components.',
        'Start with the angle at the tail. Which side lies next to it?',
      ],
    },
    {
      title:'From speed to offset',
      description:'A 1.2 m/s belt at 30° gives 1.039 m/s east and 0.600 m/s north. After two seconds the offsets are about 2.08 m east and 1.20 m north.',
      shots:[detail(0,'resolution',belt),trace(3,0,belt),detail(5,'pathLength',belt),machine(7,belt,1,1)],
      lines:[
        'The east component sits next to our angle. Use cosine there.',
        say('1.2 times the cosine of 30° gives about 1.04 m/s.', 'One point two times the cosine of thirty degrees gives about one point zero four meters per second.'),
        say('For north, the sine gives 0.60 m/s.', 'For north, the sine gives zero point six meters per second.'),
        'Multiply each component by the same two seconds.',
        say('The offsets are about 2.08 m east and 1.20 m north.', 'The offsets are about two point zero eight meters east and one point two meters north.',.93),
        'Square the offsets and add. The square root gives the diagonal trip.',
        say('Use both offsets. Adding them as lengths gives 3.28 m.', 'Use both offsets. Adding them as lengths gives three point two eight meters.'),
        'That would trace two sides of the triangle instead of the actual belt.',
      ],
    },
    {
      title:'Mirror the belt',
      description:'The sorter is about to turn from 30° to 150°. This reflection across the north axis preserves one component while reversing the other. Both runs last two seconds.',
      shots:[machine(0,belt),diagram(2,belt,1,1)],
      lines:[
        'Keep the clock and motor settings.',
        say('The next heading will be 150°, counterclockwise from east.', 'The next heading will be one hundred and fifty degrees, counterclockwise from east.'),
        'Sketch the new arrow in the upper left quadrant.',
        'Which number on the position display needs a minus sign?',
      ],
      decision:ask('calculate','Predict both signed offsets at 150°, then turn the belt to check them.',belt,'diagram'),
    },
    {
      title:'What the gate misses',
      description:'The second run ends west of the origin with the same north offset. Reflecting across the east axis instead gives identical east readings for two different drop zones.',
      shots:[pair(0,'x','30°',belt,'150°',west,'diagram'),pair(2,'x','30°',belt,'−30°',south,'diagram'),detail(3,'reflection',belt),pair(6,'y','30°',belt,'−30°',south,'diagram')],
      lines:[
        'Both cartons move north. The second travels west.',
        say('Its east offset is about −2.08 m.', 'Its east offset is about minus two point zero eight meters.'),
        'Now reflect across the other axis.',
        say('Compare positive 30° with negative 30°.', 'Compare positive thirty degrees with negative thirty degrees.'),
        'The gate reads the same east offset for two different drop zones.',
        'What else would you measure to tell those routes apart?',
        say('Read the north coordinate. Its sign switches between +1.20 m and −1.20 m.', 'Read the north coordinate. Its sign switches between plus one point two meters and minus one point two meters.'),
      ],
    },
  ],
}
export default episode
