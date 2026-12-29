import {drawing, ink, paper, wash, red, gray, path, rect, circle, label, axis, arrow, span, hatch, type Figures} from '../Ink'

export default {
  'example-1': drawing("Which part of the key carries load",
    "Side and end views of a key on a 40 mm shaft. The key width is 10 mm and the loaded flank height is 4 mm. Of its 40 mm overall length, 32 mm is effective. The effective part is centered only for illustration.", 226, <>
    {circle(95,127,65,wash,ink,1.7)}
    {axis(14,127,176,127)}{axis(95,56,95,209)}
    {rect(78.75,49,32.5,26,paper,ink)}
    {path('M78.75 62H111.25',1.1,gray,'none','4 4')}
    {path('M111.25 49V62',2.7,red)}
    {span(78.75,111.25,30,45,'10 mm')}
    {path('M111.25 55H146',1.2,red)}
    {label(157,61,'4 mm',red,'start')}
    {label(95,153,'Ø40 mm')}
    {rect(223,97,150,26,paper,ink,2)}
    {rect(238,97,120,13,wash,red)}
    {path('M223 110H373',1.1,gray,'none','5 4')}
    {span(238,358,68,94,'32 mm')}{span(223,373,161,126,'40 mm')}
    {label(292,197,'Side · NTS',gray)}
  </>),
  'example-3': drawing("Pressure along a cylindrical fit",
    "A 40 mm shaft passes through a 25 mm long hub. The contact pressure at each axial station is uniform around the circumference. The supplied straight profile drops from 40 MPa at entry to 20 MPa at x = L.", 245, <>
    {rect(29,109,360,69,wash,ink)}
    {axis(17,143.5,403,143.5)}
    {hatch(156,89,107,20)}{hatch(156,178,107,20)}
    {path('M156 109H263 M156 178H263',2.2,red)}
    {path('M156 82V24L263 53V82Z',1.5,red,paper)}
    {label(142,30,'40 MPa',red,'end')}{label(276,58,'20 MPa',red,'start')}
    {span(156,263,228,200,'25 mm')}
    {label(77,149,'Ø40 mm')}
    {arrow(291,201,363,201,gray,true,1.3)}{label(382,205,'x',gray)}{label(350,84,'NTS',gray)}
  </>),
} satisfies Figures
