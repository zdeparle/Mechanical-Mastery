import {drawing,type PairDrawings,ink,red,path,circle,label} from '../../Ink'

const resistor=(x:number,y:number,a=0)=><g transform={'translate('+x+' '+y+') rotate('+a+')'}>{path('M-28 0h4l4 -8l8 16l8 -16l8 16l8 -16l8 16l4 -8h4',1.9)}</g>
const node=(x:number,y:number)=>circle(x,y,3.4,ink,ink,1)

export default {
  a:drawing('Two unloaded divider taps',
    'Each vertical divider runs from +6 V to 0 V. The left pair consists of 2 kΩ above 1 kΩ. The two right resistors are each 1 kΩ. The midpoint leads are open, with the left tap as the positive reference.',252,<>
      {path('M114 50 V32 H306 V50 M114 106 V142 M306 106 V142 M114 198 V216 H306 V198 M114 124 H173 M306 124 H247',1.8)}
      {resistor(114,78,90)}{resistor(114,170,90)}{resistor(306,78,90)}{resistor(306,170,90)}
      {node(114,124)}{node(306,124)}
      {circle(173,124,4)}{circle(247,124,4)}
      {path('M186 124 H198 M192 118 V130 M222 124 H234',1.9,red)}
      {label(210,23,'+6 V',ink,'middle',18)}
      {label(210,240,'0 V',ink,'middle',18)}
      {label(58,84,'2 kΩ',ink,'middle',18)}
      {label(58,176,'1 kΩ',ink,'middle',18)}
      {label(362,84,'1 kΩ',ink,'middle',18)}
      {label(362,176,'1 kΩ',ink,'middle',18)}
      {label(94,129,'left',ink,'end',16)}
      {label(322,129,'right',ink,'start',16)}
    </>)
} satisfies PairDrawings
