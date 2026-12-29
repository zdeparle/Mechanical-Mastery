import {drawing,label,path,rect,axis,arrow,hatch,coil,paper,ink,gray,wash,red,inside,type Figures} from '../Ink'

export default {
  'example-1':drawing('Pull at the junction of two restrained bars',
    'Assembled between fixed walls, the left and right segments share a junction. Their axial stiffnesses are 30 and 20 kN/mm. A 10 kN force acts at the junction toward the right. Segment lengths are schematic.',183,<>
    {hatch(29,49,16,103)}
    {hatch(373,49,16,103)}
    {rect(45,83,139,30,wash,ink)}
    {rect(198,83,175,30,paper,ink)}
    {rect(184,60,14,76,wash,ink,3)}
    {axis(53,98,361,98)}
    {arrow(192,98,284,98)}
    {label(247,67,'10 kN',red)}
    {label(116,137,'30 kN/mm')}{label(288,137,'20 kN/mm')}
    {label(210,30,'Fixed separation',gray)}
    {label(340,165,'NTS',gray)}
  </>),
  'example-3':drawing('Two stacks beneath a guided platen',
    'The platen can translate vertically but cannot rotate. Stack A of stiffness 60 kN/mm touches the unloaded platen. Stack B has unknown stiffness and starts a distance g below it. Neither stack can pull the platen.',265,<>
    {hatch(26,232,363,13)}
    {hatch(39,47,13,75)}{hatch(368,47,13,75)}
    {rect(52,72,316,24,wash,ink,2)}
    {arrow(210,13,210,71)}
    {label(228,36,'Load',red,'start')}
    <g transform="translate(116 96) rotate(90)">{coil(0,0,136,6,17)}</g>
    <g transform="translate(294 146) rotate(90)">{coil(0,0,86,4,17)}</g>
    {rect(266,139,56,7,paper,ink)}
    {path('M326 139H368M354 96V139M350 105L354 96L358 105M350 130L354 139L358 130',1,gray)}
    {label(337,124,'g',inside)}
    {label(88,165,'A',ink,'end')}{label(327,198,'B',ink,'start')}
    {label(198,166,'60 kN/mm',ink)}
    {path('M142 162H151',1,gray)}
  </>)
} satisfies Figures
