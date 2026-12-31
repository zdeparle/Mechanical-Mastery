import {drawing,arrow,circle,label,path,rect,ink,inside,paper,wash} from '../../Ink'

export default drawing("Undeformed triangular patch",
  "A schematic pair of adjacent rectangular bays shares a vertical edge. A diagonal divides each bay into two triangles. At right, horizontal x and vertical y identify the positive component directions u and v. Node coordinates are not shown.",210,<>
    {rect(19,64,264,88,wash)}
    {path('M19 64 L151 152 M151 64 L283 152',1.6,inside)}
    {path('M151 64 V152',2)}
    {[19,151,283].map(x=><g key={x}>
      {circle(x,64,5,paper,ink,2)}
      {circle(x,152,5,paper,ink,2)}
    </g>)}
    {label(151,39,'adjacent bays',ink,'middle',18)}
    {label(151,185,'linear triangles',inside,'middle',17)}
    {arrow(314,143,398,143,ink,true,1.7)}
    {arrow(314,143,314,60,ink,true,1.7)}
    {circle(314,143,3,ink)}
    {label(367,166,'x, u',inside,'middle',17)}
    {label(321,45,'y, v',inside,'middle',17)}
  </>)
