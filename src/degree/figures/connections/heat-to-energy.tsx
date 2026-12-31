import {drawing,arrow,circle,label,path,rect,gray,green,ink,inside,paper,wash,type PairDrawings} from '../Ink'

export default {
  a:drawing("Air preheater with bypass closed",
    "Exhaust flows left to right at the top of the exchanger. The separate incoming air flows right to left below it. A closed damper blocks the bypass line above both streams.",230,<>
    {label(210,22,'Bypass closed')}
    {path('M86 99V50H189 M231 50H334V99',1.5,gray)}
    {path('M189 40L210 50L189 60Z M231 40L210 50L231 60Z',1.5,ink,wash)}
    {path('M210 39V61',3)}
    {rect(109,77,202,105,paper)}
    {path('M109 130H311',2.5)}
    {arrow(20,99,399,99,inside,true,1.9)}
    {arrow(399,156,20,156,green,true,1.9)}
    {label(46,87,'440 °C',inside)}{label(373,87,'320 °C',inside)}
    {label(210,121,'Gas 10.0 kW/K',inside)}
    {label(210,176,'Air 6.00 kW/K',green)}
    {label(370,181,'150 °C',green)}
    {label(41,205,'Air out')}{label(370,205,'Air in')}
  </>),
  b:drawing("Boiler branch and bypass",
    "Gas entering at the left splits upstream of the boiler. The active branch exchanges heat with boiling water and the bypass rejoins it downstream. The temperature condition is on the branch before the junction.",237,<>
    {label(210,23,'Bypass')}
    {path('M79 102V45H341V102',1.8)}
    {arrow(163,45,244,45,ink,true,1.75)}
    {label(46,86,'460 °C',inside)}
    {path('M18 102H102 M318 102H399',1.8)}
    {circle(79,102,3.5,ink)}{circle(341,102,3.5,ink)}
    {arrow(18,102,62,102,ink,true,1.75)}
    {arrow(354,102,399,102,ink,true,1.75)}
    {rect(102,75,168,100,paper)}
    {path('M102 126H270',2.5)}
    {arrow(102,102,318,102,inside,true)}
    {label(186,93,'Active branch',inside)}
    {label(186,155,'Water 250 °C',green)}
    {path('M186 175V190',1.2,gray)}
    {label(186,210,'1500 kW to water')}
    {circle(292,102,4,paper,inside,2)}
    {path('M292 107V129H309',1,inside)}
    {label(313,135,'Branch',inside,'start')}{label(313,159,'outlet',inside,'start')}
  </>)
} satisfies PairDrawings
