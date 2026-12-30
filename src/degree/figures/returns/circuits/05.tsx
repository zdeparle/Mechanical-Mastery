import {drawing,type PairDrawings,ink,paper,red,path,circle,label,arrow} from '../../Ink'

const resistor=(x:number,y:number,a=0)=><g transform={'translate('+x+' '+y+') rotate('+a+')'}>{path('M-28 0h4l4 -8l8 16l8 -16l8 16l8 -16l8 16l4 -8h4',1.9)}</g>
const ground=(x:number,y:number)=><g transform={'translate('+x+' '+y+')'}>{path('M0 0V9 M-14 9H14 M-9 15H9 M-4 21H4',1.8)}</g>
const node=(x:number,y:number)=>circle(x,y,3.4,ink,ink,1)
const source=(x:number,y:number,angle=0)=><g transform={'translate('+x+' '+y+') rotate('+angle+')'}>{circle(0,0,21,paper,ink,1.9)}{path('M-14 0H-4 M-9 -5V5 '+(angle===90?'M9 -5V5':'M4 0H14'),1.9,red)}</g>

export default {
  a:drawing('Relay, coil and resistor',
    'In the closed loop the 40 mH coil at left connects only to the 20 Ω resistor at right. The coil current reference points down into its positive voltage reference. Before transfer the current is +0.30 A.',209,<>
      {path('M128 72 V36 H293 V75 M293 131 V171 H128 V136',1.8)}
      {path('M128 72 a8 8 0 0 1 0 16 a8 8 0 0 1 0 16 a8 8 0 0 1 0 16 a8 8 0 0 1 0 16',2)}
      {resistor(293,103,90)}
      {arrow(128,39,128,66,red,true)}
      {path('M151 62 H163 M157 56 V68 M151 145 H163',2,red)}
      {label(110,36,'before',red,'end',16)}{label(110,58,'+0.30 A',red,'end',17)}
      {label(111,111,'40 mH',ink,'end',18)}{label(316,110,'20 Ω',ink,'start',18)}
      {label(210,197,'passive reference',ink,'middle',16)}
    </>),
  b:drawing('Capacitor on the new supply',
    'After switching, the 1 V source and upper capacitor plate are linked through 3 kΩ. The 2 µF capacitor held 7 V just before the switch. The current reference points toward the capacitor.',216,<>
      {path('M81 100 V55 H177 M233 55 H332 V116 M332 126 V181 H81 V142',1.8)}
      {source(81,121,90)}
      {resistor(205,55)}{path('M310 116 H354 M310 126 H354',2.2)}
      {node(205,181)}{ground(205,181)}
      {arrow(255,55,313,55,red,true)}
      {label(285,34,'i',red,'middle',19)}
      {label(205,34,'3 kΩ',ink,'middle',18)}
      {label(33,127,'1 V',ink,'middle',18)}
      {label(291,128,'2 µF',ink,'end',18)}
      {label(294,156,'7 V before',ink,'end',16)}
    </>)
} satisfies PairDrawings
