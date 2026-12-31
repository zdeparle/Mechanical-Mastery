import { ask, detail, machine, pair, say, sweep, trace, type Episode } from '../storyboard'

import { coolingGap, coolingLaw, lastCoolingRate, oneTau, identifyFlow, poweredLimit } from '../art/cooldownCase'

const first={h:20,fins:375,emissivity:0,power:0,ambient:20,start:80,duration:60,trace:0}
const next={...first,duration:120}
const powered={...first,power:10}
const guess={...first,trace:1,h:12}
const fit={...guess,h:24}
const flat={...fit,start:20}
const episode:Episode={
  id:'11-04',title:'The cooldown fingerprint',poster:[0,.41],
  illustrations:{coolingGap,coolingLaw,oneTau,identifyFlow,poweredLimit},
  checks:[
    {set:first,t:0,expect:{T:80,air:60,tau:60,net:-60}},
    {set:first,expect:{T:42.07276647,net:-22.07276647,time:60}},
    {set:next,expect:{T:28.120117,time:120}},
    {set:powered,expect:{T:48.39397206,time:60,air:28.39397206,net:-18.39397206}},
    {set:guess,expect:{T:52.92869817,tau:100,error:11.016087}},
    {set:fit,expect:{T:38.071653,tau:50,error:0}},
    {set:flat,expect:{T:20,error:0,net:0}},
    {set:{...flat,h:5},expect:{T:20,error:0}},
  ],
  scenes:[
    {
      title:'The minute after shutdown',
      description:'The simulated camera case cools from 80 °C to about 42 °C in its first minute without power. The air stays at 20 °C and the fan setting stays fixed.',
      shots:[machine(0,first),machine(3,first,1,1)],
      lines:[
        'Power off. Leave the fan running.',
        say('The case starts at 80 °C in a 20 °C room.', 'The case starts at eighty degrees Celsius in a twenty degree room.'),
        say('A minute later the case is down to about 42 °C.', 'A minute later the case is down to about forty two degrees.'),
        {text:'Leave the fan alone for one more minute.',pause:.42},
        'Should you expect the same drop again?',
      ],
      decision:ask('predict','Will the second minute remove more, less or the same amount of heat as the first?',first),
    },
    {
      title:'What drives the cooling?',
      description:'The graph extends to two minutes. A reference at 20 °C marks the air temperature. The vertical gap between the case temperature and the reference gets smaller.',
      shots:[detail(0,'coolingGap',next),machine(3,next,.5,1)],
      lines:[
        'Look at the gap between the two lines.',
        'That gap is the temperature difference driving convection.',
        'The smaller it gets, the less heat the same airflow carries away per second.',
        say('After 2 min the case is still near 28 °C.', 'After two minutes the case is still near twenty eight degrees.'),
        'The second drop was much smaller.',
      ],
    },
    {
      title:'A rate that keeps changing',
      description:'The model treats the case as one uniform temperature. Its effective convecting area is 0.050 m². With h at 20 W/(m²·K), the case loses one watt for every kelvin above ambient.',
      shots:[machine(0,first,0,0),detail(1,'coolingLaw',first),machine(5,first,1,1,lastCoolingRate(first))],
      lines:[
        'Treat the case as one temperature. For now, ignore radiation.',
        say('The fins and base give 0.050 m² of effective area.', 'The fins and base give five hundredths of a square meter of effective area.',.91),
        say('Use a film coefficient of 20 W/(m²·K).', 'Use a film coefficient of twenty watts per square meter per kelvin.',.91),
        'Multiplying those two numbers gives a watt per kelvin.',
        say('At shutdown the 60 K difference drives 60 W of cooling.', 'At shutdown the sixty kelvin difference drives sixty watts of cooling.'),
        'A minute later, just over twenty two watts leave the case.',
      ],
    },
    {
      title:'One time constant',
      description:'Heat capacity divided by thermal conductance is 60 s. Every 60 s the excess above room temperature falls to about 37% of its previous value.',
      shots:[detail(0,'oneTau',first),pair(4,'T','One minute',first,'Two minutes',next)],
      lines:[
        say('The case stores 60 J for each kelvin of temperature rise.', 'The case stores sixty joules for each kelvin of temperature rise.'),
        'Divide that heat capacity by the conductance.',
        say('You get 60 s, the cooling time constant.', 'You get sixty seconds, the cooling time constant.'),
        say('After each time constant, about 37% of the excess remains.', 'After each time constant, about thirty seven percent of the excess remains.'),
        'Remember to add the room temperature back before reading the thermometer.',
      ],
    },
    {
      title:'Find the missing coefficient',
      description:'A second simulated curve uses a hidden coefficient. The trial curve at h = 12 W/(m²·K) falls more slowly. Both runs use the same initial temperature, effective area and heat capacity.',
      shots:[trace(0,0,guess),machine(2,guess,0,1)],
      lines:[
        'Here’s a second simulated cooldown. One setting is hidden.',
        'Area and heat capacity stayed fixed.',
        'Compare the early slopes. Our trial case stays hotter.',
        'Which way would you move the convection coefficient?',
      ],
      decision:ask('design','Tune h until the whole simulated cooldown agrees within 0.50 K root mean square error.',guess),
    },
    {
      title:'When the fit tells you nothing',
      description:'At h = 24 W/(m²·K) both curves coincide. A new test starts at room temperature. Every coefficient predicts the same flat line. Returning to the initial conditions with 10 W input changes the eventual case temperature to 30 °C.',
      shots:[sweep(0,'h','error',12,24,guess),machine(2,fit),detail(3,'identifyFlow',flat),detail(6,'poweredLimit',powered),machine(8,powered,1,1)],
      lines:[
        'Raise the coefficient and compare the error across the whole run.',
        say('Both curves coincide at 24 W/(m²·K).', 'Both curves coincide at twenty four watts per square meter per kelvin.'),
        'That fit depends on knowing the area and heat capacity independently.',
        {text:'Now start the test at room temperature.',pause:.66},
        'Every coefficient fits. The flat line can’t tell them apart.',
        'For another test, choose a warm start and check for hot spots in the case.',
        'Return to the original airflow and leave ten watts running.',
        say('Now the case approaches 30 °C, ten degrees above the air.', 'Now the case approaches thirty degrees Celsius, ten degrees above the air.'),
        say('After 1 min we still read 48.4 °C.', 'After one minute we still read forty eight point four degrees Celsius.'),
      ],
    },
  ]
}
export default episode
