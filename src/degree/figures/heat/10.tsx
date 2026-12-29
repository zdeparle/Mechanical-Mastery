import {drawing, ink, paper, wash, red, gray, green, path, rect, circle, label, arrow, hatch, type Figures} from '../Ink'

export default {
  'example-1': drawing("Incident and outgoing radiation",
    "An opaque gray surface at 400 K has emissivity 0.60. Irradiation G = 500 W/m² reaches the surface. The radiosity reference points outward. The large arrows denote aggregate directions and have no magnitude scale.", 172, <>
    {rect(44,108,332,38,wash,ink)}
    {path('M44 108H376',2.2)}
    {arrow(143,49,143,108,red)}
    {arrow(282,108,282,49,green,true)}
    {label(132,32,'G = 500 W/m²',red)}
    {label(290,32,'Radiosity',green)}
    {label(210,134,'400 K     ε = 0.60')}
  </>),
  'example-2': drawing("Two surfaces in a closed enclosure",
    "In section, a convex object of area 0.10 m² lies completely inside a surrounding wall of area 2.0 m². Only the object’s outer face and the wall’s inner face participate. The shapes are illustrative.", 223, <>
    {rect(46,32,275,155,wash,ink,29)}{rect(56,42,255,135,paper,ink,20)}
    {circle(142,117,34,wash,red,2.2)}
    {path('M176 117H210 M311 76L331 45H340',1.1,gray)}
    {label(224,107,'Object',red,'start')}{label(224,130,'0.10 m²',ink,'start')}
    {label(366,49,'Wall',gray)}{label(367,70,'2.0 m²')}
    {label(338,211,'NTS',gray)}
  </>),
  'example-3': drawing("Facing surfaces of two large plates",
    "At left the surface is 500 K with emissivity 0.80. At right it is 300 K with emissivity 0.60. The two opaque diffuse gray faces have mutual view factor one. Edges are ignored.", 171, <>
    {hatch(54,18,23,135)}{hatch(343,18,23,135)}
    {path('M77 18V153',3,red)}{path('M343 18V153',3,green)}
    {label(132,54,'500 K',red)}{label(293,54,'300 K',green)}
    {label(132,81,'ε = 0.80')}{label(293,81,'ε = 0.60')}
    {label(210,129,'View factor 1',gray)}
  </>),
} satisfies Figures
