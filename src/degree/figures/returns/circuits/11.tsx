import {drawing,type PairDrawings,ink,wash,red,path,circle,label} from '../../Ink'

const resistor=(x:number,y:number,a=0)=><g transform={'translate('+x+' '+y+') rotate('+a+')'}>{path('M-28 0h4l4 -8l8 16l8 -16l8 16l8 -16l8 16l4 -8h4',1.9)}</g>
const ground=(x:number,y:number)=><g transform={'translate('+x+' '+y+')'}>{path('M0 0V9 M-14 9H14 M-9 15H9 M-4 21H4',1.8)}</g>
const node=(x:number,y:number)=>circle(x,y,3.4,ink,ink,1)

export default {
  a:drawing('Feedback to the minus input',
    'The 12 kΩ return path runs from the output to the minus input. A 3 kΩ resistor joins that node to ground. The plus input is at +0.85 V. The permitted output is −3.5 to +3.5 V.',239,<>
      {path('M189 78 L281 127 L189 176 Z',1.8,ink,wash)}
      {path('M200 105 H214 M200 149 H214 M207 142 V156',2)}
      {path('M83 105 H189 M136 105 V44 H189 M245 44 H323 V127 M281 127 H385 M83 105 V127 M83 183 V194 M136 149 H189',1.7)}
      {resistor(217,44)}{resistor(83,155,90)}
      {node(136,105)}{node(323,127)}{ground(83,194)}
      {circle(136,149,4)}{circle(385,127,4)}
      {label(217,27,'12 kΩ',ink,'middle',18)}{label(58,162,'3 kΩ',ink,'end',17)}
      {label(139,187,'+0.85 V',red,'middle',17)}{label(366,110,'out',red,'middle',17)}
      {label(282,217,'−3.5 to +3.5 V',ink,'middle',17)}
    </>)
} satisfies PairDrawings
