import {drawing,label,path,rect,axis,arrow,gray,wash,red,inside,type Figures} from '../Ink'

export default {
  'example-1':drawing('Slip geometry viewed along the z-axis',
    'The xy view shows x to the right and y up. Tension acts along x. The proposed plane cuts the axes at one cubic edge each and is parallel to z. Its proposed slip direction [1, −1, 0] points down and right.',303,<>
    {rect(111,58,182,182,wash)}
    {axis(77,240,337,240)}{axis(111,17,111,260)}
    {label(350,245,'x',gray)}{label(91,28,'y',gray)}
    {path('M111 58L293 240',1.4,inside,'none','5 4')}
    {arrow(132,79,261,208,inside)}
    {label(237,102,'(110)',inside)}{path('M212 106L191 138',1.1,inside)}
    {arrow(111,149,24,149,red)}{arrow(293,149,380,149,red)}
    {label(63,122,'120 MPa',red)}{label(344,122,'120 MPa',red)}
    {path('M218 165L177 207V259',1.1,inside)}
    {label(204,279,'Slip direction [1, −1, 0]',inside)}
  </>),
  'problem-1':drawing('Two angles with the same load axis',
    'Separate views, each including the same vertical tensile axis. In the first view the plane normal is inclined at 60 degrees to the loading axis. In the second view the slip direction is inclined at 45 degrees. Each arrow is in its own viewing plane.',271,<>
    {path('M210 24V216',1,gray)}
    {[62,253].map(x=><g key={x}>
      {axis(x,24,x,187)}{arrow(x,170,x,28,red)}
      {label(x+17,41,'Load',red,'start')}
    </g>)}
    {arrow(62,170,182.378,100.5,inside,true)}
    {arrow(253,170,351.288,71.712,inside,true)}
    {path('M62 111A59 59 0 0 1 113.095 140.5M253 111A59 59 0 0 1 294.719 128.281',1.2,gray)}
    {label(99,106,'60°')}{label(284,101,'45°')}
    {label(106,212,'Plane normal',inside)}{label(315,212,'Slip direction',inside)}
    {label(210,253,'Separate views',gray)}
  </>)
} satisfies Figures
