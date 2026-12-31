import { ask, detail, diagram, machine, pair, say, sweep, type Episode } from '../storyboard'

import { finGradient, areaLedger, heatSlope, fanTest } from '../art/finBench'

const fins={h:20,fins:500,efficiency:.8,power:20,ambient:25}
const bare={...fins,fins:0}
const low={...fins,efficiency:.4}
const small={...fins,fins:250}
const fast={...small,h:30}
const episode:Episode={
  id:'11-02',title:'A quiet cooling fan',poster:[1,.56],
  illustrations:{finGradient,areaLedger,heatSlope,fanTest},
  checks:[
    {set:bare,expect:{effective:200,source:75,conductance:.4,rise:50}},
    {set:fins,expect:{effective:600,source:41.6666667,conductance:1.2,rise:16.6666667,fins:13.3333333}},
    {set:low,expect:{effective:400,source:50,rise:25}},
    {set:small,expect:{effective:400,source:50,conductance:.8}},
    {set:fast,expect:{effective:400,source:41.6666667,conductance:1.2}},
    {set:{...fins,power:0},expect:{rise:0,source:25}},
  ],
  scenes:[
    {
      title:'Leave the fan alone',
      description:'A 200 cm² bare case dissipates 20 W into air held at 25 °C. With the convection coefficient fixed at 20 W/(m²·K), the base settles at 75 °C.',
      shots:[machine(0,bare),diagram(2,bare,1,1)],
      lines:[
        'Suppose the camera fan is already as loud as the sound crew will allow.',
        say('The bare case is dissipating 20 W.', 'The bare case is dissipating twenty watts.'),
        say('Its base sits 50 K above the studio air.', 'Its base sits fifty kelvins above the studio air.'),
        'We can add thin metal fins without changing the fan setting.',
        {text:'Will a square centimeter at a cool fin tip do as much as one at the base?',pause:.46},
      ],decision:ask('predict','How much cooling should you credit to fin area that stays cooler than the base?',bare,'diagram'),
    },
    {
      title:'Why the tip matters',
      description:'Heat conducts from the base toward the tips and leaves the fins by convection along the way. Fin efficiency compares actual heat flow with a fin held everywhere at base temperature.',
      shots:[machine(0,fins),detail(1,'finGradient',fins)],
      lines:[
        'Look along one fin. Heat travels outward through the metal.',
        'Some leaves for the air before it reaches the tip.',
        'The tip runs cooler, so the local temperature difference is smaller.',
        'Imagine the whole fin held at the hotter base temperature.',
        'Actual heat flow divided by that ideal flow is the fin efficiency.',
      ],
    },
    {
      title:'Count the useful area',
      description:'The base has 200 cm² of exposed surface. At 80% efficiency, a physical fin area of 500 cm² contributes 400 cm² to the effective area. Together they give 0.060 m².',
      shots:[detail(0,'areaLedger',fins)],
      lines:[
        say('Start with 200 cm² of exposed base.', 'Start with two hundred square centimeters of exposed base.'),
        say('Add 500 cm² of fins at 80% efficiency.', 'Add five hundred square centimeters of fins at eighty percent efficiency.'),
        say('The fins count as 400 cm² at the base temperature.', 'The fins count as four hundred square centimeters at the base temperature.'),
        say('That makes 600 cm² in total, or 0.060 m².', 'That makes six hundred square centimeters in total, or six hundredths of a square meter.'),
        say('At 40% efficiency those same fins count as just 200 square centimeters.', 'At forty percent efficiency those same fins count as just two hundred square centimeters.'),
        'A cooler tip reduces the useful area even if all the metal stays in place.',
      ],
    },
    {
      title:'Temperature at steady power',
      description:'Restore 80% fin efficiency. The mean convection coefficient times the 0.060 m² effective area gives 1.20 W/K. A 20 W heat load needs a temperature difference of 16.67 K. The resulting base temperature is 41.67 °C.',
      shots:[detail(0,'heatSlope',fins),pair(4,'source','Bare base',bare,'With fins',fins)],
      lines:[
        say('Back at 80% efficiency, multiply 0.060 m² by the convection coefficient.', 'Back at eighty percent efficiency, multiply six hundredths of a square meter by the convection coefficient.'),
        say('Here we use 20 W/(m²·K).', 'Here we use twenty watts per square meter per kelvin.'),
        say('That buys 1.20 W of cooling per kelvin above the air.', 'That buys one point two watts of cooling per kelvin above the air.'),
        say('Divide 20 W by 1.20 W/K. The required rise is nearly 17 K.', 'Divide twenty watts by one point two watts per kelvin. The required rise is nearly seventeen kelvins.'),
        say('With 25 °C air, the base reaches about 41.7 °C.', 'With twenty five degree air, the base reaches about forty one point seven degrees.'),
      ],
    },
    {
      title:'A smaller enclosure',
      description:'Only 250 cm² of fins fit on a revised case. Fin efficiency stays at 80%. The exposed base still covers 200 cm² and the heat load remains 20 W.',
      shots:[machine(0,small),diagram(2,small,1,1)],
      lines:[
        'A smaller enclosure has room for half as much fin area.',
        'Keep the same efficiency for this estimate.',
        'What coefficient would recover the original cooling performance?',
        'Match the product of coefficient and effective area.',
      ],decision:ask('design','With 250 cm² of fins, restore the original conductance of 1.20 W/K by changing h.',small,'diagram'),
    },
    {
      title:'Test the airflow assumption',
      description:'At 80% fin efficiency, the smaller array at h = 30 W/(m²·K) matches the larger one at h = 20. Both bases reach 41.67 °C. The final trial returns to the larger array at h = 20 but lowers fin efficiency to 40%. Its base reaches 50 °C.',
      shots:[sweep(0,'h','source',20,30,small),pair(1,'source','Larger array',fins,'Smaller array',fast),detail(3,'fanTest',low)],
      lines:[
        say('The smaller array needs 30 W/(m²·K).', 'The smaller array needs thirty watts per square meter per kelvin.'),
        'The two base temperatures agree.',
        'That coefficient describes heat transfer. It doesn’t specify a fan speed.',
        'Now halve the fin efficiency on the larger array. Check how much warmer the base gets.',
        'What temperature and noise measurements would you make before choosing a fan?',
        'Compare base and inlet temperatures at equal power.',
        'Record sound level from the same microphone position in both tests.',
      ],
    },
  ],
}
export default episode
