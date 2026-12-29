import {drawing, ink, paper, wash, red, gray, path, rect, circle, label, axis, arrow, span, hatch, type Figures} from '../Ink'

export default {
  'example-2': drawing("Eccentric tension through a single lap",
    "Side view of the joint. One 4 kN pull acts leftward along the upper member. An opposing 4 kN pull acts rightward along the lower member. Their parallel load lines are 3 mm apart. Overlap length is 40 mm and width into the page is 25 mm. Offset is exaggerated.", 218, <>
    {rect(84,62,192,33,wash,ink)}
    {rect(144,103,192,33,wash,ink)}
    {hatch(144,95,132,8)}
    {path('M144 95H276M144 103H276',1.65,red)}
    {arrow(84,78.5,20,78.5,red)}
    {arrow(336,119.5,400,119.5,red)}
    {label(51,62,'4 kN',red)}{label(368,148,'4 kN',red)}
    {span(144,276,44,60,'40 mm')}
    {path('M278 78.5H379M337 119.5H379',1,gray,'none','5 4')}
    {path('M368 78.5V119.5 M368 78.5l-3 8h6Z M368 119.5l-3 -8h6Z',1,gray,gray)}
    {label(364,60,'3 mm')}
    {label(210,172,'25 mm into page')}
    {label(210,198,'Offset enlarged',gray)}
  </>),
  'example-3': drawing("Parallel pads with different bond lines",
    "Two rigid plates can slide relative to each other without rotation. A step in the lower plate accommodates a 0.20 mm pad and a 0.40 mm pad. Each has 250 mm² area. The net applied in-plane force is 3.00 kN. The step is one possible geometry.", 232, <>
    {rect(59,50,274,36,wash,ink)}
    {path('M59 106H187V126H333V158H59Z',1.6,ink,wash)}
    {hatch(88,86,65,20)}{hatch(239,86,65,40)}
    {path('M88 86H153 M239 86H304 M88 106H153 M239 126H304',2,red)}
    {arrow(333,68,377,68,red)}{arrow(59,141,15,141,red)}
    {label(343,34,'3.00 kN',red)}
    {path('M120 95L70 187H46 M271 106L304 187H358',1,gray)}
    {label(85,210,'0.20 mm')}{label(326,210,'0.40 mm')}
    {label(197,31,'Each pad 250 mm²')}
    {label(201,204,'NTS',gray)}
  </>),
  'problem-4': drawing("The end bar and its pointer",
    "Two parallel rails are 200 mm apart. The rigid end bar carries a pointer 300 mm from the reference pivot. The second rail end moves 0.30 mm farther along its rail. Dashed marks indicate the differential advance with common translation removed. Motion is exaggerated.", 242, <>
    {rect(87,55,20,143,wash,ink)}
    {rect(247,55,20,143,wash,ink)}
    {axis(97,46,97,209)}{axis(257,46,257,209)}
    {path('M97 154H337',7,ink)}
    {circle(97,154,7,paper,ink,2)}{circle(337,154,6,paper,ink,2)}
    {arrow(257,151,257,104,red)}{path('M246 104H271',1.5,red,'none','4 4')}
    {label(284,116,'0.30 mm',red,'start')}
    {span(97,257,33,49,'200 mm')}{span(97,337,225,202,'300 mm')}
    {label(50,163,'Pivot')}
    {label(337,183,'Pointer')}
    {label(359,63,'NTS',gray)}
  </>),
} satisfies Figures
