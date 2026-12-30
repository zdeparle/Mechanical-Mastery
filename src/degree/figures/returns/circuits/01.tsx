import {drawing,type PairDrawings,ink,paper,wash,red,path,rect,circle,label,arrow} from '../../Ink'

const node=(x:number,y:number)=>circle(x,y,3.4,ink,ink,1)

export default {
  a:drawing('Terminal references before the swap',
    'External circuit leads continue to the right. The voltage reference places plus at A and minus at B before the leads reverse. The current reference points into A. Its signed reading is −1.5 A and the device absorbs +9 W.',191,<>
      {rect(47,49,127,92,wash,ink,6)}
      {label(110,90,'DC device',ink,'middle',18)}{label(110,118,'+9 W',ink,'middle',18)}
      {path('M174 72 H385 M174 119 H385',1.8)}
      {node(190,72)}{node(190,119)}{node(326,72)}{node(326,119)}{circle(385,72,4)}{circle(385,119,4)}
      {label(189,60,'A',ink,'middle',18)}{label(189,143,'B',ink,'middle',18)}
      {arrow(292,72,223,72,red,true)}
      {label(258,36,'−1.5 A',red,'middle',18)}
      {circle(326,95.5,23.5,paper,ink,1.7)}{label(326,102,'V',ink,'middle',19)}
      {path('M344 51 H356 M350 45 V57 M344 139 H356',2,red)}
      {label(254,169,'current reference into A',ink,'middle',16)}
    </>),
  b:drawing('Current through a two-terminal port',
    'The potential at A is +8 V relative to B. Over the given 5 s, current of 30 mA leaves the upper terminal A and returns through the lower terminal B.',181,<>
      {rect(45,25,112,127,wash,ink,5)}
      {label(101,79,'port',ink,'middle',20)}
      {label(101,110,'5 s',ink,'middle',18)}
      {path('M157 54 H383 M157 123 H383',1.7)}
      {circle(174,54,4)}{circle(174,123,4)}
      {label(174,40,'A',ink,'middle',18)}{label(174,149,'B',ink,'middle',18)}
      {arrow(225,54,306,54,red)}
      {arrow(306,123,225,123,red)}
      {label(266,37,'30 mA',red,'middle',18)}
      {path('M351 73 H363 M357 67 V79 M351 107 H363',1.9)}
      {label(289,95,'+8 V',ink,'start',18)}
    </>)
} satisfies PairDrawings
