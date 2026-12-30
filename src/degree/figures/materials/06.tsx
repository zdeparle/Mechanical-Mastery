import {drawing,label,path,circle,paper,ink,gray,inside,type Figures} from '../Ink'

export default {
  'problem-1':drawing('Compositions on a tie line',
    'At this temperature the phase endpoints are 30 and 70 weight percent B. The bulk composition is 44 weight percent B, between the two endpoints. All three positions use the same linear scale.',172,<>
    {path('M30 89H390',1,gray)}
    {path('M50 89H370',3,ink)}
    {path('M50 79V99M130 82V96M210 82V96M290 82V96M370 79V99',1.4,gray)}
    {circle(50,89,4,paper,ink,2)}{circle(370,89,4,paper,ink,2)}
    {path('M162 47V94',1.5,inside)}
    {circle(162,89,4,inside,inside)}
    {label(50,67,'α')}{label(370,67,'β')}
    {label(162,33,'Alloy · 44',inside)}
    {label(50,119,'30')}{label(130,119,'40')}{label(210,119,'50')}{label(290,119,'60')}{label(370,119,'70')}
    {label(210,156,'Composition (wt% B)',gray)}
  </>),
  'example-1':drawing('One composition between two phases',
    'At the given temperature a horizontal tie line joins α of 20 wt% B to β of 80 wt% B. The bulk alloy contains 35 wt% B. The axis is composition. No phase amounts are shown.',193,<>
    {path('M55 91H361',2.5,ink)}
    {path('M131.5 46V130',1.2,inside,'none','5 4')}
    {label(55,67,'α')}{label(361,67,'β')}{label(131.5,33,'Bulk',inside)}
    {circle(55,91,4,ink,ink)}{circle(361,91,4,ink,ink)}{circle(131.5,91,5,paper,inside,2)}
    {label(55,121,'20')}{label(361,121,'80')}{label(131.5,151,'35',inside)}
    {label(208,181,'Composition (wt% B)',gray)}
  </>),
  'example-2':drawing('Compositions at the eutectic',
    'On a single composition scale the limiting tie line above the eutectic runs from α at 10 to liquid at 60 wt% B. Just below, it runs from α at 10 to β at 90 wt% B. The bulk line at 30 wt% crosses both intervals.',265,<>
    {path('M55 85H245M55 184H359',2.5)}
    {path('M131 21V207',1.3,inside,'none','6 4')}
    {label(116,28,'Bulk',inside,'end')}
    {label(55,63,'α')}{label(245,63,'Liquid')}
    {label(55,164,'α')}{label(359,164,'β')}
    {circle(55,85,4,ink,ink)}{circle(55,184,4,ink,ink)}
    {circle(245,85,4,ink,ink)}{circle(359,184,4,ink,ink)}
    {label(55,111,'10')}{label(245,111,'60')}
    {label(55,213,'10')}{label(359,213,'90')}
    {label(324,88,'Above',gray)}
    {label(131,232,'30',inside)}{label(248,243,'wt% B',gray)}
    {label(253,168,'Below',gray)}
  </>)
} satisfies Figures
