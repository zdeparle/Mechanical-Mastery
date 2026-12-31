import { ask, detail, diagram, machine, pair, say, sweep, type Episode } from '../storyboard'

import { grayFinish, absoluteScale, fourthPowers, netRadiation } from '../art/graySurface'

const cool={emissivity:.9,surface:80,surroundings:25,area:200}
const low={...cool,emissivity:.3}
const warm={...cool,surroundings:100}
const lowWarm={...warm,emissivity:.3}
const equal={...cool,surface:25}
const episode:Episode={
  id:'11-03',title:'The finish that trades heat',poster:[1,.66],
  illustrations:{grayFinish,absoluteScale,fourthPowers,netRadiation},
  checks:[
    {set:cool,expect:{net:7.809914,emit:15.875269,absorb:8.065355,Ts:353.15,Tw:298.15}},
    {set:low,expect:{net:2.603305}},
    {set:equal,expect:{net:0,emit:8.065355,absorb:8.065355}},
    {set:warm,expect:{net:-3.913466,absorb:19.788735}},
    {set:lowWarm,expect:{net:-1.304489}},
    {set:{emissivity:0},expect:{net:0,emit:0,absorb:0}},
  ],
  scenes:[
    {
      title:'Two arrows at the same temperature',
      description:'A camera case faces a much larger black enclosure. Both start at 25 °C. The case emits radiation toward the wall and absorbs radiation arriving from it.',
      shots:[machine(0,equal),diagram(2,equal,1,1)],
      lines:[
        'There’s no net heat leaving this case by radiation.',
        'Yet both arrows are still there.',
        'The case and the wall have the same temperature. Each sends energy to the other.',
        'Now warm the case while the wall stays cool.',
        'Which arrow will grow?',
      ],decision:ask('predict','At fixed wall temperature and surface finish, what changes when the case heats up?',equal,'diagram'),
    },
    {
      title:'What the finish controls',
      description:'As the case warms to 80 °C, emission rises while absorbed radiation from the wall stays constant. The model considers only radiation from a diffuse gray case inside a uniform black enclosure.',
      shots:[machine(0,cool),detail(2,'grayFinish',cool)],
      lines:[
        'The outgoing arrow grows. The energy absorbed from the wall stays the same.',
        'We’re isolating radiation in a large enclosure.',
        'Emissivity compares this surface with a perfect thermal emitter at its temperature.',
        say('Our finish has an emissivity of 0.90.', 'Our finish has an emissivity of zero point nine.'),
        'In this gray surface model, it also absorbs that fraction of the incident radiation.',
      ],
    },
    {
      title:'Use an absolute scale',
      description:'Converting the case and wall temperatures to kelvins gives 353.15 K and 298.15 K. The radiative balance uses the difference of their fourth powers. The exposed area is 0.020 m².',
      shots:[detail(0,'absoluteScale',cool),detail(3,'fourthPowers',cool)],
      lines:[
        'The emitted power depends on the fourth power of absolute temperature.',
        say('The 80 °C case is at 353.15 K.', 'The eighty degree case is at three hundred fifty three point one five kelvins.'),
        say('The wall is at 298.15 K.', 'The wall is at two hundred ninety eight point one five kelvins.'),
        'Raise each temperature to the fourth power before subtracting.',
        'Multiply by the Stefan–Boltzmann constant, emissivity and exposed area.',
        say('Use 0.020 m² for this panel.', 'Use two hundredths of a square meter for this panel.'),
        say('The constant in SI units is about 5.67 × 10⁻⁸.', 'The constant in S I units is about five point six seven times ten to the negative eighth.'),
        'Fourth powers of the Celsius readings would even spoil the ratio of the rates.',
      ],
    },
    {
      title:'Read the net power',
      description:'The case emits about 15.88 W and absorbs about 8.07 W. The difference is 7.81 W outward. Reducing emissivity from 0.90 to 0.30 divides both contributions by three.',
      shots:[machine(0,cool,1,1),detail(1,'netRadiation',cool),pair(4,'net','Emissivity 0.90',cool,'Emissivity 0.30',low)],
      lines:[
        say('Almost 16 W leaves the case. Just over 8 W is absorbed.', 'Almost sixteen watts leaves the case. Just over eight watts is absorbed.'),
        say('The difference is 7.81 W outward.', 'The difference is seven point eight one watts outward.'),
        'Now try a finish with a third of that emissivity.',
        'Both rates shrink in the same proportion.',
        say('Net radiative cooling drops to about 2.60 W.', 'Net radiative cooling drops to about two point six watts.'),
      ],
    },
    {
      title:'Turn up the wall temperature',
      description:'The case temperature is held at 80 °C. The next test raises the wall to 100 °C. Positive readings denote energy leaving the case.',
      shots:[machine(0,cool,1,1),diagram(2,cool,1,1)],
      lines:[
        'Keep the case at eighty degrees.',
        say('Now imagine the nearby wall is at 100 °C.', 'Now imagine the nearby wall is at a hundred degrees Celsius.'),
        'Before you move that setting, choose a finish to reduce heat entering the case.',
        'Which sign do you expect on the net power reading?',
      ],decision:ask('design','Predict which finish admits less heat from a 100 °C wall. Then set the wall to 100 °C and compare emissivities 0.30 and 0.90.',cool,'diagram'),
    },
    {
      title:'When the heat flows inward',
      description:'With the hotter wall, the original finish absorbs 3.91 W net. The lower emissivity reduces that gain to about 1.30 W. Visible paint color alone cannot establish infrared emissivity.',
      shots:[sweep(0,'surroundings','net',25,100,cool),pair(2,'net','Emissivity 0.90',warm,'Emissivity 0.30',lowWarm)],
      lines:[
        'The incoming rate passes the outgoing rate.',
        say('The original finish now gains about 3.91 W.', 'The original finish now gains about three point nine one watts.'),
        say('The lower emissivity reduces that gain to 1.30 W.', 'The lower emissivity reduces that gain to one point three watts.'),
        'For a real coating, look up its thermal infrared properties.',
        'Two finishes that look equally black to your eye can behave quite differently here.',
        'A useful check is to swap the two temperatures.',
        'The signed rate reverses with exactly the same magnitude.',
      ],
    },
  ],
}
export default episode
