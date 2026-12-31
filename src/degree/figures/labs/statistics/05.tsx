import {drawing,ink,paper,wash,inside,path,rect,circle,label,arrow,hatch} from '../../Ink'

export default drawing('Weighing platform',
  'A reference weight rests on a platform above two force cells. The left cell reads L and the right reads R. Both channels sample the same placement. No reaction sizes or displacement distances are given.',213,<>
    {hatch(33,180,354,14,12)}
    {rect(32,117,356,18,wash)}
    {[83,337].map((x,i)=><g key={x}>
      {path('M'+(x-22)+' 135h44v6l-8 5v22l8 5v7h-44v-7l8-5v-22l-8-5Z',1.65,ink,paper)}
      {circle(x,157,6,wash)}
      {label(x+(i?-49:49),164,i?'R':'L',inside,'middle',19)}
    </g>)}
    {path('M135 117 L147 55 H206 L218 117 Z',1.9,ink,wash)}
    {path('M168 55 V40 Q168 31 176.5 31 Q185 31 185 40 V55',1.8)}
    {label(177,94,'weight',ink,'middle',17)}
    {label(309,96,'platform',ink,'middle',17)}
    {label(304,47,'right',ink,'middle',17)}
    {arrow(246,59,362,59,ink,true,1.6)}
  </>)
