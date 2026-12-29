import {drawing, ink, paper, wash, red, gray, green, path, rect, circle, label, span, coil, type Figures} from '../Ink'

export default {
  'example-2': drawing("An insulated pair of thermal cells",
    "The first cell starts at 80 °C with heat capacity 10 J/K. The second starts at 20 °C with heat capacity 30 J/K. A thermal conductance of 2 W/K connects them. A dashed perimeter separates the insulated pair from the surroundings.", 182, <>
    {path('M21 24H399V148H21Z',1.3,gray,'none','6 5')}
    {rect(41,49,100,78,wash,ink,3)}{rect(279,49,100,78,wash,ink,3)}
    {coil(141,88,279,5,10)}
    {label(91,82,'80 °C',red)}{label(329,82,'20 °C',green)}
    {label(91,108,'10 J/K')}{label(329,108,'30 J/K')}
    {label(210,64,'2 W/K')}
    {label(210,171,'Insulated boundary',gray)}
  </>),
  'example-3': drawing("Three paths to the center cell",
    "The center cell has capacity 20 J/K. Left and right neighbors each couple to the center at 4 W/K. A third connection to ambient has conductance 2 W/K. No temperatures are specified.", 209, <>
    {rect(162,121,96,58,wash,ink)}
    {label(210,156,'20 J/K')}
    {circle(40,150,5,paper,ink,2)}{circle(380,150,5,paper,ink,2)}
    {coil(45,150,162,5,10)}{coil(258,150,375,5,10)}
    {label(100,128,'4 W/K')}{label(320,128,'4 W/K')}
    <g transform="translate(210 42) rotate(90)">{coil(0,0,79,4,8)}</g>
    {label(257,86,'2 W/K')}
    {path('M164 42H256',2.6,green)}
    {label(210,28,'Ambient',green)}
    {label(55,186,'Neighbor')}{label(366,186,'Neighbor')}
  </>),
  'problem-4': drawing("The first center and the end face",
    "A temperature is prescribed on the left face. The first center is Δx/2 from it. The next two center spacings both equal Δx. Dashed lines indicate the internal faces of three consecutive cells.", 171, <>
    {rect(30,64,360,66,wash,ink)}
    {path('M150 64V130 M270 64V130',1.1,gray,'none','6 5')}
    {path('M30 64V130',3,red)}
    {[90,210,330].map(x=><g key={x}>{circle(x,97,4.4,ink,ink)}</g>)}
    {span(30,90,35,60,'Δx/2')}
    {span(90,210,35,60,'Δx')}
    {span(210,330,35,60,'Δx')}
    {label(96,156,'Prescribed face',red)}
    {label(299,156,'Cell centers')}
  </>),
} satisfies Figures
