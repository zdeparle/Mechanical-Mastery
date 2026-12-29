import {drawing, ink, wash, red, gray, rect, label, arrow, hatch, coil, type Figures} from '../Ink'

export default {
  'example-2': drawing("Two uncoupled stiffnesses",
    "Two independent springs represent the diagonal model. The upper stiffness and load are both 1. The lower stiffness and load are both 0.0001. The reported displacements are 1 and 0. The drawing shows undeformed elements in normalized units. Arrows denote directions only.", 225, <>
    {hatch(31,27,19,165)}
    {[60,151].map((y,i)=><g key={y}>
     {coil(50,y,244,7,12)}
     {rect(244,y-19,31,38,wash,ink,3)}
     {arrow(275,y,374,y,red)}
     {label(143,y-22,i?'k = 0.0001':'k = 1')}
     {label(325,y-15,i?'F = 0.0001':'F = 1',red)}
    </g>)}
    {label(210,213,'Normalized loads, NTS',gray)}
  </>),
} satisfies Figures
