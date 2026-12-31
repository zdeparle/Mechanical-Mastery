import { printCuts } from '../art/film-tolerance'
import { ask, detail, diagram, machine, pair, say, sweep, type Episode } from '../storyboard'

const slide={bead:.45,paths:4,pocket:36.2,cad:39.9,shrink:.5,tolerance:.08}
const wide={...slide,cad:40.1}
const fine={...slide,bead:.42}
const coarse={...slide,bead:.43}
const cold={...slide,shrink:0}
const episode:Episode={
  illustrations:printCuts,
  id:'12-03',title:'A pocket between two printed walls',poster:[1,.51],
  checks:[
    {set:slide,expect:{width:39.7005,wall:1.71025,required:1.8,margin:-.08975,min:.1995,max:.3995}},
    {set:wide,expect:{wall:1.80975,min:.0005,max:.2005}},
    {set:fine,expect:{required:1.68,margin:.03025}},
    {set:coarse,expect:{required:1.72,margin:-.00975}},
    {set:cold,expect:{margin:.01,min:0,max:.2}},
  ],
  scenes:[
    {
      title:'The slider fits the guide',
      description:'A printed slide has a centered pocket and two narrow walls. The outer width fits the guide. Each wall must also have room for four complete toolpaths.',
      shots:[machine(0,slide,1,1),diagram(3,slide,1,1)],
      lines:[
        'The slide fits between its guides, but the print plan has a problem.',
        'Look along either side of the central pocket.',
        'We want four full perimeter paths in each wall.',
        'If we widen the body to give them room, which dimension needs another check?',
      ],decision:ask('predict','Would a wider outside dimension help both the wall requirement and the tightest sliding fit?',slide,'diagram'),
    },
    {
      title:'From the file to the finished part',
      description:'The drawing width is 39.90 mm. At 0.50% shrinkage the nominal finished width is 39.7005 mm. A separate ±0.08 mm process bound applies after shrinkage.',
      shots:[detail(0,'shrink',slide)],
      lines:[
        'We need the finished width, including our allowance for shrinkage.',
        say('The design file calls for 39.90 mm.', 'The design file calls for thirty nine point nine millimeters.'),
        'Suppose the print loses half a percent of that width.',
        'Multiply by the fraction left after shrinkage.',
        say('Subtract the full 0.08 mm process bound for the smallest body.', 'Subtract the full zero point zero eight millimeter process bound for the smallest body.'),
        say('We have about 39.62 mm left.', 'We have about thirty nine point six two millimeters left.'),
      ],
    },
    {
      title:'The thinnest pair of walls',
      description:'The maximum finished pocket is 36.20 mm wide and centered. Subtract its width from the smallest outside dimension and divide the remainder between the two walls.',
      shots:[detail(0,'split',slide),machine(3,slide,1,1)],
      lines:[
        'Use the largest permitted pocket. Its size already refers to the finished part.',
        'Subtract the pocket from the narrowest body.',
        'Because the pocket is centered, each wall gets half of what remains.',
        say('Each full path needs a pitch of 0.45 mm.', 'Each full path needs a pitch of zero point four five millimeters.'),
        'Do four fit on either side?',
      ],decision:ask('calculate','Compare one wall of a 39.6205 mm body around a 36.20 mm pocket with the pitch required by four paths.',slide),
    },
    {
      title:'Check the outside fit',
      description:'About 1.710 mm of wall is available, while four paths need 1.80 mm. A 40.10 mm outside width in the file provides enough wall but leaves a tight gap of only 0.0005 mm.',
      shots:[detail(0,'tracks',slide),sweep(2,'cad','margin',39.9,40.1,slide),detail(4,'fitMargin',wide)],
      lines:[
        say('We have about 1.71 mm. The paths need 1.80.', 'We have about one point seven one millimeters. The paths need one point eight.'),
        'The wall is short by roughly ninety micrometers.',
        'Increase the drawing width by two tenths of a millimeter.',
        'We gain the wall thickness we needed.',
        'The tightest sliding gap almost disappears.',
        say('The closest pair has just 0.0005 mm of gap. We need at least 0.10 mm.', 'The closest pair has just zero point zero zero zero five millimeters of gap. We need at least zero point one millimeters.'),
      ],
    },
    {
      title:'A setting inside the wall',
      description:'Keeping the original body, the largest theoretical pitch is 1.71025/4 mm. Available pitch settings advance in 0.01 mm increments. Both outer fit limits stay fixed.',
      shots:[machine(0,slide,1,1),detail(1,'limit',slide),diagram(3,slide,1,1)],
      lines:[
        'Restore the original body width and leave the guides alone.',
        'Divide the available wall by the four paths we need.',
        'This gives an upper bound on pitch.',
        'Which way should you round when the next larger step breaks the requirement?',
      ],decision:ask('design','Choose the largest available full-path pitch that fits this wall. Keep all four paths and the original body.',slide,'diagram'),
    },
    {
      title:'Inspect the actual path',
      description:'At a pitch of 0.42 mm, four paths leave 0.03025 mm of margin. At 0.43 mm the wall falls short by 0.00975 mm. This geometric check assumes a centered pocket and a known effective pitch.',
      shots:[pair(0,'margin','Finer pitch',fine,'One step wider',coarse,'diagram'),machine(3,fine,1,1),detail(4,'offset',fine)],
      lines:[
        say('A pitch of 0.42 mm fits with about 30 micrometers to spare.', 'A pitch of zero point four two millimeters fits with about thirty micrometers to spare.'),
        'One step wider and the fourth path runs out of room.',
        'The ideal pitch is only an estimate of how a slicer places neighboring lines.',
        'Inspect the proposed toolpath and print a test wall.',
        'A pocket shifted to one side would make one wall thinner.',
        'Which alignment tolerance is missing from this calculation?',
        'Specify the position of the pocket center relative to the outer faces.',
        'An offset takes space from one wall and gives it to the other.',
      ],
    },
  ],
}
export default episode
