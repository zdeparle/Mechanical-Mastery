import {drawing,label,path,rect,circle,span,arrow,hatch,support,coil,paper,ink,gray,wash,red,motion,inside,type Figures} from '../Ink'

export default {
  'example-1':drawing('Three inextensible bars',
    'Planar pinned triangle with A at the origin, B at (3, 0) m and C at (0, 4) m. A has a pin support. At B a roller restrains only vertical movement. All three sides are bars.',331,<>
    {path('M123 246H285L123 30Z',7,ink)}
    {path('M123 246H285L123 30Z',3,wash)}
    {support(123,246)}{support(285,246,true)}
    {circle(123,30,6,paper,ink,2)}
    {label(100,240,'A')}{label(308,243,'B')}{label(120,19,'C')}
    {span(123,285,312,281,'3 m')}
    {path('M113 30H54M92 246H54M61 30V246M58 40L61 30L64 40M58 236L61 246L64 236',1.15,gray)}
    {label(61,143,'4 m')}
    {label(289,71,'BC')}{path('M265 68L186 114',1)}
  </>),
  'example-2':drawing('Two elastic bars at a joint',
    'The anchors are left of and below the joint. One bar points horizontally right from its anchor. The other points right and up in a three-to-four ratio. Each has stiffness 25 N/mm. A dashed arrow indicates displacement q = (1, −1) mm. Bar lengths are illustrative.',293,<>
    {hatch(47,47,14,60)}{hatch(119,226,60,14)}
    {path('M61 77H261L149.25 226',7,ink)}
    {path('M61 77H261L149.25 226',3,wash)}
    {circle(61,77,5)}{circle(149.25,226,5)}{circle(261,77,6)}
    {label(151,60,'25 N/mm')}{label(254,188,'25 N/mm')}
    {path('M224 175L197 162',1.15)}
    {arrow(268,84,325,141,motion)}
    {label(344,152,'q',motion)}
    {label(260,43,'Joint')}
    {arrow(54,240,95,240,gray,true,1.35)}{arrow(54,240,54,199,gray,true,1.35)}
    {label(107,246,'x',gray)}{label(38,207,'y',gray)}
    {label(229,278,'Lengths NTS',gray)}
  </>),
  'example-3':drawing('Two free masses',
    'A 2 kg and a 3 kg slider are joined by a single 120 N/m spring. Neither slider is attached to the frame. Both coordinates point to the right. The drawing is a reference configuration with no imposed mode shape.',197,<>
    {path('M23 147H397M23 154H397',1.7)}
    {rect(40,85,75,62,wash,ink,4)}{rect(281,85,99,62,wash,ink,4)}
    {coil(115,116,281,9,14)}
    {label(77,122,'2 kg')}{label(331,122,'3 kg')}
    {label(199,84,'120 N/m')}
    {arrow(48,57,107,57,motion)}{arrow(301,57,360,57,motion)}
    {label(77,35,'x₁',motion)}{label(330,35,'x₂',motion)}
  </>),
  'problem-1':drawing('Two pins with different displacements',
    'The bar extends right and up from i to j with direction ratio three to four. The two displacement arrows share a scale enlarged relative to the bar. Pin i moves right by 2 mm and j moves by (1, 0.25) mm.',292,<>
    {path('M99 220H222V56',1,gray,'none','5 4')}
    {label(161,248,'3')}{label(237,146,'4')}
    {path('M99 220L222 56',7,ink)}
    {path('M99 220L222 56',3,wash)}
    {arrow(99,220,199,220,motion)}
    {arrow(222,56,272,43.5,motion)}
    {circle(99,220,5)}{circle(222,56,5)}
    {label(79,225,'i')}{label(204,53,'j')}
    {label(166,204,'2 mm',motion)}
    {label(280,43,'(1, 0.25) mm',motion,'start')}
    {label(210,278,'Bar ratios · motions enlarged',gray)}
  </>),
  'problem-4':drawing('Loads on an unanchored pair',
    'Two sliders on a straight frictionless guide share one spring of 6 N/mm. The first carries a force of 12 N to the left. The second carries 12 N to the right. There is no connection to a fixed point.',167,<>
    {path('M27 123H393M27 130H393',1.7)}
    {rect(94,71,54,52,wash,ink,4)}
    {rect(272,71,54,52,wash,ink,4)}
    {label(121,103,'1')}{label(299,103,'2')}
    {coil(148,97,272,6,10)}
    {label(210,66,'6 N/mm')}
    {arrow(94,97,24,97,red)}{arrow(326,97,396,97,red)}
    {label(58,75,'12 N',red)}{label(362,75,'12 N',red)}
  </>),
  assignment:drawing('Three springs and two carts',
    'Each 2 kg cart is connected to its own fixed wall by a 50 N/m spring. The coupling spring between them is 75 N/m. Both carts are released from rest. Motion arrows of length ratio three to one indicate starting displacements of 6 and 2 mm to the right.',235,<>
    {hatch(12,99,14,84)}{hatch(394,99,14,84)}
    {path('M26 173H394M26 180H394',1.55)}
    {rect(97,115,69,58,wash,ink,4)}{rect(254,115,69,58,wash,ink,4)}
    {coil(26,144,97,4,10)}{coil(166,144,254,5,10,inside)}{coil(323,144,394,4,10)}
    {label(132,150,'2 kg')}{label(288,150,'2 kg')}
    {label(64,98,'50')}{label(210,98,'75',inside)}{label(355,98,'50')}
    {label(210,215,'Stiffness in N/m',gray)}
    {arrow(94,56,178,56,motion)}{arrow(269,56,297,56,motion)}
    {label(136,32,'x₁ = 6 mm',motion)}{label(283,32,'x₂ = 2 mm',motion)}
  </>)
} satisfies Figures
