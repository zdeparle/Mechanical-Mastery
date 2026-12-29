import {drawing,arrow,circle,label,path,rect,gray,ink,inside,paper,red,wash,type Figures} from '../Ink'

export default {
  'example-2':drawing("One electrical allowance for two loads",
    "A 260 kW electrical allowance feeds the heat pump and its 20 kW pumps. The heat pump can supply 850 kW at COP 3. Boiler heat enters the same thermal service through a separate branch. The required heating rate is 900 kW.",246,<>
    {path('M19 73H122 M78 73V184H122',1.9)}
    {circle(78,73,3,ink,ink)}
    {label(66,26,'Electrical')}{label(66,52,'260 kW',inside)}
    {rect(122,30,125,86)}
    {label(184,53,'Heat pump')}{label(184,79,'850 kW')}{label(184,102,'COP 3',inside)}
    {rect(122,152,125,64)}
    {label(184,178,'Pumps')}{label(184,201,'20 kW',inside)}
    {rect(288,152,111,64,wash)}
    {label(344,178,'Boiler')}{label(344,201,'η = 0.90',inside)}
    {arrow(247,73,403,73,red,false)}
    {arrow(343,152,343,73,red,false)}
    {circle(343,73,3,red,red)}
    {label(343,52,'900 kW',red)}
  </>),
  'assignment':drawing("Separate steam and hot-water services",
    "The heat pump can only serve water. The existing boiler plant can supply both water and steam. Steam demand stays at 150 kW while water demand changes from 600 kW in mild conditions to 900 kW in cold conditions. The two services remain separate.",268,<>
    {rect(21,29,130,87,wash)}
    {label(86,52,'Heat pump')}{label(86,78,'700 mild',inside)}{label(86,101,'600 cold',inside)}
    {rect(21,169,130,46,wash)}
    {label(86,198,'Boilers')}
    {path('M151 72H251 M151 201H251 M151 181H198V72',1.8)}
    {circle(198,72,3,ink,ink)}
    {arrow(198,154,198,96,ink,true,1.6)}
    {arrow(215,72,251,72,ink,true,1.6)}
    {arrow(215,201,251,201,ink,true,1.6)}
    {rect(251,29,144,87,paper,red)}
    {label(323,52,'Hot water',red)}{label(323,78,'600 mild')}{label(323,101,'900 cold')}
    {rect(251,169,144,46,paper,red)}
    {label(323,198,'Steam 150',red)}
    {label(206,251,'Thermal rates in kW',gray)}
  </>),
} satisfies Figures
