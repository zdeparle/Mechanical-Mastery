import type {Bridge} from './author'
import {decide} from '../teaching'

const statics='https://engineeringstatics.org/'

export default [
  {
    id:'04-01',
    title:'Which spring anchor turns the latch open?',
    scene:'A latch opens counterclockwise. Its spring pin lies 48 mm right and 36 mm above the pivot. From that pin, anchor A is 30 mm right and 40 mm up. Anchor B is 40 mm right and 30 mm up. Which mounting gives an opening moment with a 125 N pull?',
    estimate:'The spring spans 50 mm in either position. The steeper spring gives more upward pull and less rightward pull.',
    steps:[
      'At A, the spring pulls the pin right with 125 × 30/50 = 75 N and up with 100 N.',
      'The upward component opens the latch. The rightward component closes it. The moment is 48 × 100 − 36 × 75 = 2,100 N·mm, or +2.10 N·m.',
      'B swaps the components. Its moment is 48 × 75 − 36 × 100 = 0 N·mm.',
    ],
    check:'Extend the line from B through the pin. It passes through the pivot, leaving zero perpendicular arm.',
    pivot:decide(
      'Lower B by 4 mm. The spring stays taut. Which way does it now tend to turn the latch?',
      'Clockwise, toward closed.',
      'Counterclockwise, because it still pulls up.',
      'The pull now rises 26 mm in 40 mm. The line through the pivot and pin rises 30 mm over that same run. The closing moment wins. Raising the anchor above that line would give an opening moment.',
      'Compare the slopes of the pull and the line through the pivot and pin.',
    ),
    source:{label:'Engineering Statics §4.3, moments of force components',url:statics+'varignons-theorem.html'},
    connection:'01-02',
  },
  {
    id:'04-02',
    title:'Can the right roller carry the contact load?',
    scene:'A 420 N drum rests between two smooth rollers. Each pushes up and inward at 45° to vertical through the drum center. A horizontal actuator pushes right through the center with 126 N. The test plan caps each roller force at 350 N. Does this setup pass?',
    estimate:'The right roller alone can push left. It will carry more than half the weight vertically.',
    steps:[
      'Call the upward components L and R. At 45° each horizontal component has the same magnitude as its vertical partner.',
      'Vertical balance gives L + R = 420 N. Horizontal balance gives R − L = 126 N. Thus R = 273 N and L = 147 N.',
      'The right roller supplies 273 N up and 273 N left. Compare the resultant, 273√2 ≈ 386 N, with the 350 N cap. The right roller fails this check.',
    ],
    check:'Every force passes through the center, so none adds a turning moment there.',
    pivot:decide(
      'Ignore the test cap. At a 462 N push, can the drum remain seated on both rollers?',
      'No. The left contact opens.',
      'Yes. The right roller just carries more load.',
      'The balance equations give L = (420 − 462)/2 = −21 N. A smooth roller below the drum cannot pull downward. At a push below 420 N both rollers can still push.',
      'Add and subtract the component balances. What sign does the left component need?',
    ),
    source:{label:'Engineering Statics §5.4, equilibrium in two dimensions',url:statics+'Chapter_05-2d-rigid-body-equilibrium.html'},
    connection:'03-01',
  },
  {
    id:'04-03',
    title:'Can one diagonal cable brace the rack?',
    scene:'Two 0.50 m vertical posts stand 1.20 m apart on separate foundation pins. A level bar joins their tops. A taut cable joins the left foot to the upper right joint. All joints are pins. Ignore weight. A 384 N load acts right at the upper left joint. Is a 400 N cable limit enough?',
    estimate:'The cable must resist the sideways load while also pulling down. Its tension will exceed 384 N.',
    steps:[
      'Isolate the top bar with both joints. The cut crosses two vertical posts and the cable. Only the cable can resist the horizontal load.',
      'The diagonal spans √(1.20² + 0.50²) = 1.30 m. Its leftward component is tension times 1.20/1.30. Balance requires 384 × 1.30/1.20 = 416 N, over the limit.',
    ],
    check:'Its downward component is 160 N. The ratio 160/384 matches the cable slope of 0.50/1.20. The right post supplies the balancing upward force.',
    pivot:decide(
      'Replace the load with 192 N to the left at that same joint. Can the original cable now brace the rack?',
      'No. The cable goes slack as the rack sways left.',
      'Yes. Half the original tension fits the limit.',
      'The top assembly now needs a rightward reaction. The installed cable can only pull it left. A cable from the right foot to the upper left joint would pull the correct way and need 208 N.',
      'Draw an arrow from the top cable eye toward its lower anchor. Can tension reverse that arrow?',
    ),
    source:{label:'Engineering Statics §6.5, method of sections',url:statics+'method-of-sections.html'},
    connection:'04-02',
  },
  {
    id:'04-04',
    title:'Will an upward pull make the case slide before it tips?',
    scene:'A rigid 660 N instrument case rests on a level floor. Its 0.90 m base extends 0.42 m right of the weight line. A cable pulls from 1 m above the right edge. Tension T gives 0.8T right and 0.6T up. With static friction coefficient 0.50, slowly raise T. Which motion starts first?',
    estimate:'The vertical component acts through the tipping edge. It still reduces the force pressing the case into the floor.',
    steps:[
      'Vertical balance leaves a normal force of 660 N − 0.6T. Impending slip requires 0.8T = 0.50(660 N − 0.6T), giving T = 300 N.',
      'At lift, the right edge takes the whole floor reaction. Balance moments there. T would need to reach 660 N × 0.42 m ÷ (0.8 × 1 m) = 346.5 N.',
    ],
    check:'Sliding comes first. With 480 N normal force, friction reaches 240 N. The overturning moment is 240 N·m, below the restoring 277.2 N·m.',
    pivot:decide(
      'Route the cable horizontally from the same fitting and repeat from rest. Which motion starts first?',
      'The left edge lifts first.',
      'The case still slides first.',
      'The horizontal pull leaves the full 660 N on the floor, allowing 330 N before slip. Only 277.2 N at the fitting is needed to lift the left edge. The upward component in the original test reduced friction enough to reverse that order.',
      'Compute both thresholds again. Which one depends on how hard the case presses on the floor?',
    ),
    source:{label:'Engineering Statics §9.2, slipping and tipping',url:statics+'Chapter_09-slipping-vs--tipping.html'},
    connection:'04-01',
  },
] satisfies Bridge[]
