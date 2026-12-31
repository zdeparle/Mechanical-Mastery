import { ask, detail, diagram, machine, pair, say, sweep, type Episode } from '../storyboard'

import { freeTrack, lampPivot, plannedStation, heldFoot, thirdSupport } from '../art/lampTrack'

const light={position:3,load:600,span:4}
const roller={...light,position:4}
const over={...light,position:5}
const wide={...over,span:6}
const episode:Episode={
  id:'04-02',title:'The overhanging light',poster:[0,.64],
  illustrations:{freeTrack,lampPivot,plannedStation,heldFoot,thirdSupport},
  checks:[
    {set:light,expect:{left:150,right:450,moment:-1800}},
    {set:roller,expect:{left:0,right:600}},
    {set:over,expect:{left:-150,right:750,moment:-3000}},
    {set:wide,expect:{left:100,right:500}},
    {set:{position:0},expect:{left:600,right:0,moment:0}},
  ],
  scenes:[
    {
      title:'Past the roller',
      description:'A lamp moves along a six-meter track supported by a pin at the left and a roller four meters from the pin. Travel stops directly above the roller, with two meters of track still available.',
      shots:[machine(0,roller,0,.75),machine(2,roller,.75,1)],
      lines:[
        'Watch the two supports as the lamp travels to the right.',
        'The pin on the left carries less and less of the weight.',
        'Stop with the lamp directly over the roller.',
        {text:'The track continues past that support.',pause:.57},
        'If the lamp goes farther, which way must the pin act on the track?',
      ],decision:ask('predict','Beyond the roller, will the force from the anchored pin point up, down or neither?',roller),
    },
    {
      title:'Isolate the track',
      description:'The track is modeled as weightless. The lamp applies 600 N downward at 3 m. The pin at A can supply horizontal and vertical force. The roller at B can push upward.',
      shots:[machine(0,roller,1,.75),detail(1,'freeTrack',light)],
      lines:[
        say('Bring the lamp back to 3 m and park it there.', 'Bring the lamp back to three meters and park it there.'),
        'Draw only the forces on the track. Neglect the track’s own weight.',
        say('The lamp applies 600 N straight down.', 'The lamp applies six hundred newtons straight down.'),
        'The pin can push or pull. The roller can only push up.',
        'There’s no other horizontal force to balance, so the pin’s horizontal force is zero.',
      ],
    },
    {
      title:'Choose a pivot',
      description:'Taking moments about A eliminates the unknown pin force. The roller must counter the lamp’s clockwise moment of 1,800 N·m. Its four-meter arm requires 450 N upward.',
      shots:[detail(0,'lampPivot',light),machine(6,light,1,1,'About B     600 N × 1 m = 150 N × 4 m')],
      lines:[
        'Take moments about the pin. Its own force passes through that point.',
        say('The lamp gives 1,800 N·m clockwise.', 'The lamp gives eighteen hundred newton meters clockwise.'),
        'The roller produces the opposing moment with a four meter arm.',
        say('Divide by 4 m to get 450 N upward.', 'Divide by four meters to get four hundred fifty newtons upward.'),
        say('That leaves 150 N for the pin.', 'That leaves one hundred fifty newtons for the pin.'),
        say('Check about the roller. The lamp acts 1 m to its left.', 'Check about the roller. The lamp acts one meter to its left.'),
        say('Its 600 N·m moment balances 150 N at the pin, 4 m away.', 'Its six hundred newton meter moment balances a hundred and fifty newtons at the pin, four meters away.'),
      ],
    },
    {
      title:'One more meter of travel',
      description:'The lamp pauses directly over the roller at 4 m. Its next stop is at 5 m, where its moment about the pin will be 3,000 N·m clockwise.',
      shots:[machine(0,over,.6,.8),detail(1,'plannedStation',over),diagram(3,over,.8,.8,'Parked at 4 m     /     Predict the reactions at 5 m')],
      lines:[
        'Move the light back over the roller. All the weight passes through that support.',
        'Now plan one more meter of travel.',
        say('At 5 m, the lamp produces 3,000 N·m clockwise.', 'At five meters, the lamp produces three thousand newton meters clockwise.'),
        'Use the same roller arm. What force does that leave at the pin?',
      ],decision:ask('calculate','Calculate both signed vertical reactions for the lamp at 5 m. Take upward as positive.',over,'diagram'),
    },
    {
      title:'What the pin must do',
      description:'At the five-meter mark the roller pushes upward with 750 N. The lamp contributes 600 N downward, leaving a required 150 N downward force from the pin. The reactions sum to the lamp weight.',
      shots:[diagram(0,over,.8,1),machine(2,over,1,1),detail(3,'heldFoot',over)],
      lines:[
        say('The roller supplies 750 N upward.', 'The roller supplies seven hundred fifty newtons upward.'),
        'That’s more than the lamp weighs.',
        say('The remaining 150 N must point down.', 'The remaining hundred and fifty newtons must point down.'),
        'The minus sign tells us what the anchor has to do.',
        'A loose foot at that end would lose contact as the lamp crossed the roller.',
      ],
    },
    {
      title:'A wider support spacing',
      description:'Moving the roller to the far end puts the five-meter load back between the supports. The pin now carries 100 N upward. Adding another roller instead would introduce a third unknown vertical force.',
      shots:[sweep(0,'span','left',4,6,over),pair(2,'left','Spacing 4 m',over,'Spacing 6 m',wide,'diagram'),detail(3,'thirdSupport',wide),pair(7,'left','Spacing 4 m',over,'Spacing 6 m',wide,'diagram')],
      lines:[
        'Leave the lamp at five meters. Move the roller to the far end.',
        'The roller now has a longer arm.',
        say('The pin pushes up again, this time with 100 N.', 'The pin pushes up again, this time with a hundred newtons.'),
        'What if we kept both rollers and the pin?',
        'For three contacts, we’d need to know the support heights.',
        'We’d also need to know how the track and supports deform.',
        'Vertical force balance and one moment balance give only two equations.',
        'Taking moments about a different point just combines those equations.',
      ],
    },
  ],
}
export default episode
