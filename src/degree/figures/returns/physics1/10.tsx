import {drawing,arrow,circle,coil,hatch,label,path,rect,ink,red,wash,type PairDrawings} from '../../Ink'

export default {
  a:drawing("Just-taut wires over a guided platform",
    "Two vertical wires connect the platform to fixed anchors. The guides at the far ends keep the platform level. The sketch shows the unloaded arrangement.",205,<>
    {hatch(79,21,262,14)}
    {[132,288].map(x=><g key={x}>
      {path(`M${x} 35V132`,2)}
      {circle(x,39,4)}{circle(x,131,4)}
    </g>)}
    {rect(71,134,278,22)}
    {[62,358].map(x=><g key={x}>{rect(x-4,57,8,124)}{rect(x-9,124,18,40,wash,ink,4)}</g>)}
    {label(210,78,'wires')}{label(210,186,'platform')}{label(44,45,'guide')}
  </>),
  b:drawing("Parallel spring stacks",
    "The guided cap presses both stacks against fixed bases. The total downward load is 750 N. The stack marked at the left has stiffness 900 N/mm.",226,<>
    {arrow(210,12,210,67)}{label(230,44,'750 N',red,'start')}
    {rect(70,68,280,20)}{label(92,55,'cap')}
    {[125,295].map(x=><g key={x}>
      <g transform={`translate(${x} 88) rotate(90)`}>{coil(0,0,93,6,16)}</g>
      {hatch(x-38,181,76,10)}
    </g>)}
    {path('M60 48V151 M360 48V151',3)}{rect(53,61,17,34)}{rect(350,61,17,34)}
    {label(125,215,'900 N/mm')}
  </>)
} satisfies PairDrawings
