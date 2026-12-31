import {drawing,ink,paper,wash,inside,path,rect,circle,label,axis} from '../../Ink'

export default drawing('Diameter references',
  'Separate end views show the inside diameter of a bore and the outside diameter of a pin. Arrows span the two diameters through their centers. Each nominal reference is 8.000 mm.',217,<>
    {rect(21,48,173,130,wash,ink,5)}
    {circle(107,113,49,paper,ink,1.8)}
    {circle(311,113,49,wash,ink,1.8)}
    {[107,311].map(x=><g key={x}>
      {axis(x,53,x,173)}
      {path('M'+(x-49)+' 113h98',1.35,inside)}
      {path('M'+(x-39)+' 110l-10 3l10 3Z M'+(x+39)+' 110l10 3l-10 3Z',1.25,inside,inside)}
    </g>)}
    {label(107,31,'bore',ink,'middle',18)}{label(311,31,'pin',ink,'middle',18)}
    {label(210,204,'nominal 8.000 mm',ink,'middle',17)}
  </>)
