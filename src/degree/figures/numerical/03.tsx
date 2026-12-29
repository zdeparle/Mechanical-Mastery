import {drawing, ink, red, green, path, circle, label, arrow, coil, type Figures} from '../Ink'

export default {
  'assignment': drawing("A network for two temperature rises",
    "An equivalent steady network has node rises x and y in kelvins above a common reference. Heat enters x at 10 W and y at 3 W. A 1 W/K link joins the nodes. The branches to the reference are 3 and 2 W/K respectively.", 210, <>
    {arrow(105,21,105,74,red)}{arrow(315,21,315,74,red)}
    {label(92,46,'10 W',red,'end')}{label(328,46,'3 W',red,'start')}
    {coil(105,78,315,6,10)}
    {label(210,54,'1 W/K')}
    {[105,315].map((x,i)=><g key={x}>
     <g transform={'translate('+x+' 78) rotate(90)'}>{coil(0,0,90,4,8)}</g>
     {circle(x,78,4.5,ink,ink)}
     {label(i?x+18:x-18,83,i?'y':'x',ink,i?'start':'end')}
     {label(x+25,129,i?'2 W/K':'3 W/K',ink,'start')}
    </g>)}
    {path('M74 168H346',2.7,green)}
    {label(210,194,'Common reference',green)}
  </>),
} satisfies Figures
