import {drawing,arrow,axis,circle,label,path,span,gray,green,ink,inside,motion,paper,wash} from '../../Ink'

export default drawing("Probe positions around the post",
  "The tunnel stream points along positive x. A transverse section of the post is a circle of radius a. A front, side and rear point are shown at the same radius r from its center. The side point is on the positive y axis.",261,<>
    {circle(213,159,46,wash,ink,1.9)}
    {axis(30,159,386,159)}
    {axis(213,15,213,245)}
    {arrow(364,159,405,159,ink,true,1.5)}
    {arrow(213,46,213,10,ink,true,1.5)}
    {label(391,185,'+x',ink)}
    {label(239,24,'+y',ink)}
    {circle(213,159,3,ink)}
    {arrow(213,159,245.53,191.53,inside,true,1.6)}
    {label(219,191,'a',inside,'middle',17)}
    {[[-105,0],[0,-105],[105,0]].map(([x,y],i)=><g key={i}>
      {circle(213+x,159+y,5,paper,green,2.1)}
    </g>)}
    {label(108,187,'front',green,'middle',17)}
    {label(318,187,'rear',green,'middle',17)}
    {label(247,60,'side',green,'start',17)}
    {span(108,213,90,108,'r')}
    {path('M108 108 V150',1,gray)}
    {arrow(25,45,121,45,motion,true,2)}
    {label(70,31,'U',motion,'middle',18)}
    {path('M184 196 L164 221 H113',1.2,gray)}
    {label(136,242,'post',ink)}
  </>)
