import {drawing,arrow,circle,label,path,span,ink,motion,type PairDrawings} from '../../Ink'

export default {
  a:drawing("Velocity sample at release",
    "A single marker on the string is at x = 7L/12. Its velocity is +75 mm/s at release. Only that marker has a direction indicated.",198,<>
    {path('M54 115H366 M54 103V127 M366 103V127',2)}
    {circle(236,115,5,ink)}{arrow(236,109,236,30,motion,true)}
    {label(256,65,'+75 mm/s',motion,'start')}{label(120,64,'release')}
    {label(236,145,'7L/12')}{span(54,366,180,136,'L')}
  </>)
} satisfies PairDrawings
