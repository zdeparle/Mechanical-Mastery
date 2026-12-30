import {drawing,arrow,circle,hatch,label,path,gray,ink,motion,wash,type PairDrawings} from '../../Ink'

export default {
  a:drawing("Displaced truss joint",
    "The bar runs up and left from the fixed end toward the joint. Its unit direction is (−0.8, +0.6), with x right and y up. The joint moves (+0.20, 0) mm.",240,<>
    {hatch(262,201,85,15)}
    {path('M79.6 25.2L307.6 196.2L300.4 205.8L72.4 34.8Z',1.5,ink,wash)}
    {circle(76,30,6)}{circle(304,201,6)}
    {arrow(84,30,165,30,motion)}
    {label(173,35,'(+0.20, 0) mm',motion,'start')}
    {label(255,77,'(−0.8, +0.6)')}{path('M215 82L172 103',1,gray)}
    <g transform="translate(182 147)rotate(36.87)">{label(0,0,'750 N/mm')}</g>
    {label(359,203,'Fixed',ink,'start')}
    {arrow(47,195,111,195,ink,false,1.3)}{arrow(47,195,47,137,ink,false,1.3)}
    {label(127,201,'x')}{label(31,144,'y')}
  </>)
} satisfies PairDrawings
