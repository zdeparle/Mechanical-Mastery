import {drawing,arrow,axis,hatch,label,path,rect,green,ink,paper,red,type PairDrawings} from '../../Ink'

export default {
  a:drawing("Ties acting on the end caps",
    "Two external ties connect the caps of a pressurized cylinder. The arrows indicate the combined action of the ties at each end. Wall stresses are unmarked.",201,<>
    {rect(104,61,212,81,paper)}{hatch(104,51,212,10)}{hatch(104,142,212,10)}
    {rect(92,25,12,148)}{rect(316,25,12,148)}{path('M84 34H336 M84 165H336',3)}
    {arrow(23,101,91,101)}{arrow(397,101,329,101)}
    {label(210,107,'gauge pressure')}{label(367,42,'ties')}
    {label(210,195,'each end, 120% of thrust',red)}
  </>),
  b:drawing("Cylinder wall and end supports",
    "In axial section the mean radius runs from the centerline to midwall. The cap supports carry 25% of end thrust. Wall thickness is exaggerated.",226,<>
    {rect(77,47,266,120,paper)}{hatch(77,41,266,12)}{hatch(77,161,266,12)}
    {rect(63,41,14,132)}{rect(343,41,14,132)}
    {axis(42,107,378,107)}
    {path('M104 47V107 M98 47H110 M98 107H110 M301 36L317 24H328',1.1,ink)}
    {label(118,85,'90 mm',ink,'start')}{label(261,29,'1.5 mm')}{label(263,144,'0.80 MPa')}
    {arrow(10,107,60,107,green,true)}{arrow(410,107,360,107,green,true)}
    {label(210,207,'supports carry 25% of end thrust',green)}
  </>)
} satisfies PairDrawings
