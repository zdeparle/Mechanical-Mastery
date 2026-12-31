import {drawing,arrow,axis,circle,label,path,rect,gray,ink,inside,paper,wash,type Drawing} from '../../Ink'

export default {
  main:drawing("Spindle and rosette",
    "Point A lies on the extreme tensile fibre of a 28 mm spindle. The enlarged tangent plane uses x along the shaft and y tangent to the surface. The grids at zero, positive and negative 45° report +620, +737 and −303 microstrain respectively.",265,<>
    {label(87,35,'Side view')}
    {rect(20,97,134,79,wash,ink)}
    {axis(12,136.5,166,136.5)}
    {rect(78,93,18,7,paper,inside)}
    {label(87,79,'A',inside)}
    {label(87,201,'Ø28 mm')}
    {arrow(39,222,134,222,ink,true,1.3)}
    {label(149,228,'x')}
    {path('M177 24 V244',1,gray,'none','3 5')}
    {label(291,23,'Grids at A · µε')}
    {arrow(220,198,220,47,ink,true,1.3)}
    {arrow(197,142,400,142,ink,true,1.3)}
    {label(201,58,'y')}
    {label(402,165,'x')}
    {[0,45,-45].map(a=><g key={a} transform={`translate(220 142) rotate(${-a})`}>
      {rect(18,-6,55,12,wash,inside,1)}
      {path('M20 -3 H70 V0 H20 V3 H70',1,inside)}
    </g>)}
    {circle(220,142,3,ink,ink)}
    {label(264,61,'+45°  +737',inside,'start')}
    {label(300,129,'0°  +620',inside,'start')}
    {label(264,224,'−45°  −303',inside,'start')}
  </>)
} satisfies {main?:Drawing,transfer?:Drawing}
