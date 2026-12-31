import type {Bridge} from './author'
import {decide} from '../teaching'

const mit='https://web.mit.edu/16.unified/www/FALL/thermodynamics/notes/'

export default [
  {
    id:'11-01',
    title:'Will a copper strap cool the controller or warm it?',
    scene:'A controller dissipates 12 W through a 2 K/W path to a plate held at 30 °C. A proposed strap adds a 1 K/W path to a motor housing held at 60 °C. Can the controller stay at or below 56 °C with the strap? Assume one steady controller temperature and no other heat paths.',
    estimate:'Without the strap, the controller reaches 30 + 12 × 2 = 54 °C. Compare that with the housing.',
    steps:[
      'Count heat leaving the controller as positive. For controller temperature T in °C, the two paths must satisfy (T − 30)/2 + (T − 60)/1 = 12 W.',
      'Solving gives T = 58 °C. The proposed strap pushes the controller over its limit.',
    ],
    check:'The plate takes 14 W while the housing supplies 2 W. The controller itself still supplies 12 W.',
    pivot:decide(
      'Move the far end of the same strap to a second plate at 30 °C. What steady temperature follows?',
      '38 °C.',
      '42 °C.',
      'Both paths now connect the same two temperatures. Their conductances add to 1.5 W/K, so 12 W needs an 8 K rise. The 42 °C estimate would fit the strap acting alone.',
      'Which cold endpoint does each resistance see now?',
    ),
    source:{label:'MIT Unified Engineering §16.4, thermal resistance circuits',url:mit+'node118.html'},
    connection:'09-03',
  },
  {
    id:'11-02',
    title:'Which heat sink exceeds the temperature limit?',
    scene:'Two identical modules sit in one airstream. Each rejects 24 W entirely to the air. At this flow, each sink transfers 2 W per kelvin of base temperature above its own inlet. Well-mixed air enters the first at 22 °C. Use 0.004 kg/s and constant specific heat 1,000 J/(kg·K). Does either base exceed 38 °C at steady operation?',
    estimate:'The rear inlet draws the whole stream after it mixes. Assume no leakage or heat loss between sinks.',
    steps:[
      'Each base runs 24/2 = 12 K above its inlet. The front base reaches 34 °C.',
      'The air carries 0.004 × 1,000 = 4 W/K. The first 24 W raises its temperature by 6 K.',
      'The rear inlet is 28 °C, so the rear base reaches 40 °C. It misses the limit.',
    ],
    check:'The full stream gains 48/4 = 12 K and exits at 34 °C, still cooler than the rear base.',
    pivot:decide(
      'Reverse the airflow, keeping the same inlet temperature, flow rate and sink performance in either direction. Which module should now run hotter?',
      'The original front module.',
      'The original rear module.',
      'The original front module now receives preheated air. A hot spot that stays on the same module after reversal would point to unequal dissipation or a blocked fin passage.',
      'Trace the path of the incoming 22 °C air after reversal.',
    ),
    source:{label:'MIT Unified Engineering §18.5, heat added to a flowing stream',url:mit+'node131.html'},
    connection:'10-02',
  },
  {
    id:'11-03',
    title:'Can a small hot window reverse the radiation balance?',
    scene:'A 0.040 m² black coupon face is held at 350 K in vacuum. The face sends 25% of its radiation toward a 450 K black window and the rest toward a 290 K black lining. These are its view factors. Does this face gain or lose heat by radiation?',
    estimate:'A weighted temperature average gives 330 K. Radiation weights the hotter window much more strongly.',
    steps:[
      'Calculate the incoming radiation per square meter. By reciprocity, each wall supplies its emitted flux multiplied by its view fraction from the coupon. The surroundings act like a black wall at (0.25 × 450⁴ + 0.75 × 290⁴) raised to the one-quarter power, about 353.16 K.',
      'Take outward power as positive. With σ = 5.67 × 10⁻⁸ W/(m²·K⁴), the exchange is σ × 0.040 × (350⁴ − 353.16⁴) ≈ −1.25 W. The face gains heat.',
    ],
    check:'Cover the window with the cool lining. The wall then sits below the coupon temperature everywhere, so heat leaves.',
    pivot:decide(
      'A black shield at 290 K cuts the window’s share of the view to 10%. Does the coupon still gain radiative heat?',
      'No. The net direction reverses.',
      'Yes. A hotter window remains in view.',
      'The effective wall temperature falls to about 320 K. For balance, the hot fraction f must satisfy f × 450⁴ + (1 − f) × 290⁴ = 350⁴. It takes more than about 23.4% hot view for net heating.',
      'Replace 0.25 and 0.75 with the new view fractions. Which side has the larger fourth power?',
    ),
    source:{label:'MIT Unified Engineering §19.4, black surfaces and view factors',url:mit+'node137.html'},
    connection:'11-01',
  },
  {
    id:'11-04',
    title:'Can one temperature still describe the plate after mounting?',
    scene:'An 8 mm plate cools from a uniform temperature in air. Its conductivity is 4 W/(m·K). Each exposed broad face has h = 60 W/(m²·K). A mounting pad insulates one face completely. Ignore the edges, radiation and internal heating. Does the mounted plate meet the usual Biot number criterion below 0.10 for a single-temperature model?',
    estimate:'The mounting pad leaves the same material to cool through less area. Heat from the back must travel farther.',
    steps:[
      'Divide volume by exposed area to obtain the characteristic length. Two exposed faces give 0.004 m. One exposed face gives 0.008 m.',
      'The Biot number hL/k rises from 0.060 to 0.120. The free plate meets the criterion. The mounted one calls for a check of internal gradients.',
    ],
    check:'A larger Biot number means conduction inside the plate matters more relative to convection outside. The threshold is a modeling guideline.',
    pivot:decide(
      'With one face still insulated, air speed falls and h drops to 30 W/(m²·K). Is the uniform-temperature approximation more or less defensible?',
      'More defensible, although cooling is slower.',
      'Less defensible because cooling takes longer.',
      'The Biot number returns to 0.060. Slower heat removal gives conduction more time to even out temperatures. A short cooldown and a nearly uniform plate are separate objectives.',
      'Which resistance changes when the airflow weakens?',
    ),
    source:{label:'BYU ME 340, lumped capacitance and the Biot criterion',url:'https://www.et.byu.edu/~vps/ME340/TABLES/5.1.pdf'},
    connection:'11-02',
  },
] satisfies Bridge[]
