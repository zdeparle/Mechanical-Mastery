import {drawing,label,circle,path,arrow,gray,ink,red,wash} from '../Ink'

export default drawing(
  'Reference lattice planes',
  'Two adjacent planes in the reference lattice seen edge-on. Their 0.200 nm spacing is measured perpendicular to the planes. The arrow indicates the normal.',
  203,<>
    {[67,159].map(y=><g key={y}>
      {path('M32 '+y+'H234',1.5,gray)}
      {Array.from({length:7},(_,i)=><g key={i}>{circle(43+30*i,y,7,wash)}</g>)}
      {path('M242 '+y+'H389',1,gray)}
    </g>)}
    {path('M262 67V159 M118 151H126V159',1.3,gray)}
    {path('M259 76l3 -9 3 9Z M259 150l3 9 3 -9Z',1,gray,gray)}
    {arrow(118,159,118,16,red,true)}
    {label(102,31,'normal',red,'end',22)}
    {label(280,101,'0.200 nm',ink,'start',22)}
    {label(283,136,'spacing',ink,'start',22)}
  </>
)
