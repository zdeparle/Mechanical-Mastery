import {drawing,arrow,axis,circle,label,rect,gray,ink,motion,wash,type PairDrawings} from '../../Ink'

export default {
  a:drawing("Fence stations in plan",
    "The reference view places the fixed locator and the second locator between the two observation stations. Only the known offset is indicated.",210,<>
    {rect(18,105,384,19)}{axis(13,114.5,407,114.5)}
    {[118,278].map(x=><g key={x}>{circle(x,93,12)}{circle(x,93,5)}</g>)}
    {[30,118,278,390].map(x=><g key={x}>{axis(x,82,x,143)}</g>)}
    {arrow(278,77,278,23,motion,true)}
    {label(263,48,'0.044 mm',motion,'end')}{label(110,59,'fixed')}
    {label(47,168,'−110 mm')}{label(127,168,'x = 0')}{label(278,168,'200 mm')}{label(372,168,'+340 mm')}
    {label(210,198,'offset exaggerated',gray)}
  </>),
  b:drawing("Fence contact positions",
    "The fixed contact is at the left in both rows. The second contact is farther away in the revised row. The equal side errors are exaggerated.",200,<>
    {[61,158].map((y,i)=><g key={y}>
      {axis(86,y,364,y)}{circle(117,y,9,wash)}{circle(i?329:223,y,9,wash)}
      {arrow(i?329:223,y-11,i?329:223,y-45,motion,true)}
    </g>)}
    {label(117,34,'fixed')}{label(274,36,'error',motion)}
    {label(117,132,'fixed')}{label(322,190,'second')}{label(75,67,'old',ink,'end')}{label(75,164,'new',ink,'end')}
  </>)
} satisfies PairDrawings
