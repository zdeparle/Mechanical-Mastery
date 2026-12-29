import {drawing,label,path,rect,circle,span,axis,arrow,hatch,paper,ink,gray,wash,red,inside,type Figures} from '../Ink'

export default {
  'example-1':drawing('Two cuts through a drilled strip',
    'Plan view. A 40 mm wide strip with thickness 6 mm has one through hole 10 mm in diameter, shown centered. Equal and opposite 12 kN pulls act on the strip axis. One section is clear of the opening. Another crosses the hole center.',237,<>
    {rect(64,57,292,124,wash,ink,1)}
    {circle(224,119,15.5)}
    {axis(52,119,367,119)}
    {path('M120 37V204M224 37V204',1.6,inside,'none','10 3 2 3')}
    {label(120,24,'A',inside)}{label(224,24,'B',inside)}
    {label(120,225,'A',inside)}{label(224,225,'B',inside)}
    {arrow(63,119,14,119)}{arrow(357,119,406,119)}
    {label(34,100,'12 kN',red)}{label(386,100,'12 kN',red)}
    {path('M236 109L262 79H278',1.2,gray)}
    {label(287,84,'Ø10 mm',ink,'start',15)}
    {path('M89 57V181M85 65L89 57L93 65M85 173L89 181L93 173',1,gray)}
    <g transform="translate(89 119) rotate(-90)">{label(0,5,'40 mm')}</g>
    {label(395,216,'t = 6 mm',ink,'end',15)}
  </>),
  'example-2':drawing('A clevis and its transverse pin',
    'Section along the pin. The 12 mm central lug, pulled right by 20 kN, sits between two 5 mm outer plates pulling left. A solid 16 mm pin passes through all three pieces. The interfaces are marked at the two faces of the lug.',298,<>
    {hatch(78,64,245,35,11)}
    {hatch(78,183,245,35,11)}
    {rect(97,99,242,84,wash,ink,3)}
    {path('M100 165L115 180M100 137L143 180M100 109L154 163M120 101L154 135M148 101L154 107M161 112L220 171M161 138L193 170M180 106L245 171M208 106L273 171M236 106L301 171M264 106L329 171M292 106L329 143M320 106L329 115',.9,gray)}
    {rect(154,40,112,201,paper,ink,3)}
    {rect(143,27,134,17,wash,ink,2)}
    {axis(210,16,210,251)}
    {path('M124 99H286M124 183H286',1.6,inside,'none','9 4 2 4')}
    {arrow(77,81.5,25,81.5)}{arrow(77,200.5,25,200.5)}
    {arrow(340,141,403,141)}
    {label(371,126,'20 kN',red)}
    {label(356,88,'5 mm')}{label(356,206,'5 mm')}
    {label(52,147,'12 mm')}
    {span(154,266,279,246,'Ø16 mm')}
  </>),
  'example-3':drawing('Traction across the width',
    'Looking along the thickness direction, tension on the cut points right. The normal stress at the middle is C. Segment lengths trace C times [1 + (y / 15 mm)²]. Thickness is 4 mm and y runs from minus to plus 15 mm.',263,<>
    {rect(120,37,75,186,wash,ink)}
    {axis(84,130,321,130)}{path('M195 28V232',2,inside)}
    {Array.from({length:11},(_,i)=>{
      const y=37+18.6*i,b=195+90*(1+((i-5)/5)**2)
      return <g key={i}>{arrow(195,y,b,y,red,false,1.45)}</g>
    })}
    {path('M375 37Q195 130 375 223',1.2,red)}
    {label(92,42,'+15',ink,'end')}{label(92,135,'0',ink,'end')}{label(92,228,'−15',ink,'end')}
    {label(78,19,'y (mm)',ink)}{label(309,135,'C',red)}
    {label(164,250,'Cut',inside)}
    {label(314,249,'σ(y)',red)}
  </>),
  'problem-4':drawing('Cut and outward normal',
    'A bar in uniaxial tension extends horizontally. Its cut slopes down to the right. A perpendicular arrow points up and right at 60 degrees to the tensile axis. The angle is measured to the normal.',239,<>
    {rect(69,77,282,112,wash,ink,1)}
    {axis(46,133,378,133)}
    {path('M70 78H113L307 188H70Z',.1,'none',paper)}
    {path('M113 77L307 189',2.2,inside)}
    {axis(163,133,350,133)}
    {arrow(210,133,271,27.35,gray,true,1.8)}
    {path('M265 133A55 55 0 0 0 237.5 85.37',1.25,gray)}
    {path('M197.876 126L204.876 113.876L217 120.876',1.1,gray)}
    {label(277,103,'60°')}
    {label(283,32,'Normal',gray,'start')}
    {arrow(67,133,17,133)}{arrow(353,133,403,133)}
    {label(210,221,'120 MPa tension',red)}
    {label(139,59,'Cut',inside)}
  </>)
} satisfies Figures
