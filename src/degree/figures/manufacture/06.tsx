import {drawing, ink, paper, wash, red, gray, motion, path, rect, circle, label, axis, arrow, span, hatch, type Figures} from '../Ink'

export default {
  'example-1': drawing("The part length and the feed travel",
    "A 60 mm diameter bar is reduced to 56 mm over 90 mm. The side view shows the removed layers above and below the axis. An extra 6 mm of feed travel lies outside the part, drawn at one end for clarity.", 240, <>
    {rect(103,45,216,144,wash,ink)}
    {hatch(103,45,216,4.8)}{hatch(103,184.2,216,4.8)}
    {path('M103 49.8H319M103 184.2H319',1.7,red)}
    {axis(91,117,330,117)}
    {path('M100 45H77M100 189H77M82 45V189',1,gray)}
    {path('M82 45l-3 9h6ZM82 189l-3 -9h6Z',1,gray,gray)}
    {label(73,122,'Ø60 mm',ink,'end',15)}
    {path('M321 49.8H342M321 184.2H342M337 49.8V184.2',1,gray)}
    {path('M337 49.8l-3 9h6ZM337 184.2l-3 -9h6Z',1,gray,gray)}
    {label(346,122,'Ø56 mm',ink,'start',15)}
    {span(103,319,28,41,'90 mm')}
    {arrow(88.6,213,319,213,motion)}
    {path('M88.6 207V223 M103 194V224M319 194V224',1.2,gray)}
    {path('M95.8 219L74 228H61',1,gray)}
    {label(49,229,'6 mm',motion,'end')}
    {label(210,142,'Turned length')}
  </>),
  'example-3': drawing("Orbit of a cutter inside a pocket",
    "A cutter of radius 6 mm is internally tangent to a 20 mm radius pocket. The cutter center follows the dashed circle. The line from pocket center O to cutter center C extends to the wall. Three tooth locations are equally spaced. The center feed is 960 mm/min.", 246, <>
    {circle(144,119,99,wash,ink,2)}
    {path('M144 49.7A69.3 69.3 0 1 1 143.99 49.7',1.4,gray,'none','5 5')}
    {circle(213.3,119,29.7,paper,red,2)}
    {[0,120,240].map(a=><g key={a} transform={'translate(213.3 119) rotate('+a+')'}>
     {path('M29.7 0L20 0L25 -8Z',1,red,red)}
    </g>)}
    {path('M144 119H243',1.5)}
    {circle(144,119,3,ink,ink)}{circle(213.3,119,3,ink,ink)}
    {label(130,110,'O')}{label(214,111,'C')}
    {arrow(144,119,64.8,178.4,ink,true,1.35)}
    {label(140,156,'R 20 mm')}
    {path('M234.3 98L262 62H288 M213.3 125V153L257 164H269',1,gray)}
    {label(298,67,'R 6 mm',red,'start')}
    {label(336,166,'Center feed',gray)}{label(336,190,'960 mm/min')}
    {label(309,222,'3 teeth',red)}
  </>),
  'problem-3': drawing("A drill tip at the depth mark",
    "Section through a blind hole, with a 10 mm diameter and a 120 degree included point angle. The tip is 18 mm below the face. The end of the cylindrical wall lies at the onset of the cone.", 255, <>
    {path('M80 46H165V182.019L210 208L255 182.019V46H340V233H80Z',1.7,ink,wash)}
    {axis(210,20,210,222)}
    {span(165,255,28,43,'Ø10 mm')}
    {path('M165 182.019H255',1,gray,'none','6 4')}
    {path('M180.56 191A34 34 0 0 1 239.44 191',1.4,red)}
    {label(210,162,'120°',red)}
    {path('M258 46H349M210 208H349',1,gray)}
    {path('M346 46H360M346 208H360M355 46V208',1,gray)}
    {path('M355 46l-3 9h6ZM355 208l-3 -9h6Z',1,gray,gray)}
    {label(364,132,'18 mm',ink,'start',15)}
    {label(125,83,'Face')}{path('M126 65V46',1,gray)}
    {label(126,208,'Tip')}{path('M146 204L202 208',1,gray)}
  </>),
  'problem-4': drawing("Point at the entry face",
    "An axial view of the 10 mm drill at the instant its 90 degree included point reaches the top of 14 mm stock. The extra 1 mm of combined approach and exit travel is outside the stock. No allocation between the ends is assumed.", 262, <>
    {hatch(83,129,250,112,10)}
    {path('M170 43V89L210 129L250 89V43',1.9,ink,wash)}
    {axis(210,19,210,250)}
    {span(170,250,29,39,'Ø10 mm')}
    {path('M187.37 106.37A32 32 0 0 1 232.63 106.37',1.55,red)}
    {label(210,84,'90°',red)}
    {path('M337 129H360M337 241H360M355 129V241',1,gray)}
    {path('M355 129l-3 9h6ZM355 241l-3 -9h6Z',1,gray,gray)}
    {label(364,190,'14 mm',ink,'start',15)}
    {arrow(116,56,116,111,motion)}{label(66,90,'Feed',motion)}
  </>),
} satisfies Figures
