import {drawing, ink, paper, wash, red, gray, green, motion, path, rect, label, axis, arrow, hatch, type Figures} from '../Ink'

export default {
  'example-1': drawing("Flow through a filling tank",
    "A tank of horizontal area 2 m² has one inlet, one outlet and a rising free surface. The outlet discharges 5 L/s to the right. The surface rises at 3 mm/s.", 221, <>
    {path('M92 82V183H304V162H386V139H304V82Z',0,wash,wash)}
    {path('M92 55V183H304V162H386 M386 139H304V27',2)}
    {path('M92 82H304',1.75,green)}{path('M121 72l7 10l7 -10Z M119 86h18m-13 4h8',1.3,green)}
    {path('M18 26H141V63 M18 44H122V63',1.8)}
    {arrow(43,35,94,35,motion)}
    {label(58,67,'Supply')}{arrow(244,82,244,30,motion)}
    {label(230,43,'3 mm/s',motion,'end')}
    {arrow(321,150,396,150,motion)}{label(355,124,'5 L/s')}
    {label(196,131,'Area 2 m²')}{label(374,204,'NTS',gray)}
  </>),
  'example-2': drawing("Speed across a circular pipe",
    "The pipe radius is 20 mm. In a longitudinal section the profile has zero speed at each wall and reaches 1.8 m/s on the axis. Arrow lengths follow the given parabola.", 230, <>
    {hatch(103,26,271,10)}{hatch(103,196,271,10)}
    {axis(94,116,393,116)}
    {path('M126 36V196',1,gray)}{path('M126 36Q446 116 126 196',1.9,red)}
    {[-3,-2,-1,0,1,2,3].map(i=><g key={i}>
      {arrow(126,116+20*i,126+160*(1-i*i/16),116+20*i,green,true,1.6)}
    </g>)}
    {label(345,108,'1.8 m/s',red)}
    {path('M103 36H70M103 116H70M75 36V116',1,gray)}
    {path('M75 36l-3 9h6ZM75 116l-3 -9h6Z',1,gray,gray)}
    {label(66,81,'20 mm',ink,'end',15)}
    {label(376,222,'NTS',gray)}
  </>),
  'problem-4': drawing("A control surface on a moving face",
    "The piston advances to the right into sealed gas. The marked control boundary remains coincident with the piston face. The arrow gives piston motion alone.", 191, <>
    {rect(174,49,190,101,wash,wash)}
    {hatch(86,37,292,12)}{hatch(86,150,292,12)}{hatch(365,49,13,101)}
    {rect(32,93,116,13,paper,ink)}
    {rect(142,49,32,101,paper,ink)}
    {path('M150 49V150 M166 49V150 M145 55H172M145 144H172',1,gray)}
    {path('M174 45V155',2.3,red,'none','7 4')}
    {path('M174 44L207 19H250',1.1,red)}
    {label(261,25,'Moving face',red,'start')}
    {arrow(37,77,122,77,motion)}{label(270,104,'Sealed gas')}
    {label(98,183,'Piston')}
  </>),
  'assignment': drawing("A junction with a collecting tank",
    "The inlet carries 18.0 L/min. The upper branch has a 10.0 mm inside diameter and a parabolic profile. The other branch fills a 0.70 m² tank, raising the level 6.0 mm in 30 s. The level change is exaggerated.", 231, <>
    {path('M20 85H130V43H384M20 102H130V133H187V146 M384 60H148V116H205V146',2)}
    {arrow(38,93.5,111,93.5,motion)}
    {arrow(183,51.5,260,51.5,motion)}
    {label(74,69,'18.0 L/min')}{label(281,28,'10.0 mm bore')}
    {path('M302 43Q354 51.5 302 60',1.8,red)}
    {rect(158,163,210,47,wash,wash)}
    {path('M158 143V210H368V136',2)}
    {path('M158 163H368',1.75,green)}{path('M330 153l7 10l7 -10Z M328 167h18m-13 4h8',1.3,green)}
    {path('M158 177H368',1,gray,'none','6 4')}
    {path('M268 165V119',1.2,gray)}
    {label(270,106,'6.0 mm in 30 s',green)}{label(268,201,'0.70 m²')}
    {label(61,195,'NTS',gray)}
  </>),
} satisfies Figures
