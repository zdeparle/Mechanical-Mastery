import { transmissionCuts } from '../art/film-transmission'
import { ask, detail, diagram, machine, pair, say, trace, type Episode } from '../storyboard'

const gears={idler:0,driver:18,driven:54,efficiency:.96,speed:1200,torque:4}
const idler={...gears,idler:1}
const ideal={...gears,efficiency:1}
const three={...idler,efficiency:1}
const faster={...gears,driver:54,driven:18}
const episode:Episode={
  illustrations:transmissionCuts,
  id:'08-01',title:'A third gear between two shafts',poster:[0,.54],
  checks:[
    {set:gears,expect:{speed:-400,torque:11.52,ratio:3,input:160*Math.PI,loss:6.4*Math.PI}},
    {set:idler,expect:{speed:400,torque:11.0592,efficiency:92.16,power:463.2466863}},
    {set:ideal,expect:{speed:-400,torque:12,loss:0}},
    {set:three,expect:{speed:400,torque:12,loss:0}},
    {set:faster,expect:{speed:-3600,torque:1.28,power:482.5486316}},
  ],
  scenes:[
    {
      title:'The output turns the wrong way',
      description:'A small input gear drives a larger gear through one external mesh. The output turns opposite to the motor. A third gear could fit between the two shafts if the centers move apart.',
      shots:[machine(0,gears),machine(3,gears,.36,.75)],
      lines:[
        'The gearbox gives us the speed we want. The output turns the wrong way.',
        'We have room to move the shafts apart and slip in one more gear.',
        'Will the extra gear fix the direction?',
        'And if it does, what happens to speed and torque?',
      ],decision:ask('predict','Insert one simple idler between the same input and output gears. Predict the direction and speed of the output.',gears),
    },
    {
      title:'Count the teeth passing through',
      description:'The 18-tooth pinion completes three turns while the 54-tooth gear completes one. Each mesh reverses rotation. With 1,200 rpm input the direct output is −400 rpm.',
      shots:[detail(0,'rolling',gears),machine(3,gears),trace(5,1,gears)],
      lines:[
        'Count teeth as they pass the contact point.',
        'Each tooth of the driver advances the next gear by one tooth.',
        say('Our driver has 18 teeth. The output has 54.', 'Our driver has eighteen teeth. The output has fifty four.'),
        'Three turns at the input give one turn at the output.',
        say('At 1,200 rpm in, we get 400 rpm out.', 'At twelve hundred revolutions per minute in, we get four hundred revolutions per minute out.'),
        'The minus sign records the reversal.',
      ],
    },
    {
      title:'Follow one tooth through two meshes',
      description:'With a single idler, the first speed ratio contains its tooth count in the denominator. The second contains the same count in the numerator. Their product still has magnitude 18/54.',
      shots:[machine(0,idler),detail(2,'cancel',idler),pair(4,'speed','Direct',gears,'With idler',idler)],
      lines:[
        'Add the idler. The direct reversal becomes two reversals.',
        'The output now turns with the input.',
        'In the first ratio, divide by the idler tooth count.',
        'In the next, multiply by that very same count.',
        'It cancels. We keep the three to one reduction.',
        'The geometry still matters. If shafts stay in place, the idler has to fit.',
        'A different tooth count can move the contact even when the ratio stays put.',
      ],
    },
    {
      title:'Where the extra torque comes from',
      description:'In a lossless train, input torque times angular speed equals output torque magnitude times speed magnitude. The input carries 4 N·m and runs three times as fast as the output.',
      shots:[machine(0,three),diagram(3,three,1,1)],
      lines:[
        'For a moment give every mesh perfect efficiency.',
        'Power is torque times angular speed in radians per second.',
        'With no losses, the slower shaft must deliver the same power.',
        say('The input supplies 4 N·m.', 'The input supplies four newton meters.'),
        'What torque can the output deliver at a third of the speed?',
      ],decision:ask('calculate','Calculate the ideal output torque. Then allow 96% efficiency at each of the two meshes.',three,'diagram'),
    },
    {
      title:'Pay for each mesh',
      description:'The ideal torque is 12 N·m. At 96% efficiency per mesh the direct train gives 11.52 N·m. The idler train delivers 11.06 N·m at a combined efficiency of 92.16%.',
      shots:[diagram(0,ideal,1,1),detail(1,'losses',gears),pair(4,'torque','Direct',gears,'With idler',idler)],
      lines:[
        say('The ideal answer is 12 N·m.', 'The ideal answer is twelve newton meters.'),
        'Restore the losses. Multiply by the fraction of power that survives each mesh.',
        say('The first mesh leaves 96%.', 'The first mesh leaves ninety six percent.'),
        say('After two meshes, 92.16% gets through.', 'After two meshes, ninety two point one six percent gets through.'),
        say('That gives about 11.06 N·m.', 'That gives about eleven point zero six newton meters.'),
        say('Compare a direct mesh. That version delivers 11.52 N·m.', 'Compare a direct mesh. That version delivers eleven point five two newton meters.'),
        say('At 96% efficiency per mesh, adding the idler increases total loss by about 19 W.', 'At ninety six percent efficiency per mesh, adding the idler increases total loss by about nineteen watts.'),
      ],
    },
    {
      title:'Changing the middle shaft',
      description:'With the 54-tooth driver, a direct mesh gives −3,600 rpm and 1.28 N·m. Restore the 18-tooth driver and insert one idler. The final setup gives +400 rpm and 11.06 N·m. What would change if the middle shaft carried two different gears?',
      shots:[pair(0,'speed','Reduction',gears,'Speed increase',faster),machine(2,idler),diagram(4,idler,1,1)],
      lines:[
        'Exchange the driver and output gears. More speed now costs us torque.',
        'One detail matters if you try this with a different train.',
        'Return to the original driver with its idler. The same gear makes both middle contacts.',
        'What if two different gears shared that middle shaft?',
        'Write both ratios before you cancel anything.',
        'Different tooth counts on the intermediate shaft would leave an extra factor.',
      ],
    },
  ],
}
export default episode
