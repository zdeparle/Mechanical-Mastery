import {drawing, ink, paper, wash, red, gray, motion, path, rect, circle, label, arrow, span, hatch, type Figures} from '../Ink'

export default {
  'example-1': drawing("A transverse move of one end",
    "The original horizontal link is one unit long. The left end stays fixed and the right end moves vertically by h = 10⁻⁸ in normalized coordinates. The two positions share a horizontal projection. The offset is greatly exaggerated.", 207, <>
    {path('M48 131H315',1.5,gray,'none','5 4')}
    {path('M48 131L315 40',3.4)}
    {path('M315 131V40 M315 119H303V131',1.1,gray)}
    {circle(48,131,5,paper,ink,2)}
    {circle(315,131,4,paper,gray,1.6)}
    {circle(315,40,5,paper,red,2)}
    {arrow(315,121,315,50,motion)}
    {span(48,315,172,140,'1')}
    {label(365,89,'h = 10⁻⁸',motion)}
    {label(186,49,'Moved link')}
    {label(184,199,'Offset exaggerated',gray)}
  </>),
  'example-2': drawing("Two dimensions set the clearance",
    "The insert has nominal width 10.000 mm and the slot 10.010 mm. Each has independent allowable deviation ±0.004 mm. The two unfilled gaps together represent the available clearance. The drawing exaggerates these gaps.", 192, <>
    {hatch(35,58,45,90)}{hatch(340,58,45,90)}
    {rect(108,58,204,90,wash,ink)}
    {path('M80 58V148M340 58V148',2,red)}
    {span(80,340,35,55,'Slot 10.010 mm')}
    {span(108,312,111,66,'Insert 10.000 mm')}
    {label(210,174,'Gaps exaggerated',gray)}
  </>),
} satisfies Figures
