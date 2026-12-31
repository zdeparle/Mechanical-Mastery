import { couponCuts } from '../art/materials-coupon'
import { ask, detail, diagram, machine, pair, say, trace, type Episode } from '../storyboard'

const coupon={gauge:100,extension:.12,area:50,force:6}
const thick={...coupon,area:100}
const long={...coupon,gauge:200}
const paired={...thick,gauge:200}
const repeat={...paired,extension:.24,force:12}
const episode:Episode={
  illustrations:couponCuts,
  id:'05-01',title:'Two marks on a strip',poster:[0,.57],
  checks:[
    {set:coupon,expect:{force:6000,length:100.12,stress:120,strain:.12,microstrain:1200}},
    {set:thick,expect:{stress:60,strain:.12}},
    {set:long,expect:{stress:120,strain:.06,microstrain:600}},
    {set:paired,expect:{stress:60,strain:.06}},
    {set:repeat,expect:{stress:120,strain:.12,length:200.24}},
  ],
  scenes:[
    {
      title:'Two numbers on a test sheet',
      description:'A tensile test machine pulls on a narrow strip called a coupon. A simulated load cell reads force while the distance between two marks gives extension.',
      shots:[machine(0,coupon),machine(3,paired,1,1)],
      lines:[
        'The simulated tensile test gives you two readings.',
        say('The pull was 6 kN.', 'The pull was six kilonewtons.'),
        say('Two marks on a metal strip moved 0.12 mm farther apart.', 'Two marks on a metal strip moved zero point one two millimeters farther apart.'),
        'Another strip gives exactly those readings. It’s longer and thicker.',
        'Which dimensions would you need to compare the tests?',
      ],decision:ask('predict','Do identical force and extension readings imply equal stress and strain? Identify the missing dimensions.',paired),
    },
    {
      title:'Imagine a cut across the middle',
      description:'The centered pull acts along a uniform region. A transverse cut with original area 50 mm² carries the 6,000 N axial load. Engineering stress averages the load over that area.',
      shots:[detail(0,'cut',coupon),machine(3,coupon,1,1)],
      lines:[
        'Start with the thinner strip. Imagine cutting across the middle.',
        'The material at the cut has to transmit the entire pull.',
        'Spread that force over the original cross section to get engineering stress.',
        say('Divide 6,000 N by 50 square millimeters.', 'Divide six thousand newtons by fifty square millimeters.'),
        say('That gives 120 N per square millimeter.', 'That gives a hundred and twenty newtons per square millimeter.'),
        'Each newton per square millimeter is one megapascal.',
      ],
    },
    {
      title:'Twice the metal at the cut',
      description:'Doubling the original area to 100 mm² at the same force halves the average stress to 60 MPa. The curve of stress against area falls as the area grows.',
      shots:[detail(0,'patches',coupon),pair(2,'stress','Narrow section',coupon,'Double area',thick,'diagram')],
      lines:[
        'Keep the load cell reading fixed.',
        'If the cut exposes twice the area, each square millimeter carries half as much.',
        say('Stress drops to 60 MPa.', 'Stress drops to sixty megapascals.'),
        'That comparison tells us how to interpret the load cell.',
        'The marks on the surface answer a different question.',
      ],
    },
    {
      title:'A change relative to the span',
      description:'Two marks begin 100 mm apart and end 100.12 mm apart. Engineering strain divides their 0.12 mm extension by the original spacing. The result is 0.0012 or 0.12%.',
      shots:[detail(0,'gauge',coupon),diagram(2,coupon,1,1)],
      lines:[
        'Use the original spacing between the marks as your gauge length.',
        say('Here the marks began 100 mm apart.', 'Here the marks began a hundred millimeters apart.'),
        'Divide extension by that original spacing. The length units cancel.',
        say('That gives a strain of 0.0012, or 0.12%.', 'That gives a strain of zero point zero zero one two, or zero point one two percent.'),
        'What if the same extension came from a span twice as long?',
      ],decision:ask('calculate','Hold extension at 0.12 mm. For a 200 mm gauge, find strain as a fraction and as a percentage.',coupon,'diagram'),
    },
    {
      title:'Change the denominator',
      description:'At 200 mm original spacing, a 0.12 mm extension is a strain of 0.0006 or 600 microstrain. Doubling the cross section and gauge length halves both normalized readings.',
      shots:[trace(0,1,long),pair(2,'strain','Short gauge',coupon,'Long gauge',long),diagram(4,paired,1,1)],
      lines:[
        say('Now the fraction is 0.0006.', 'Now the fraction is zero point zero zero zero six.'),
        say('That’s 0.06%, or 600 microstrain.', 'That’s zero point zero six percent, or six hundred microstrain.'),
        'One microstrain means one part in a million.',
        'Now double the area too and read both channels again.',
        'Each normalized value is half its original size.',
        say('One check is to work backward. Take 600 parts per million of 200 mm.', 'One check is to work backward. Take six hundred parts per million of two hundred millimeters.'),
        'That recovers the measured change between our marks.',
      ],
    },
    {
      title:'A matched comparison',
      description:'The second strip would require 12 kN and 0.24 mm extension to match both original values. The two readings are prescribed independently, with no assumed material law.',
      shots:[pair(0,'stress','First test',coupon,'Matched stress',repeat,'diagram'),pair(2,'strain','First test',coupon,'Matched strain',repeat)],
      lines:[
        'To match the original stress, double the pull on the larger section.',
        'To match the strain, double the extension over the longer gauge.',
        'We can enter those readings independently here.',
        'Whether a real coupon produces that pair depends on its material response.',
        'And if the strip necks down, where might this average conceal a high local stress?',
        'The narrowest section carries the same force through less metal.',
        'We’d need its current area to estimate the local average there.',
      ],
    },
  ],
}
export default episode
