import {drawing,arrow,axis,circle,label,path,rect,span,gray,ink,inside,paper,red,wash} from '../../Ink'

export default drawing("Sampling ray ahead of the tip",
  "A sharp crack ends at the start of a straight sampling ray along the crack plane. A small element at a generic distance r carries the opening stress σ normal to that plane. The sketch is local and sets no outer boundary.",246,<>
    {path('M24 104 L144 114 L24 124',2,ink,wash)}
    {axis(144,114,396,114)}
    {circle(144,114,3,ink)}
    {rect(263,99,30,30,paper,inside)}
    {circle(278,114,2,inside,inside)}
    {arrow(278,98,278,32,red)}
    {arrow(278,130,278,194,red)}
    {label(293,37,'opening σ',red,'start',17)}
    {label(83,86,'crack',ink)}
    {path('M144 114 L173 78 H208',1.2,ink)}
    {label(192,68,'tip',ink)}
    {label(351,101,'ray',inside,'middle',17)}
    {label(350,136,'in plane',ink)}
    {span(144,278,230,198,'distance r')}
    {path('M144 121 V198',1,gray)}
  </>)
