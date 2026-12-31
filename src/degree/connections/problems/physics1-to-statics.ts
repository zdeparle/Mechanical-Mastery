import drawings from '../../figures/connections/physics1-to-statics'
import type {Pair} from '../types'

export default {
  drawings,
  from:'physics1', before:'04', to:'statics', after:'11',
  title:'Relocating the tow eye on a print stand',
  setup:'A 720 N screen-printing stand has two narrow feet 0.50 m apart on a level floor. Its weight acts midway between them. The front foot is on the right. Each foot has static friction coefficient 0.36. An adjustable overhead balancer pulls vertically upward. A separate tow line pulls horizontally to the right. Model the rigid stand in side view with no other loads.',
  compare:'Keep the second tow height and the 150 N lift. How does moving the lift from the midpoint to the left affect each threshold?',
  reason:'The floor still carries 570 N, so the sliding threshold stays at 205.2 N. Moving the lift left lengthens its arm about the front foot. The pull needed for rear lift falls from 237.5 N to 200 N, putting lift ahead of sliding.',
  recall:{
    kind:'number',
    prompt:'The balancer pulls with 120 N over the midpoint and the tow eye is 0.14 m above the floor. The stand is at rest on both feet under a steady 180 N pull. Treat the given data as exact and let the feet share friction as needed. At this height, what is the maximum increase in the pull before the stand begins to slide?',
    label:'Unused friction capacity', unit:'N', value:36, abs:0,
    slips:[
      {value:216, feedback:'This is the total static capacity. Some of it is needed to balance the existing tow force.'},
      {value:79.2, feedback:'This reserve would apply with the full weight on the floor. The overhead support takes some of that load.'},
    ],
    hint:'Find the total load on the feet first. Subtract the friction already needed from the largest available friction.',
    solution:[
      {text:'The balancer carries part of the weight. The floor supplies the rest.', math:'N=720-120=600\\ \\mathrm N'},
      {text:'The tow line requires 180 N of friction to the left. The two feet together can supply more.', math:'\\mu_s N-180=0.36(600)-180=36\\ \\mathrm N'},
    ],
    check:'At the sliding limit the tow moment about the floor midpoint would be 30.24 N·m. The normal force would shift only 50.4 mm, inside the 250 mm half-base.',
    context:'specified limit',
    limitFeedback:{
      below:'A smaller increase leaves some friction available. Check how much of the combined capacity the existing tow already uses.',
      above:'The proposed pull exceeds the friction the two feet can supply together. Check the load carried by the balancer before subtracting the existing tow.',
    },
  },
  apply:{
    kind:'choice',
    prompt:'The balancer pulls with 150 N at a point 0.15 m left of the midpoint. The horizontal tow force now acts 0.60 m above the floor and grows slowly from zero. Which event occurs first?',
    options:[
      {text:'The stand slides with both feet loaded.', feedback:'Compare the tow force needed for sliding with the smaller pull that brings the rear normal reaction to zero.'},
      {text:'The rear foot lifts before sliding.', feedback:'The pull and the off-center balancer unload the rear foot together. Friction can still hold at lift.'},
      {text:'The front foot lifts before sliding.', feedback:'The elevated rightward pull shifts floor pressure toward the front foot. The off-center upward pull reinforces that shift.'},
      {text:'Rear lift and sliding begin together.', feedback:'Simultaneous onset would require the same pull to reach both limits. At rear lift the front contact still has unused friction.'},
    ],
    correct:1,
    hint:'Take moments about the front foot with the rear reaction set to zero. Compare the resulting pull with the available floor friction.',
    solution:[
      {text:'The upward balancer acts 0.40 m behind the front foot. It helps the tow force lift the rear foot.', math:'T_{\\rm lift}=\\frac{720(0.25)-150(0.40)}{0.60}=200\\ \\mathrm N'},
      {text:'The sliding threshold exceeds that pull. The front contact can still supply all the needed horizontal force when the rear contact unloads.', math:'T_{\\rm slide}=0.36(720-150)=205.2\\ \\mathrm N'},
    ],
    check:'Centering the same 150 N balancer would raise the lift threshold to 237.5 N without changing the sliding limit. That mounting would slide first.',
  },
} satisfies Pair
