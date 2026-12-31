import { depthCuts } from '../art/film-fluid'
import { ask, detail, diagram, machine, pair, say, trace, type Episode } from '../storyboard'

const water={depth:2,cover:0,density:1000}
const closed={...water,cover:10}
const light={...water,density:800}
const low={...water,depth:.5,cover:-10}
const episode:Episode={
  illustrations:depthCuts,
  id:'10-01',title:'How deep does the gauge think we are?',poster:[0,.6],
  checks:[
    {set:{...water,depth:0},expect:{gauge:0,absolute:101.325}},
    {set:water,expect:{gauge:19.62,head:2,absolute:120.945}},
    {set:{...water,depth:4},expect:{gauge:39.24,head:4}},
    {set:closed,expect:{column:19.62,gauge:29.62,head:2+10/9.81}},
    {set:light,expect:{column:15.696,head:2}},
    {set:low,expect:{absolute:96.23,gauge:-5.095}},
  ],
  scenes:[
    {
      title:'The reading jumps',
      description:'A pressure tap sits two meters below a still water surface. The tank initially vents to the room. Closing the lid lets gas pressure above the surface change independently of water level.',
      shots:[machine(0,water,1,1),detail(1,'lid',water),detail(2,'witness',water)],
      lines:[
        'Imagine a tank that uses one pressure gauge to report the water level.',
        'A technician closes the lid and adds a little air above the water.',
        'The gauge jumps. The water line stays exactly where it was.',
        'What would the level indicator report?',
      ],decision:ask('predict','If the gauge assumes an open tank, will extra gas pressure make the indicated water depth too high or too low?',water),
    },
    {
      title:'Cut out a column of liquid',
      description:'A vertical column extends from the surface to the tap. The upward pressure force at its base balances the force on top plus the weight of the liquid. The sides contribute no vertical force.',
      shots:[diagram(0,water,0,1),machine(4,water,1,1)],
      lines:[
        'Picture a thin vertical column of water ending at the tap.',
        'Pressure at the bottom pushes up. Pressure at the top pushes down.',
        'The difference in those forces must carry the weight of the water.',
        'Double the column area and both the pressure forces and the weight double.',
        'Divide through by area. Only density, gravity and depth remain in the pressure rise.',
      ],
    },
    {
      title:'A meter of water',
      description:'For water at 1,000 kg/m³ and gravity of 9.81 m/s², one meter adds 9.81 kPa. A vented surface has zero gauge pressure. The tap reads 19.62 kPa gauge at two meters.',
      shots:[trace(0,0,water,false,[1]),diagram(2,water,0,1),machine(4,water,1,1)],
      lines:[
        'Start with the tank vented to the room.',
        'Gauge pressure at the surface is zero.',
        say('Each meter of water adds 9.81 kPa.', 'Each meter of water adds nine point eight one kilopascals.'),
        say('Two meters gives us 19.62 kPa above room pressure.', 'Two meters gives us nineteen point six two kilopascals above room pressure.'),
        'A level indicator divides that pressure by the weight of water per cubic meter.',
        say('For water, use 1,000 kilograms per cubic meter.', 'For water, use a thousand kilograms per cubic meter.'),
        say('Multiply by gravity to get 9,810 newtons per cubic meter.', 'Multiply by gravity to get nine thousand eight hundred ten newtons per cubic meter.'),
        'The downward weight per volume is the pressure rise for each meter of depth.',
      ],
    },
    {
      title:'Change only the lid pressure',
      description:'Gas pressure above the water rises to 10 kPa gauge. The pressure rise due to the water remains the same. The added gas pressure shifts every point on the depth profile.',
      shots:[trace(0,0,closed),diagram(2,closed,1,1)],
      lines:[
        say('Now raise the gas pressure by 10 kPa.', 'Now raise the gas pressure by ten kilopascals.'),
        'The whole pressure profile shifts by that amount.',
        'Add the gas contribution to the pressure from the water.',
        'How many meters of water would produce that reading in a vented tank?',
      ],decision:ask('calculate','Convert the total gauge pressure into meters of water head. Compare that number with the true two-meter depth.',closed,'diagram'),
    },
    {
      title:'One extra meter that isn’t there',
      description:'The bottom gauge reads 29.62 kPa. This is about 3.02 m of water head. Subtracting the surface gauge reading of 10 kPa recovers the true 2 m depth.',
      shots:[machine(0,closed,1,1),pair(2,'head','Vented',water,'Under pressure',closed),detail(3,'subtract',closed)],
      lines:[
        say('The gauge reads 29.62 kPa.', 'The gauge reads twenty nine point six two kilopascals.'),
        say('That represents 3.02 m of water head.', 'That represents three point zero two meters of water head.'),
        'The indicator invents a little over a meter of water.',
        'Add a second tap above the surface and subtract its pressure.',
        'The difference isolates the weight of the liquid column again.',
      ],
    },
    {
      title:'Change the liquid',
      description:'A lighter coolant with density 800 kg/m³ adds only 15.696 kPa over two meters. A water-calibrated gauge would understate the depth. A changing density with depth would require a new calculation.',
      shots:[pair(0,'gauge','Water',water,'Light coolant',light),diagram(2,light,1,1),detail(3,'layers',light)],
      lines:[
        'Replace the water with a lighter coolant.',
        'The two taps still remove the effect of the lid pressure.',
        'But a water calibration now reports too little depth.',
        'Which measurement would you need if the coolant had settled into layers?',
        'Find the density and thickness of each layer, then add the pressure rises.',
        'A single pressure difference cannot locate an unknown interface and surface.',
      ],
    },
  ],
}
export default episode
