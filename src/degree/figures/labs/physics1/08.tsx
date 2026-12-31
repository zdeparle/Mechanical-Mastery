import {drawing,ink,gray,paper,wash,red,path,circle,label,hub} from '../../Ink'
import {tip} from '../../LabLines'

export default drawing("Work over one angular sector",
  "Viewed from the end of the shaft, the rotor sweeps from a to b counterclockwise. A constant torque of 0.080 N·m opposes that positive direction. Speeds are sampled at both boundaries.",254,<>
    {circle(131,127,88,wash,ink,2)}
    {circle(131,127,83,paper,ink,1)}
    {Array.from({length:90},(_,i)=><g key={i} transform={'rotate('+i*4+' 131 127)'}>
      {path('M130 40l3 3',.7,gray)}
    </g>)}
    {circle(131,127,71,paper,ink,1.5)}
    {Array.from({length:6},(_,i)=><g key={i} transform={'rotate('+(i*60+26)+' 131 127)'}>
      {path('M150 117 Q161 123 196 119 Q199 119 201 115 M150 137 Q161 131 196 135 Q199 135 201 139',1.3)}
      {path('M157 129 H197',.8,gray)}
    </g>)}
    {path('M131 127 H219 A88 88 0 0 0 175 50.79 Z',1.4,red,wash)}
    {path('M195 127 A64 64 0 0 0 163 71.57',2,red)}
    {tip(163,71.57,-150)}
    {hub(131,127,23)}
    {path('M232 139 A102 102 0 0 1 176 218.5',2)}
    {tip(176,218.5,153,ink)}
    {path('M219 127 H258 M175 50.79 L192 22 H258',1.15,gray)}
    {label(269,29,'b · end',ink,'start',17)}
    {label(269,133,'a · start',ink,'start',17)}
    {path('M184 96 L223 78 H258',1.15,red)}
    {label(269,74,'positive',red,'start',17)}
    {label(269,95,'sector',red,'start',17)}
    {path('M215 184 H245',1.15,gray)}
    {label(256,180,'resistance',ink,'start')}
    {label(256,201,'0.080 N·m',ink,'start',17)}
    {label(131,242,'rotor',ink,'middle',18)}
  </>)
