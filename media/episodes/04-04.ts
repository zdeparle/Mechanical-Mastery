import { ask, detail, diagram, machine, pair, say, trace, type Episode } from '../storyboard'

import { stageLayout, frictionBudget, tippingMoment, lampAtEdge, lowerDeck } from '../art/stageBalance'

const stage={position:3,push:100,mu:.4,height:2,load:600,prediction:0}
const ramp={...stage,push:500}
const edge={...ramp,position:4}
const tie={...ramp,position:3.6}
const short={...edge,height:1}
const episode:Episode={
  id:'04-04',title:'The edge of the stage',poster:[0,.56],
  illustrations:{stageLayout,frictionBudget,tippingMoment,lampAtEdge,lowerDeck},
  checks:[
    {set:stage,expect:{left:200,right:600,slide:320,tip:500,force:100}},
    {set:ramp,expect:{force:320,left:90,right:710}},
    {set:edge,expect:{force:200,left:0,right:800,slide:320,tip:200}},
    {set:tie,expect:{force:320,slide:320,tip:320,left:0}},
    {set:{...tie,mu:.5},expect:{slide:400,tip:320}},
    {set:short,expect:{tip:400,slide:320,left:20}},
  ],
  scenes:[
    {
      title:'Watch the left foot',
      description:'A rightward push acts two meters above the floor. The stage stands on two unanchored feet four meters apart. A lamp sits one meter inboard of the right foot.',
      shots:[machine(0,stage),machine(2,stage,1,1),detail(4,'stageLayout',stage)],
      lines:[
        'Watch the left foot while the deck takes a sideways push.',
        'The load on that foot falls.',
        'On this stage the feet simply rest on the floor.',
        'They can lose their grip, and either one can lift clear.',
        say('The frame weighs 200 N, centered between feet 4 m apart.', 'The frame weighs two hundred newtons, centered between feet four meters apart.'),
        say('A 600 N lamp sits 1 m in from the right foot.', 'A six hundred newton lamp sits one meter in from the right foot.'),
        say('Push to the right at 2 m high. Static friction coefficient, 0.40.', 'Push to the right at two meters high. The static friction coefficient is zero point four.'),
        'As the push grows, which limit do you expect to reach first?',
      ],decision:ask('predict','Will the stage slide first, or will the left foot lift while the right foot still grips?',stage),
    },
    {
      title:'How much grip is available?',
      description:'The frame weighs 200 N and the lamp weighs 600 N. The feet share 800 N of normal force. Both have the same coefficient of static friction, 0.40.',
      shots:[diagram(0,stage,1,1),detail(2,'frictionBudget',stage)],
      lines:[
        'Treat the whole braced frame as one rigid body.',
        say('Its weight is 200 N. The lamp adds 600 N.', 'Its weight is two hundred newtons. The lamp adds six hundred newtons.'),
        say('The two upward forces must add to 800 N.', 'The two upward forces must add to eight hundred newtons.'),
        say('Both feet have a static friction coefficient of 0.40.', 'Both feet have a static friction coefficient of zero point four.'),
        say('Their combined grip can oppose up to 320 N.', 'Their combined grip can oppose up to three hundred twenty newtons.'),
        'That’s the maximum. For a smaller push, friction only matches the push.',
      ],
    },
    {
      title:'A pivot at the right foot',
      description:'For impending lift, the left normal is zero. About the right foot, the frame contributes 400 N·m and the lamp 600 N·m in the stabilizing direction. A push at two meters would need 500 N to balance those moments.',
      shots:[detail(0,'tippingMoment',stage),machine(5,ramp)],
      lines:[
        'For tipping, imagine the left foot just losing contact.',
        'Take moments about the right foot.',
        say('The frame weight acts 2 m away. The lamp is 1 m away.', 'The frame weight acts two meters away. The lamp is one meter away.'),
        say('Together they resist 1,000 N·m of turning.', 'Together they resist a thousand newton meters of turning.'),
        say('A push 2 m up would need 500 N to match that.', 'A push two meters up would need five hundred newtons to match that.'),
        say('Friction runs out first. At 320 N the left foot still carries 90 N.', 'Friction runs out first. At three hundred twenty newtons the left foot still carries ninety newtons.'),
      ],
    },
    {
      title:'Move the light to the edge',
      description:'The lamp can move directly above the right foot. This removes its stabilizing lever arm without reducing the total normal force. Only the frame weight then resists tipping about that foot.',
      shots:[diagram(0,stage,1,1),detail(1,'lampAtEdge',stage)],
      lines:[
        'Slide the lamp one meter to the right for the next test.',
        'The weight stays the same. The stabilizing arm of the lamp vanishes.',
        'What happens to the sliding threshold?',
        'Calculate the new push that would unload the left foot.',
      ],decision:ask('calculate','Move the lamp to 4 m. At what push will the first limit occur? Identify the limit too.',stage,'diagram'),
    },
    {
      title:'The order reverses',
      description:'With the lamp over the right foot, the lift threshold is 200 N. The slip threshold remains 320 N. The playback stops at first loss of static equilibrium.',
      shots:[machine(0,edge),pair(2,'force','Lamp at 3 m',ramp,'Lamp at 4 m',edge,'diagram')],
      lines:[
        say('Only 400 N·m of stabilizing moment remain.', 'Only four hundred newton meters of stabilizing moment remain.'),
        say('Now the foot lifts at 200 N.', 'Now the foot lifts at two hundred newtons.'),
        'The sliding limit stayed put. The order of the two events reversed.',
        'The calculation stops there. It doesn’t tell us what happens during motion.',
      ],
    },
    {
      title:'Find the changeover',
      description:'The slip limit is constant as the lamp moves. The lift threshold decreases along a straight line. Their crossing gives simultaneous onset in this model.',
      shots:[trace(0,0,stage,false,[0,1]),machine(2,stage)],
      lines:[
        'Plot the two thresholds against lamp position.',
        'Follow the falling line to its crossing with the friction limit.',
        'Can you make both limits occur together?',
      ],decision:ask('design','Set the lamp position so both limits equal 320 N. Increase the commanded push to check.',stage),
    },
    {
      title:'A different push height',
      description:'The thresholds match at 3.60 m. Lowering the application height changes the moment from the push. At one meter above the floor even an edge lamp reaches sliding before lift.',
      shots:[machine(0,tie,1,1,'Lamp at 3.60 m   /   both limits at 320 N'),detail(1,'lowerDeck',short)],
      lines:[
        say('At 3.60 m, both thresholds are 320 N.', 'At three point six meters, both thresholds are three hundred twenty newtons.'),
        'Try the lamp at the edge again, this time pushing lower.',
        'Which line on the graph moved? Explain it using the arm of the push.',
        say('Halving the push height doubles the lift threshold to 400 N.', 'Halving the push height doubles the lift threshold to four hundred newtons.'),
        'Grip is unchanged, so sliding now comes first.',
      ],
    },
  ],
}
export default episode
