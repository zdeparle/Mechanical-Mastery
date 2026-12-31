import {drawing,axis,circle,label,path,span,ink,inside,paper,wash} from '../../Ink'

export default drawing("Axial view of a spring turn",
  "One schematic turn of the compression spring has a 22.00 mm outside diameter. The dashed middle circle marks mean diameter D. A cut through the round wire shows diameter d of 2.00 mm.",257,<>
    {circle(141,144,99,wash)}
    {circle(141,144,81,paper)}
    <circle cx="141" cy="144" r="90" fill="none" stroke={inside} strokeWidth="1.5" strokeDasharray="9 4 2 4"/>
    {axis(24,144,249,144)}
    {axis(141,41,141,252)}
    {span(42,240,32,144,'outside 22.00 mm')}
    {circle(231,144,9,paper,inside,1.8)}
    {path('M224 148 l11 -11 M228 151 l10 -10 M224 141 l4 -4 M234 151 l4 -4',1,inside)}
    {path('M238 138 L277 104 H391',1.2,inside)}
    {label(335,94,'d = 2.00 mm',inside,'middle',17)}
    {label(335,124,'spring wire',ink)}
    {path('M210 202 L247 227 H391',1.1,inside)}
    {circle(210,202,2.6,inside,inside)}
    {label(323,217,'mean D',inside,'middle',17)}

  </>)
