import {drawing,type PairDrawings,ink,paper,red,path,circle,label} from '../../Ink'

const resistor=(x:number,y:number,a=0)=><g transform={'translate('+x+' '+y+') rotate('+a+')'}>{path('M-28 0h4l4 -8l8 16l8 -16l8 16l8 -16l8 16l4 -8h4',1.9)}</g>
const ground=(x:number,y:number)=><g transform={'translate('+x+' '+y+')'}>{path('M0 0V9 M-14 9H14 M-9 15H9 M-4 21H4',1.8)}</g>
const node=(x:number,y:number)=>circle(x,y,3.4,ink,ink,1)
const source=(x:number,y:number,angle=0)=><g transform={'translate('+x+' '+y+') rotate('+angle+')'}>{circle(0,0,21,paper,ink,1.9)}{path('M-14 0H-4 M-9 -5V5 '+(angle===90?'M9 -5V5':'M4 0H14'),1.9,red)}</g>

export default {
  a:drawing('Resistor across an ideal source',
    'External resistors lead away from nodes A and B. The ideal source keeps A 4 V above B. The new 2 kΩ resistor joins those same nodes. No ground is shown at either node.',230,<>
      {path('M24 49 H57 M113 49 H310 V87 M24 178 H57 M113 178 H310 V143 M191 49 V92 M191 134 V178',1.8)}
      {circle(24,49,4)}{circle(24,178,4)}
      {resistor(85,49)}{resistor(85,178)}
      {node(191,49)}{node(191,178)}
      {source(191,113,90)}
      {label(191,34,'A',ink,'middle',18)}{label(191,205,'B',ink,'middle',18)}
      {label(226,119,'4 V',ink,'start',18)}
      {resistor(310,115,90)}
      {label(333,104,'added',red,'start',17)}{label(333,129,'2 kΩ',red,'start',17)}
      {label(87,111,'external',ink,'middle',16)}{label(87,132,'branches',ink,'middle',16)}
    </>),
  b:drawing('Two nodes between rail and ground',
    'From the adjustable rail the line goes through 3 kΩ to A, then through an ideal source to B and through 1 kΩ to ground. The source places A 4 V above B.',170,<>
      {path('M34 84 H69 M125 84 H189 M231 84 H293 M349 84 H385 V103',1.8)}
      {circle(34,84,4)}{resistor(97,84)}{resistor(321,84)}{source(210,84)}
      {node(156,84)}{node(264,84)}{ground(385,103)}
      {label(34,60,'rail',ink,'middle',17)}{label(97,122,'3 kΩ',ink,'middle',18)}{label(321,122,'1 kΩ',ink,'middle',18)}
      {label(156,60,'A',ink,'middle',18)}{label(264,60,'B',ink,'middle',18)}
      {label(210,51,'4 V',red,'middle',18)}
      {label(210,152,'mean at A and B  +6 V',ink,'middle',16)}
    </>)
} satisfies PairDrawings
