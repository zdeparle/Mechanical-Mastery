import {drawing,arrow,axis,circle,label,path,gray,ink,motion,paper,wash,type PairDrawings} from '../../Ink'

export default {
  a:drawing("Hole position and diameter tolerance",
    "The straight edge is at left. The hole center can move 0.10 mm toward this edge and its diameter can increase by 0.20 mm. Only the original profile is shown.",209,<>
    {path('M392 20H64V189H392',1.6,ink,wash)}
    {circle(178,104.5,62,paper)}
    {axis(87,104.5,253,104.5)}{axis(178,48,178,177)}
    {circle(178,104.5,3.2,ink)}
    {arrow(172,104.5,131,104.5,motion)}
    {path('M145 96L118 50H88 M222 148L252 165H272',1.2,gray)}
    {label(83,36,'Center travel',motion,'start')}
    {label(278,170,'Diameter',ink,'start')}
    <g transform="translate(43 105) rotate(-90)">{label(0,0,'Edge')}</g>
  </>),
  b:drawing("Bore and outside centers",
    "The two circles are a sleeve section. The outside diameter is 38.0 mm and the bore is 31.6 mm. The offset of the centers is enlarged for clarity and may reach 0.25 mm.",237,<>
    {circle(135,109,91,wash)}
    {circle(146,109,75.67)}
    {axis(21,109,246,109)}
    {path('M135 99V117 M146 99V117',1.8)}
    {path('M135 116V179 M146 116V179 M124 169H157 M125 166L135 169L125 172 M156 166L146 169L156 172 M157 169H248',1,gray)}
    {path('M184 32H248 M213 74H248',1,gray)}
    {label(255,38,'Ø38.0 mm',ink,'start')}{label(255,80,'Ø31.6 mm',ink,'start')}
    {label(255,147,'Offset up to',ink,'start')}{label(255,174,'0.25 mm',ink,'start')}
    {label(210,227,'Offset exaggerated',gray)}
  </>)
} satisfies PairDrawings
