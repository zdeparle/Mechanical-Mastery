import {drawing,arrow,axis,circle,label,path,rect,span,gray,ink,motion,paper,wash} from '../../Ink'

export default drawing("Wheel conventions in plan view",
  "Both wheels have positive travel toward the front of the base. Their centerlines are b apart. The tracker refers to the axle midpoint. Positive yaw is counterclockwise as seen from above.",260,<>
    {rect(106,66,208,113,wash,ink,16)}
    {rect(74,115,272,15,paper)}
    {[80,340].map((x,i)=><g key={x}>
      {rect(x-16,77,32,91,wash,ink,7)}
      {[87,100,113,126,139,152].map(y=><g key={y}>{path('M'+(x-15)+' '+y+' l30 6',1,gray)}</g>)}
      {arrow(x,72,x,20,motion,true,2)}
      {label(x,195,i?'wheel R':'wheel L',ink,'middle',17)}
    </g>)}
    {axis(37,122,383,122)}
    {circle(210,122,6,paper,ink,2)}
    {circle(210,122,2,ink)}
    {path('M256 121 A46 46 0 0 0 176 91',1.9,motion,'none','6 4')}
    {path('M179 79 L176 91 L188 88',1.8,motion)}
    {label(212,104,'+ yaw',motion,'middle',17)}
    {label(210,153,'axle midpoint',ink,'middle',16)}
    {label(210,38,'forward',motion,'middle',18)}
    {span(80,340,242,205,'effective width b')}
  </>)
