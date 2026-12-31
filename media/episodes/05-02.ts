import { cycleCuts } from '../art/materials-coupon'
import { ask, detail, diagram, machine, pair, say, sweep, trace, type Episode } from '../storyboard'

const strip={peak:.25,yield:250,modulus:200,length:100}
const small={...strip,peak:.1}
const just={...strip,peak:.125}
const strong={...strip,yield:300}
const longer={...strip,peak:.4,length:200}
const episode:Episode={
  illustrations:cycleCuts,
  id:'05-02',title:'Will the marks come back together?',poster:[0,.58],
  checks:[
    {set:small,expect:{peak:200,strain:0,set:0}},
    {set:strip,t:.25,expect:{stress:250,strain:.125,plastic:0}},
    {set:strip,t:.5,expect:{stress:250,strain:.25,plastic:.125}},
    {set:strip,t:.75,expect:{stress:125,strain:.1875}},
    {set:strip,expect:{stress:0,strain:.125,set:.125}},
    {set:just,expect:{peak:250,set:0}},
    {set:strong,expect:{peak:300,yield:.15,set:.1}},
    {set:longer,expect:{plastic:.275,set:.55}},
  ],
  scenes:[
    {
      title:'Two marks on a tensile strip',
      description:'The strip has a 100 mm gauge length. Its right gauge mark lines up with a fixed mark on a scale. The two lines coincide again after a small stretch and release. The next pull takes the strip beyond yield.',
      shots:[machine(0,small),machine(2,strip,0,.5)],
      lines:[
        'Draw a fine line across a metal strip and a fixed scale beside it.',
        'Give the strip a small stretch. Release it. The lines meet again.',
        'Now move the grip far enough to pass the yield point.',
        'When the force returns to zero, will those lines still meet?',
      ],decision:ask('predict','Will the entire extension disappear on release? Identify what would have to be reversible.',strip),
    },
    {
      title:'The slope of the first pull',
      description:'The initial elastic slope is 200 GPa. A strain of 0.10%, or 0.001 as a fraction, produces 200 MPa of tensile stress, below the 250 MPa yield level.',
      shots:[diagram(0,small,0,.5),detail(2,'slope',small),machine(4,small,.5,1)],
      lines:[
        'Begin with the smaller pull.',
        'In the elastic range, stress grows in proportion to strain.',
        say('The slope is Young’s modulus, here 200 GPa.', 'The slope is Young’s modulus, here two hundred gigapascals.'),
        say('Multiply by one thousandth of strain to get 200 MPa.', 'Multiply by one thousandth of strain to get two hundred megapascals.'),
        'Unloading traces the line right back to the origin.',
      ],
    },
    {
      title:'Where the line turns',
      description:'Dividing yield stress by modulus in matching units gives 250/200,000 = 0.00125, or 0.125%. Above that strain the ideal plastic model keeps stress level.',
      shots:[diagram(0,strip,0,.25),trace(3,0,strip,false,[0]),machine(5,strip,.25,.5)],
      lines:[
        say('Our model changes at 250 MPa.', 'Our model changes at two hundred and fifty megapascals.'),
        'Divide this yield stress by the elastic slope.',
        'Use matching stress units before dividing.',
        say('Yield starts at 0.125% strain.', 'Yield starts at zero point one two five percent strain.'),
        'As the grip moves farther, stress stays level in this idealization.',
        'We control extension, so we can follow that flat part of the curve.',
      ],
    },
    {
      title:'Release from twice the yield strain',
      description:'Release begins at 0.25% strain and 250 MPa. The unloading line runs parallel to the initial elastic line. Its horizontal travel gives the recoverable strain. Compare the mark on the strip with the fixed mark on the scale.',
      shots:[machine(0,strip,.5,.5),diagram(2,strip,.5,.63)],
      lines:[
        say('Stop at 0.25% strain.', 'Stop at zero point two five percent strain.'),
        'Start releasing the grip. Stress falls with the original elastic slope.',
        'How much of the stretch can that slope recover before stress reaches zero?',
        say('Use the 100 mm gauge to predict the permanent extension.', 'Use the hundred millimeter gauge to predict the permanent extension.'),
      ],decision:ask('calculate','Subtract the elastic recovery from the peak strain. How far apart will the two witness lines end up?',strip,'diagram'),
    },
    {
      title:'Read the intercept',
      description:'Strain falls by 0.125 percentage points. A plastic strain of 0.125% remains at zero stress. The final gauge length is 100.125 mm, so the moving mark now lies 0.125 mm past its fixed reference.',
      shots:[detail(0,'recovery',strip),detail(2,'set',strip),pair(4,'set','At first yield',just,'Beyond yield',strip),machine(5,longer,.5,1)],
      lines:[
        'We recover exactly the elastic part that brought us to yield.',
        'That’s half of the peak strain in this run.',
        say('The other 0.125% remains as plastic strain.', 'The other zero point one two five percent remains as plastic strain.'),
        say('Our witness lines finish 0.125 mm apart.', 'Our witness lines finish zero point one two five millimeters apart.'),
        'Stop exactly at first yield and the lines still meet on release.',
        say('Release from 0.40% over a 200 mm gauge instead.', 'Release from zero point four percent over a two hundred millimeter gauge instead.'),
        say('Subtract 0.125% and multiply the remaining fraction by the gauge length.', 'Subtract zero point one two five percent and multiply the remaining fraction by the gauge length.'),
        say('That leaves 0.55 mm.', 'That leaves zero point five five millimeters.'),
      ],
    },
    {
      title:'A different yield level',
      description:'Raising yield stress to 300 MPa at the same modulus changes the recoverable strain to 0.15% and leaves a 0.10 mm permanent extension at the original peak strain.',
      shots:[sweep(0,'yield','set',250,300,strip),trace(2,0,strong),machine(4,strong,.5,1)],
      lines:[
        'Return to the original test. Raise the yield stress at the same elastic slope.',
        'Now more of the total strain can recover.',
        say('At 300 MPa yield, the final gap shrinks to 0.10 mm.', 'At three hundred megapascals yield, the final gap shrinks to zero point one millimeters.'),
        'Real metals can harden as they deform.',
        'If the curve kept rising after first yield, which stress would start the unload?',
        'Start at the actual peak stress and follow the unloading slope from there.',
      ],
    },
  ],
}
export default episode
