import {drawing, ink, paper, wash, red, gray, green, path, rect, circle, label, axis, span, type Figures} from '../Ink'

export default {
  'example-1': drawing("A plate cooled from both sides",
    "Both faces of a 20 mm thick plate stay at 40 °C. The whole thickness generates heat uniformly at 1.0 × 10⁶ W/m³. A dashed line marks the center plane.", 215, <>
    {rect(118,57,184,127,wash,ink)}
    {path('M118 57V184M302 57V184',3,green)}
    {axis(210,51,210,191)}
    {span(118,302,33,53,'20 mm')}
    {label(70,125,'40 °C',green)}{label(349,125,'40 °C',green)}
    {label(210,103,'Uniform source')}{label(210,142,'1.0 × 10⁶ W/m³',red)}
    {label(210,206,'Center plane',gray)}
  </>),
  'assignment': drawing("Two interior nodes in a generating slab",
    "There are three 10 mm intervals across the 30 mm slab. The outer nodes at 0 and 30 mm have specified temperatures of 40 °C. The two inside nodes have unknown temperatures. Generation is uniform.", 205, <>
    {rect(60,56,300,79,wash,ink)}
    {path('M60 95H360 M160 56V135M260 56V135',1.1,gray,'none','6 4')}
    {[60,160,260,360].map((x,i)=><g key={x}>
     {circle(x,95,5.6,i===0||i===3?ink:paper,i===0||i===3?ink:red,2)}
     {label(x,43,i===0||i===3?'40 °C':'?',i===0||i===3?ink:red)}
     {label(x,161,String(i*10))}
    </g>)}
    {label(210,190,'Position x in mm',gray)}
  </>),
} satisfies Figures
