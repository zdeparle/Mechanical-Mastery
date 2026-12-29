import {drawing, ink, paper, wash, red, gray, motion, path, rect, circle, label, axis, arrow, span, hatch, support, type Figures} from '../Ink'

export default {
  'example-1': drawing("Nested slides and one grounded link",
    "The lower carriage slides horizontally on the frame. A vertical guide rises from that carriage and supports a second slider. A single link joins a fixed pivot on the left to the pin of the upper slider.", 235, <>
    {hatch(13,201,390,12)}
    {rect(190,170,170,31,wash,ink,4)}
    {rect(258,22,34,148,wash,ink,2)}
    {path('M265 29V164 M285 29V164',1,gray)}
    {rect(244,61,62,48,paper,ink,5)}
    {support(74,174)}
    {path('M74 174L275 85',17,ink)}{path('M74 174L275 85',14,paper)}
    {circle(74,174,6,paper,red,1.9)}{circle(275,85,6,paper,red,1.9)}
    {label(77,140,'Fixed')}{label(157,98,'Link')}
    {label(217,67,'2')}{label(216,191,'1')}
    {arrow(319,37,319,112,motion)}
    {arrow(192,156,242,156,motion)}
    {label(384,46,'NTS',gray)}
  </>),
  'example-2': drawing("One carriage on parallel ways",
    "Two parallel prismatic guides on the same frame support a single rigid carriage. The gap and orientation match at both sliding interfaces.", 165, <>
    {hatch(20,16,379,12)}{hatch(20,134,379,12)}
    {rect(36,28,349,10,wash,ink)}{rect(36,124,349,10,wash,ink)}
    {rect(128,38,165,86,paper,ink,5)}
    {path('M128 54H293 M128 108H293',1.2)}
    {label(211,87,'Rigid carriage')}
    {label(73,87,'Frame')}{label(353,87,'NTS',gray)}
  </>),
  'example-3': drawing("A roller between two vertical walls",
    "At the pose shown a 40 mm crank points to the right. It turns counterclockwise at 3 rad/s. A 10 mm radius roller runs between the walls of a vertical slot in a horizontally guided yoke. The highlighted wall is the right contact.", 331, <>
    {rect(190,21,82,258,wash,ink,8)}{rect(207,24,48,247,paper,ink,12)}
    {rect(135,279,191,28,wash,ink,4)}{hatch(78,307,318,10)}
    {path('M255 83V203',2.5,red)}
    {axis(48,146,300,146)}
    {circle(231,146,24,paper,ink,1.9)}
    {support(135,146)}
    {path('M135 146L231 146',15,ink)}{path('M135 146L231 146',12,paper)}
    {circle(135,146,5,paper,ink,1.9)}{circle(231,146,5,paper,ink,1.9)}
    {path('M169 133A36 36 0 0 0 106 125',1.7,motion,'none','6 4')}
    {arrow(107,124,101,135,motion)}
    {label(113,91,'3 rad/s',motion)}
    {span(135,231,218,169,'40 mm')}
    {arrow(231,146,248,129,gray,true,1.25)}
    {path('M248 129L298 79H382',1,gray)}
    {label(339,68,'R 10 mm')}
    {label(276,151,'Right wall',red,'start')}{label(231,298,'Yoke')}
  </>),
  'assignment': drawing("Tool pin on a horizontal carriage",
    "The baseline starts at the fixed pivot. A 120 mm arm connects to a 90 mm link ending in a horizontal guide 60 mm above the pivot. The commanded range is x = 0 to 210 mm. One intermediate assembly is shown.", 262, <>
    {path('M65 102H359 M65 134H359',1.8)}
    {axis(48,118,390,118)}
    {rect(251,102,48,32,paper,ink,4)}
    {support(65,202)}
    {path('M65 202L161.072 64.181',17,ink)}{path('M65 202L161.072 64.181',14,paper)}
    {path('M161.072 64.181L275 118',16,ink)}{path('M161.072 64.181L275 118',13,wash)}
    {circle(65,202,5,paper,ink,1.9)}{circle(161.072,64.181,5,paper,ink,1.9)}{circle(275,118,5,paper,red,1.9)}
    {label(45,205,'O')}{label(205,42,'90 mm')}
    {path('M208 50L219 91 M130 56L127 112',1,gray)}
    {label(96,47,'120 mm')}{label(288,87,'Tool',red)}
    {span(65,359,244,205,'Command 0 to 210 mm')}
    {path('M309 118H349M309 202H349M344 118V202',1,gray)}
    {path('M344 118l-3 9h6ZM344 202l-3 -9h6Z',1,gray,gray)}
    {label(353,165,'60 mm',ink,'start',15)}
    {path('M65 202H359 M359 134V147 M359 176V206M65 119V202',1,gray,'none','4 4')}
  </>),
} satisfies Figures
