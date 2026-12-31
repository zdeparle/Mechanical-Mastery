import { fitCuts } from '../art/film-tolerance'
import { ask, detail, diagram, machine, pair, say, sweep, trace, type Episode } from '../storyboard'

const room={width:39.95,tolerance:.08,slot:40,slotTol:.02,temperature:20}
const hot={...room,temperature:60}
const narrow={...room,width:39.8}
const service={...narrow,temperature:60}
const episode:Episode={
  illustrations:fitCuts,
  id:'12-01',title:'The slide that catches after warm-up',poster:[0,.45],
  checks:[
    {set:room,expect:{min:-.05,max:.15,nominal:.05}},
    {set:hot,expect:{slot:40.0368,width:40.07784,min:-.1413144,nominal:-.04104,max:.0592344}},
    {set:narrow,expect:{min:.1,nominal:.2,max:.3}},
    {set:service,expect:{min:.0091656,max:.2097144}},
    {set:{...hot,width:39.74},expect:{min:.0693576,nominal:.169632}},
  ],
  scenes:[
    {
      title:'The carriage sticks',
      description:'A printed tongue slides inside a machined slot. The nominal slot is 40.00 mm wide and the tongue is 39.95 mm. Those dimensions refer to 20 °C.',
      shots:[machine(0,room,1,1),detail(1,'warming',room)],
      lines:[
        'A sample carriage glides along its guide on a cool bench.',
        'Warm the assembly and it begins to catch.',
        'Both parts grow when they get warmer.',
        'Why would the space between them shrink?',
      ],decision:ask('predict','Both the slot and tongue expand freely. What determines whether the gap grows or shrinks?',room),
    },
    {
      title:'Start with a whole gap',
      description:'Full clearance is the opening minus the width that enters it. At nominal size the total gap is 0.05 mm. A centered tongue would leave half that amount on each side.',
      shots:[detail(0,'play',room),machine(4,room,1,1)],
      lines:[
        'First find the space available at the drawing temperature.',
        say('Subtract 39.95 mm from 40.', 'Subtract thirty nine point nine five millimeters from forty.'),
        say('The full gap is 0.05 mm.', 'The full gap is zero point zero five millimeters.'),
        'That space can move from one side of the tongue to the other.',
        'Count it just once.',
      ],
    },
    {
      title:'Try the worst pair',
      description:'The slot can differ from nominal by 0.02 mm either way. The printed width can differ by 0.08 mm. To minimize clearance, use the smallest opening and the widest tongue.',
      shots:[diagram(0,room,1,1),detail(1,'tight',room)],
      lines:[
        'The dimensions on a drawing allow a range of actual parts.',
        say('The slot can be 0.02 mm smaller.', 'The slot can be zero point zero two millimeters smaller.'),
        say('The printed tongue can be 0.08 mm wider.', 'The printed tongue can be zero point zero eight millimeters wider.'),
        'Suppose those two parts arrive together.',
        'What clearance remains at room temperature?',
      ],decision:ask('calculate','Subtract the largest allowed tongue width from the smallest allowed opening. What would a negative gap mean?',room,'diagram'),
    },
    {
      title:'A negative gap',
      description:'The tightest pair has a 39.98 mm opening and a 40.03 mm tongue. The gap is −0.05 mm. The loosest pair has +0.15 mm. The range crosses zero.',
      shots:[trace(0,0,room),diagram(3,room,1,1)],
      lines:[
        say('The smallest opening is 39.98 mm.', 'The smallest opening is thirty nine point nine eight millimeters.'),
        say('The largest tongue reaches 40.03 mm.', 'The largest tongue reaches forty point zero three millimeters.'),
        'Those ideal shapes overlap. We call that interference.',
        'Other allowed pairs have room to slide.',
        'A successful sample on the bench tells us very little about the tightest combination.',
        say('At the tight end, the gap is −0.05 mm. At the loose end we have +0.15 mm.', 'At the tight end, the gap is minus zero point zero five millimeters. At the loose end we have plus zero point one five millimeters.'),
      ],
    },
    {
      title:'The opening grows too',
      description:'For a 40 K rise, the nominal slot expands by 0.0368 mm at 23 µm/(m·K). The nominal tongue expands by 0.12784 mm at 80 µm/(m·K). The nominal gap becomes −0.04104 mm.',
      shots:[sweep(0,'temperature','nominal',20,60,room),machine(2,hot,1,1),detail(4,'gain',hot)],
      lines:[
        'Now follow a nominal pair as both parts warm.',
        'Multiply each original size by its own expansion coefficient and temperature rise.',
        'Even the opening in a freely expanding frame gets wider.',
        'But the printed tongue grows more than three times as much here.',
        'Its extra growth consumes the starting gap and then some.',
        say('Take a 40 K rise. Frame and tongue expand by 23 and 80 parts per million per K.', 'Take a forty kelvin rise. Frame and tongue expand by twenty three and eighty parts per million per kelvin.'),
        say('The slot gains about 37 micrometers. The tongue gains about 128.', 'The slot gains about thirty seven micrometers. The tongue gains about a hundred and twenty eight.'),
      ],
    },
    {
      title:'Leave a margin for the hot end',
      description:'Reducing the nominal printed width to 39.80 mm gives 0.10 mm minimum clearance at 20 °C. At 60 °C that minimum falls to 0.00917 mm. The screen excludes form and alignment errors.',
      shots:[diagram(0,narrow,1,1),pair(2,'min','At the bench',narrow,'After warm-up',service),trace(4,0,service)],
      lines:[
        say('Reduce the nominal tongue to 39.80 mm.', 'Reduce the nominal tongue to thirty nine point eight millimeters.'),
        'Repeat the expansion with the tightest allowed pair.',
        say('At 60 degrees Celsius, barely 9 micrometers remain.', 'At sixty degrees Celsius, barely nine micrometers remain.'),
        'Surface texture or a slight alignment error could use up that margin.',
        'What would you measure before promising a smooth slide?',
        'Check the tightest gap along the full guide at the intended temperature.',
      ],
    },
  ],
}
export default episode
