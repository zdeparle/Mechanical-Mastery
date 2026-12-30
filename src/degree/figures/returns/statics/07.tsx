import {drawing,arrow,axis,hub,label,path,gray,ink,red,wash,type PairDrawings} from '../../Ink'

export default {
  a:drawing("Applied load at a three-bar joint",
    "Two bars share a straight line through the pin. A third approaches at an angle. The applied force acts on the straight line.",185,<>
    {path('M18 112H377 M202 112L115 19',16,ink)}
    {path('M18 112H377 M202 112L115 19',12,wash)}
    {axis(7,112,395,112)}{axis(109,12,214,125)}{hub(202,112,16)}
    {arrow(220,112,349,112)}{label(298,95,'external force',red)}
    {label(104,38,'oblique bar',ink,'end')}{label(202,157,'pin')}
  </>),
  b:drawing("Loaded truss joint",
    "Two bars run horizontally through a pin. A diagonal rises 12 units for 5 to the left. The joint carries 360 N downward.",228,<>
    {path('M43 139H382 M220 139L170 19',15)}
    {path('M43 139H382 M220 139L170 19',11,wash)}
    {axis(32,139,393,139)}{axis(165,7,226,154)}{hub(220,139,15)}
    {arrow(220,156,220,214)}{label(238,195,'360 N',red,'start')}
    {path('M170 19H220V126',1,gray)}
    {label(243,86,'12 up',ink,'start')}{label(144,38,'5 left',ink,'end')}
  </>)
} satisfies PairDrawings
