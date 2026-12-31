import {drawing,ink,paper,inside,path,circle,label} from '../../Ink'

export default drawing('A loaded sampling node',
  'The positive side of source S leads through a series resistor R to the output. A range resistor L and a 2.00 μF capacitor each span the output and common ground. The capacitor starts discharged.',231,<>
    {path('M50 95 V55 H88 l6 -10 12 20 12 -20 12 20 12 -20 12 20 6 -10 H346 V112 M346 125 V182 H50 V143',1.9)}
    {path('M221 55 V80 l-10 6 20 12 -20 12 20 12 -20 12 20 12 -10 6 V182',1.9)}
    {path('M319 112 H373 M319 125 H373',2.5)}
    {circle(50,119,24,paper)}
    {label(50,116,'+',ink,'middle',17)}
    {label(50,138,'−',ink,'middle',17)}
    {label(14,125,'S',ink,'middle',18)}
    {label(123,31,'R',ink,'middle',18)}
    {label(193,124,'L',ink,'middle',18)}
    {label(322,33,'output',inside,'middle',17)}
    {label(296,157,'2.00 μF',ink,'middle',17)}
    {circle(221,55,3.8,ink)}
    {circle(221,182,3.8,ink)}
    {path('M221 182 V202 M204 202 H238 M210 209 H232 M216 216 H226',1.6)}
  </>)
