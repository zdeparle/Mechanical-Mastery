import {drawing,ink,gray,paper,wash,red,path,rect,label,arrow,span,hatch} from '../../Ink'
import {section} from '../../LabLines'

export default drawing("One coordinate under a dead load",
  "The left end of the nonlinear element is fixed. Its right end moves along the x axis. A constant 192 N force pulls that end toward increasing x. Displacement is measured from the unloaded datum.",230,<>
    {hatch(21,54,20,107,6)}
    {path('M41 151 H387 M41 159 H387',1.5)}
    {path('M41 89 H80 V106 H41 M196 89 H237 V106 H196',1.65,ink,wash)}
    {path('M80 64 H196 V131 H80 Z',1.8,ink,paper)}
    {section([[80,64],[196,64],[196,72],[80,72]],6)}
    {section([[80,123],[196,123],[196,131],[80,131]],6)}
    {label(138,92,'elastic',ink,'middle',17)}
    {label(138,114,'element',ink,'middle',17)}
    {rect(237,44,31,107,wash)}
    {path('M243 49 V145 M261 49 V145',.85,gray)}
    {arrow(268,97,398,97,red,false,2.25)}
    {label(332,78,'192 N',red,'middle',18)}
    {path('M152 34 V55 M152 137 V179',1.2,gray,'none','4 4')}
    {label(152,24,'unloaded datum',gray,'middle',16)}
    {span(152,252,203,161,'x')}
    {arrow(277,177,357,177,ink,true,1.5)}
    {label(374,183,'+x',ink,'start')}
  </>)
