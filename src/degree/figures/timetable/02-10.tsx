import {drawing,path,label,rect,support,arrow,ink,gray,red} from '../Ink'

export default drawing(
  'Uniform load on the span',
  'A simple support at each end carries the 4 m span. The downward load of 20 N/m acts over the full length. The arrows indicate its intensity.',
  201,<>
    {rect(40,91,340,13)}
    {support(40,104)}
    {support(380,104,true)}
    {path('M40 47H380',1.3,red)}
    {Array.from({length:11},(_,i)=><g key={i}>{arrow(40+34*i,47,40+34*i,90,red,false,1.8)}</g>)}
    {label(210,32,'20 N/m',red,'middle',22)}
    {path('M40 145V191 M380 145V191 M40 185H380',1,gray)}
    {path('M49 182l-9 3 9 3Z M371 182l9 3 -9 3Z',1,gray,gray)}
    {label(210,176,'4 m',ink,'middle',22)}
  </>
)
