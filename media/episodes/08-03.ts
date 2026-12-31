import { separationCuts } from '../art/film-transmission'
import { ask, detail, diagram, machine, pair, say, trace, type Episode } from '../storyboard'

const joint={load:8,preload:12,fraction:.25}
const idle={...joint,load:0}
const equal={...joint,load:12}
const touch={...joint,load:16}
const open={...joint,load:20}
const stiff={...touch,fraction:.5}
const episode:Episode={
  illustrations:separationCuts,
  id:'08-03',title:'What keeps the faces together?',poster:[0,.65],
  checks:[
    {set:idle,expect:{bolt:12,clamp:12,gain:0}},
    {set:joint,expect:{bolt:14,clamp:6,gain:2}},
    {set:equal,expect:{bolt:15,clamp:3}},
    {set:touch,expect:{bolt:16,clamp:0,threshold:16}},
    {set:open,expect:{bolt:20,clamp:0,gain:8}},
    {set:stiff,expect:{bolt:20,clamp:4,threshold:24}},
  ],
  scenes:[
    {
      title:'Pull as hard as the preload',
      description:'One bolt clamps two members together. Its initial tension is 12 kN. An external force will pull the members apart along the axis of the bolt.',
      shots:[machine(0,idle),diagram(3,idle,1,1)],
      lines:[
        'Imagine trying to slide a feeler gauge between the two halves of this joint.',
        say('The bolt squeezes them together with 12 kN.', 'The bolt squeezes them together with twelve kilonewtons.'),
        'Apply a pull of exactly the same size along the bolt axis.',
        'Is that enough to open a gap?',
      ],decision:ask('predict','If the separating force equals the original bolt tension, will the faces still press together?',idle,'diagram'),
    },
    {
      title:'Two forces on one half',
      description:'On one isolated half, the bolt pulls toward the joint. The compressed faces push apart in the same direction as the external pull. Bolt tension equals external pull plus remaining clamp.',
      shots:[diagram(0,idle,1,1),detail(2,'balance',joint),machine(4,joint,.6,1)],
      lines:[
        'Isolate the upper half of the joint.',
        'The bolt pulls it down. The compressed lower face pushes it up.',
        'Our applied pull also points up.',
        'For balance, bolt tension must equal that pull plus the remaining contact force.',
        'We need one more relation to find both unknowns.',
      ],
    },
    {
      title:'The bolt stretches as the members relax',
      description:'While contact persists, the bolt elongates by the same amount that member compression decreases. The bolt stiffness divided by total stiffness gives its fraction of the additional load.',
      shots:[detail(0,'recovery',joint),trace(4,0,joint)],
      lines:[
        'Represent the bolt and the clamped members as two springs.',
        'While they stay in contact, the bolt stretches as the compressed members recover.',
        'The changes in length have equal magnitude.',
        'Each spring changes its force by its own stiffness times that motion.',
        'Here the bolt contributes a quarter of the total stiffness.',
        'It picks up a quarter of the applied pull.',
      ],
    },
    {
      title:'Check both sides of the balance',
      description:'An 8 kN external pull adds 2 kN to bolt tension and removes 6 kN of clamp. The difference between 14 kN of tension and 6 kN of remaining compression equals the pull.',
      shots:[machine(0,joint),diagram(3,joint,1,1),diagram(5,equal,1,1)],
      lines:[
        say('Pull with 8 kN. The bolt picks up 2.', 'Pull with eight kilonewtons. The bolt picks up two.'),
        say('The remaining 6 kN relieves compression.', 'The remaining six kilonewtons relieves compression.'),
        say('That leaves 14 kN in the bolt and 6 at the faces.', 'That leaves fourteen kilonewtons in the bolt and six at the faces.'),
        'Subtract them. We recover the applied pull.',
        'Now match the pull to the original preload.',
        say('We still have 3 kN of clamp. How much pull would use it all?', 'We still have three kilonewtons of clamp. How much pull would use it all?'),
      ],decision:ask('calculate','If each additional kilonewton removes 0.75 kN of clamp, at what total pull does compression reach zero?',equal,'diagram'),
    },
    {
      title:'The contact force reaches zero',
      description:'The threshold is 12/0.75 = 16 kN. After contact is lost, the faces cannot carry tension. The bolt then takes the full external pull. The model predicts no gap width.',
      shots:[diagram(0,touch,1,1),detail(2,'contact',open),machine(4,open,1,1)],
      lines:[
        'Divide the preload by three quarters.',
        say('At 16 kN, compression runs out.', 'At sixteen kilonewtons, compression runs out.'),
        'The faces can push against one another. They can’t pull each other back.',
        'Past that point, every extra unit of force goes into the bolt.',
        'We can identify separation here. We would need another model for the gap width.',
        say('At 20 kN of pull, the bolt carries all 20 and the clamp reads zero.', 'At twenty kilonewtons of pull, the bolt carries all twenty and the clamp reads zero.'),
        'Continuing the original straight line would give a fictitious tensile contact.',
      ],
    },
    {
      title:'A changed stiffness ratio',
      description:'With a bolt share of one half, a 16 kN pull now leaves 4 kN of clamp. The bolt tension rises to 20 kN and the separation threshold moves to 24 kN.',
      shots:[pair(0,'clamp','Quarter share',touch,'Half share',stiff),pair(2,'bolt','Quarter share',touch,'Half share',stiff,'diagram')],
      lines:[
        'Increase the bolt’s stiffness relative to the members.',
        'A larger share of the pull now goes into the bolt.',
        'That leaves more contact force at the same external load.',
        'What does that trade cost if the pull repeats thousands of times?',
        'A larger share of every load change now reaches the bolt.',
        'We should check the resulting stress range as well as the clamp.',
      ],
    },
  ],
}
export default episode
