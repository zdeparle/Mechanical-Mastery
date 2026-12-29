import {drawing, ink, paper, red, gray, path, rect, circle, label, arrow, type Figures} from '../Ink'

export default {
  'example-1': drawing("An injected current at node b",
    "The 12 V terminal connects through 2 kΩ to a and another 2 kΩ to b. A 4 kΩ branch goes from b to ground. A 1 mA source points up from ground to b.", 194, <>
    {path('M56 49H358V155H263V49',1.6,ink)}
    {circle(56,49,4,paper,ink)}{label(40,29,"12 V",ink,'middle')}{rect(80,40,50,18)}
    {label(105,31,"2 kΩ",ink,'middle')}{rect(179,40,50,18)}
    {label(204,31,"2 kΩ",ink,'middle')}
    {rect(254,77,18,50)}
    {label(243,107,"4 kΩ",ink,'end')}{circle(358,102,22)}
    {arrow(358,114,358,90,red)}
    {label(326,107,"1 mA",ink,'end')}
    {circle(153,49,3.1,ink,ink)}{label(153,76,"a",red,'middle')}{circle(263,49,3.1,ink,ink)}{label(263,29,"b",red,'middle')}{path('M263 155v10m-13 0h26m-21 5h16m-12 5h8',1.6,ink)}
  </>),
  'example-2': drawing("A floating source between two nodes",
    "A 3 V source is positive on the a side and negative on the b side. Separate resistors of 2 kΩ from a and 1 kΩ from b meet at ground.", 191, <>
    {path('M94 49H325V155H94Z',1.6,ink)}
    {circle(210,49,22)}
    {path('M196 49h10m-5 -5v10M214 49h10',2,red)}
    {label(210,95,'3 V')}
    {circle(94,49,3.1,ink,ink)}{circle(325,49,3.1,ink,ink)}{label(94,33,"a",red,'middle')}{label(325,33,"b",red,'middle')}
    {rect(85,77,18,50)}
    {label(74,107,"2 kΩ",ink,'end')}{rect(316,77,18,50)}
    {label(345,107,"1 kΩ",ink,'start')}{path('M210 155v10m-13 0h26m-21 5h16m-12 5h8',1.6,ink)}{circle(210,155,3.1,ink,ink)}
  </>),
  'example-3': drawing("Two clockwise mesh references",
    "Each top branch has 3 Ω. The center vertical branch has 1 Ω. A 15 V source rises up the left side. Both mesh arrows point clockwise.", 197, <>
    {path('M87 45H377V170H87Z M224 45V170',1.6,ink)}
    {circle(87,108,22)}
    {path('M82 100h10m-5 -5v10m-5 12h10',2,red)}
    {label(55,113,"15 V",ink,'end')}{rect(131,36,50,18)}
    {label(156,27,"3 Ω",ink,'middle')}{rect(275,36,50,18)}
    {label(300,27,"3 Ω",ink,'middle')}
    {rect(215,71,18,44)}
    {label(244,98,"1 Ω",ink,'start')}
    {circle(224,45,3.1,ink,ink)}{circle(224,170,3.1,ink,ink)}
    {[155,316].map(x=><g key={x} transform={'translate('+x+' 113)'}>
      {path('M20 19A27 27 0 1 1 25 -10',1.9,red)}
      {arrow(25,-10,27,1,red)}
    </g>)}
    {label(155,119,'I₁')}{label(316,119,'I₂')}
  </>),
  'problem-1': drawing("Three fixed potentials around one node",
    "From the central node one branch runs left through 3 kΩ to 9 V, one runs right through 6 kΩ to 3 V and one runs down through 2 kΩ to zero.", 174, <>
    {path('M39 54H380M210 54V140',1.6,ink)}{circle(39,54,4,paper,ink)}{circle(380,54,4,paper,ink)}
    {label(39,34,"9 V",ink,'middle')}{label(380,34,"3 V",ink,'middle')}
    {rect(97,45,50,18)}
    {label(122,36,"3 kΩ",ink,'middle')}{rect(271,45,50,18)}
    {label(296,36,"6 kΩ",ink,'middle')}{rect(201,76,18,44)}
    {label(230,103,"2 kΩ",ink,'start')}
    {circle(210,54,3.1,ink,ink)}{label(210,34,"V",red,'middle')}{path('M210 140v10m-13 0h26m-21 5h16m-12 5h8',1.6,ink)}
  </>),
  'assignment': drawing("Two current returns sharing a trace",
    "A 2.0 A current into a and 20 mA into b share a 0.050 Ω link. The branches to supply reference are 0.100 Ω from a and 0.200 Ω from b. The signal terminal is 1.000 V above b.", 246, <>
    {path('M109 84H267V204H109Z M267 84H382V28',1.6,ink)}
    {arrow(109,23,109,77,red)}{arrow(267,23,267,77,red)}
    {label(90,42,'2.0 A',red,'end')}{label(250,42,'20 mA',red,'end')}
    {rect(163,75,50,18)}
    {label(188,66,"0.050 Ω",ink,'middle')}{circle(109,84,3.1,ink,ink)}{circle(267,84,3.1,ink,ink)}
    {label(90,90,"a",red,'middle')}{label(250,106,"b",red,'middle')}
    {rect(100,119,18,50)}
    {label(89,149,"0.100 Ω",ink,'end')}{rect(258,119,18,50)}
    {label(287,149,"0.200 Ω",ink,'start')}
    {path('M188 204v10m-13 0h26m-21 5h16m-12 5h8',1.6,ink)}{circle(188,204,3.1,ink,ink)}
    {circle(382,56,20)}{path('M378 49h8m-4 -4v8m-4 10h8',1.9,red)}
    {circle(382,25,4,paper,ink)}{label(365,26,"Signal",ink,'end')}{label(353,65,"1.000 V",ink,'end')}
    {label(188,188,'Supply reference',gray)}
  </>),
} satisfies Figures
