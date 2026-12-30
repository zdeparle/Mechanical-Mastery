import {drawing,arrow,axis,circle,label,path,gray,ink,red,type PairDrawings} from '../../Ink'

export default {
  b:drawing("Two scan records and reference planes",
    "Each scan is drawn about its own local zero. Both normals point up. The separate sketch at the right locates plane B with respect to A.",224,<>
    {path('M139 20V204 M280 20V204',1,gray,'none','4 5')}
    {label(69,26,'scan A')}{label(211,26,'scan B')}{label(348,26,'planes')}
    {axis(14,126,127,126)}{axis(153,126,267,126)}
    {arrow(25,126,25,42,ink,true,1.3)}{arrow(162,126,162,42,ink,true,1.3)}
    {circle(57,168,4,red,red)}{circle(82,108,4,red,red)}
    {circle(180,138,4,red,red)}{circle(191,60,4,red,red)}
    {label(67,195,'−7 μm')}{label(82,94,'+3 μm')}{label(205,164,'−2 μm')}{label(201,49,'+11 μm')}
    {path('M296 140H359 M296 110H359 M319 110V140',1.4)}
    {label(372,116,'B')}{label(372,146,'A')}{label(341,93,'+5 μm')}
  </>)
} satisfies PairDrawings
