import {drawing,arrow,coil,hatch,label,path,rect,gray,ink,paper,red,wash,type PairDrawings} from '../../Ink'

export default {
  a:drawing("Two ties between rigid plates",
    "Two parallel ties run perpendicular to two rigid plates. The upper tie has stiffness k and the lower tie 4k. The plates separate by 1 mm while staying parallel. The original assembly is shown.",203,<>
    {rect(79,39,24,139,wash)}{rect(317,39,24,139,wash)}
    {[77,140].map(y=><g key={y}>
     {rect(103,y-4,214,8,paper)}
     {rect(105,y-9,10,18,wash)}{rect(305,y-9,10,18,wash)}
    </g>)}
    {path('M91 33V23H145 M329 33V23H275',1.1,gray)}
    {label(210,29,'Rigid plates')}{label(210,63,'k')}{label(210,126,'4k')}
  </>),
  b:drawing("Loaded slider on two spring members",
    "Two parallel springs rated at 4 and 6 kN/mm connect the rigid slider to a fixed support. The slider carries a 15 kN axial force. Both springs engage from zero without preload.",206,<>
    {hatch(27,28,18,150)}
    {coil(45,63,247,7,10)}{coil(45,143,247,7,10)}
    {label(146,38,'4 kN/mm')}{label(146,118,'6 kN/mm')}
    {rect(247,34,56,138,wash,ink,4)}
    {path('M234 29H316 M234 177H316',2)}
    <g transform="translate(281 103)rotate(-90)">{label(0,0,'Slider')}</g>
    {arrow(304,103,390,103)}{label(350,87,'15 kN',red)}
  </>)
} satisfies PairDrawings
