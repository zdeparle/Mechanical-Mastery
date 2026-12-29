import {drawing, ink, paper, wash, red, gray, path, rect, label, arrow, hatch, type Figures} from '../Ink'

export default {
  'example-1': drawing("A straight fin with an insulated end",
    "A fin extends from a base 60 K warmer than the air. The long exposed surfaces exchange heat with air. Only the right tip is insulated. The specified fin parameter is mL = 1.50.", 200, <>
    {rect(48,20,43,147,wash,ink)}
    {rect(91,89,228,22,paper,ink)}
    {hatch(319,89,13,22)}
    {[141,216,290].map(x=><g key={x}>
     {arrow(x,89,x,57,red)}{arrow(x,111,x,143,red)}
    </g>)}
    {label(188,36,'Air')}
    {label(69,83,'+60',red)}{label(69,106,'K',red)}
    {label(69,185,'Base')}{label(210,182,'mL = 1.50')}
    {path('M326 83V59H360',1,gray)}
    {label(355,47,'Insulated',gray)}{label(371,182,'NTS',gray)}
  </>),
  'example-3': drawing("Ten fins and the area between them",
    "Ten identical fins occupy ten separate footprints on a 0.010 m² base. Each footprint covers 0.00010 m². Each fin has 0.0030 m² of exposed surface. The geometry is schematic.", 194, <>
    {rect(25,125,370,20,wash,ink)}
    {Array.from({length:10},(_,i)=><g key={i} transform={'translate('+(41+36*i)+' 0)'}>
     {rect(0,58,12,67,paper,ink)}
     {path('M0 125H12',3,red)}
    </g>)}
    {path('M119 59L140 30H167 M227 126L241 169H257',1.1,gray)}
    {label(180,35,'Exposed 0.0030 m²',ink,'start')}
    {label(266,174,'0.00010 m²',red,'start')}{label(105,173,'Base 0.010 m²')}
    {label(384,44,'NTS',gray)}
  </>),
} satisfies Figures
