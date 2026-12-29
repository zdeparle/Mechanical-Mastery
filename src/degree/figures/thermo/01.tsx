import {drawing, ink, paper, wash, red, gray, path, rect, circle, label, arrow, type Figures} from '../Ink'

export default {
  'example-1': drawing("The pressure on each piston face",
    "A vented gauge reads 220 kPa in a chamber on the left. The piston area is 0.004 m². The face on the right and the vent see the same 96 kPa atmosphere. A net force has not been assigned.", 199, <>
    {rect(37,87,173,87,wash,wash)}
    {path('M262 87H37V174H262',2)}
    {path('M119 87V65',6,ink)}{path('M119 88V65',3,paper)}
    {circle(119,45,21)}{path('M106 48a13 13 0 1 1 26 0 M119 35v3 M110 39l2 2 M128 39l-2 2',1,gray)}{circle(119,49,2.1,ink,ink)}
    {rect(210,87,19,87,paper,ink)}
    {path('M214 91H225M214 170H225M215 94V166M224 94V166',1,gray)}
    {label(88,36,'220 kPa',red,'end')}{label(88,59,'gauge',red,'end')}
    {label(120,135,'Chamber')}
    {label(321,110,'Atmosphere')}{label(321,135,'96 kPa abs.')}
    {path('M219 82V52H244',1,gray)}
    {label(254,57,'0.004 m²',ink,'start')}
  </>),
  'problem-4': drawing("External load on a vertical piston",
    "A piston of area 30 cm² is at rest. The total downward load including its weight is 120 N. The gas below it acts on one face. The upper face sees 102 kPa atmospheric pressure in addition to the mechanical load.", 203, <>
    {rect(117,99,186,79,wash,wash)}
    {path('M117 42V178H303V42',2.2)}
    {rect(117,78,186,21,paper,ink)}
    {path('M123 82V95 M297 82V95',1.1)}
    {arrow(210,13,210,78,red)}
    {label(225,29,'120 N',red,'start')}
    {label(134,63,'102 kPa',ink,'start')}
    {label(210,143,'Gas')}
    {path('M292 89L325 112H388',1,gray)}
    {label(362,138,'30 cm²')}
  </>),
} satisfies Figures
