import {drawing,label,path,circle,arrow,ink,red,gray,paper,type PairDrawings} from '../Ink'

function ground(x:number,y:number){
  return <g transform={'translate('+x+' '+y+')'}>
    {path('M0 0V14 M-14 14H14 M-9 19H9 M-4 24H4')}
  </g>
}

function openGap(x:number,first:boolean) {
  const plate=first?87:111
  return <g transform={'translate('+x+' 0)'}>
    {path('M0 '+plate+'h103 M0 159h103',3.5)}
    {path('M51 '+plate+'V53',1.55)}
    {circle(51,50,3.5,paper)}
    {ground(51,159)}
    {path('M112 '+plate+'H167 M112 159H167 M140 '+plate+'V159 M137 '+(plate+8)+'l3 -8 3 8Z M137 151l3 8 3 -8Z',1,gray)}
    {label(111,plate-16,first?'0.45 mm':'0.30 mm',ink,'start')}
  </g>
}

export default {
  a:drawing('Open lead as the gap closes','The sensing plate is above the grounded plate. Its free lead remains disconnected as the gap decreases from 0.45 mm to 0.30 mm. Only the initial voltage is given.',201,<>
    {openGap(21,true)}{openGap(228,false)}
    {path('M210 12V187',1,gray,'none','6 5')}
    {label(72,30,'+10.0 V',red)}
    {label(279,30,'isolated',gray)}
  </>),
  b:drawing('Fixed gap before connection','The sensing plate starts at +8.0 V. Closing the switch connects it to a −2.0 V source through 100 kΩ. The arrow gives the positive current reference from the source.',210,<>
    {path('M55 66H103L109 55L121 77L133 55L145 77L157 55L169 77L175 66H225 M258 66H333V116')}
    {circle(225,66,3)}
    {circle(258,66,3)}
    {path('M225 66L253 47',2)}
    {path('M55 66V95 M55 137V152')}
    {circle(55,116,21,paper)}
    {path('M50 107H60 M55 102V112 M50 125H60',1)}
    {ground(55,152)}
    {label(88,123,'−2.0 V',ink,'start')}
    {label(139,99,'100 kΩ')}
    {arrow(70,32,173,32,red,true,1.8)}
    {label(187,22,'positive reference',red,'start')}
    {path('M291 116H375 M291 152H375',3.5)}
    {ground(333,152)}
    {label(344,91,'+8.0 V',ink,'start')}
    {label(278,139,'fixed gap',gray,'end')}
  </>)
} satisfies PairDrawings
