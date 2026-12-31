import {drawing,ink,paper,wash,red,inside,path,rect,circle,label,arrow,span,hatch} from '../../Ink'

export default drawing('Pad and metal interfaces',
  'Two facing metal surfaces sandwich a pad. The two temperature points lie on the metal sides of the contacts. A heater supplies the assembly and a guard records a separate bypass path. L spans the compressed pad.',245,<>
    {rect(94,82,91,109,wash)}
    {rect(235,82,91,109,wash)}
    {hatch(185,82,50,109,10)}
    {rect(71,82,23,109,paper)}
    {path('M82 91v4l-6 5l12 10l-12 10l12 10l-12 10l12 10l-12 10l12 10l-6 5v6',1.5,red)}
    {label(142,146,'metal',ink,'middle',17)}
    {label(281,146,'metal',ink,'middle',17)}
    {label(210,146,'pad',ink,'middle',17)}
    {span(185,235,226,196,'L')}
    {arrow(18,136,66,136,red)}
    {label(40,122,'P',red,'middle',18)}
    {path('M82 82 V35 H118',1.75,red)}
    {arrow(118,35,166,35,red)}
    {rect(166,16,88,38,paper,ink,5)}
    {label(210,41,'guard',ink,'middle',17)}
    {label(314,41,'bypass B',red,'middle',17)}
    {[181,239].map((x,i)=><g key={x}>
      {circle(x,106,4,inside,inside)}
      {path('M'+x+' 106 V68 H'+(i?285:135),1.3,inside)}
      {label(i?298:122,74,'T',inside,'middle',17)}
    </g>)}
    {label(82,218,'heater',ink,'middle',17)}
  </>)
