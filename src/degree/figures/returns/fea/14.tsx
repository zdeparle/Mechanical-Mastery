import {drawing,arrow,axis,circle,label,path,rect,gray,ink,red,wash,type PairDrawings} from '../../Ink'

export default {
  a:drawing("Pin pressure on a half bore",
    "In plan, the circular bore has radius 12 mm in an 8 mm thick plate. The right half of the wall alone is loaded. Equal radial arrows from inside the bore point outward toward the wall and denote 25 MPa.",235,<>
    {rect(26,14,254,205,wash,ink,7)}
    {circle(153,116.5,80)}
    {axis(41,116.5,259,116.5)}{axis(153,26,153,207)}
    {path('M153 116.5L96.43 59.93M99 69L96.43 59.93L106 63',1.2,gray)}
    {label(115,147,'R12 mm')}
    {[-75,-50,-25,0,25,50,75].map(a=><g key={a} transform={`rotate(${a} 153 116.5)`}>{arrow(189,116.5,232,116.5,red)}</g>)}
    {path('M203 54L254 39H298',1,gray)}
    {label(305,45,'25 MPa',red,'start')}
    {path('M257 196H298',1,gray)}{label(306,202,'8 mm thick',ink,'start')}
  </>)
} satisfies PairDrawings
