import {drawing,axis,circle,label,path,rect,span,gray,ink,red,wash,type PairDrawings} from '../../Ink'

export default {
  a:drawing("Scribed plate and a new reference",
    "Both scribe lines and the new reference are measured up from the original bottom edge. The left scale is in millimeters.",231,<>
    {rect(131,22,203,180)}
    {path('M131 55.6H334 M131 139.6H334',1.7)}
    {path('M104 55.6H129 M104 139.6H129 M104 182.8H129 M104 202H129 M109 55.6V202',1,gray)}
    {path('M131 182.8H334',1.8,red,'none','7 4')}
    {label(95,61,'61 mm',ink,'end')}{label(95,145,'26 mm',ink,'end')}{label(95,188,'8 mm',red,'end')}
    {label(224,175,'new reference',red)}{label(224,224,'bottom edge')}
  </>),
  b:drawing("Stud and bore locations on a panel",
    "The stud and bore share a horizontal centerline. The panel width is 125 mm. The two smaller dimensions locate their centers.",209,<>
    {rect(35,63,350,95)}{circle(113.4,111,16)}{circle(113.4,111,11,wash)}{circle(203,111,21)}
    {axis(22,111,394,111)}{axis(113.4,49,113.4,133)}{axis(203,49,203,139)}
    {span(35,113.4,34,58,'28 mm')}{span(113.4,203,34,58,'32 mm')}{span(35,385,190,162,'125 mm')}
    {label(81,150,'stud')}{label(247,150,'bore')}
  </>)
} satisfies PairDrawings
