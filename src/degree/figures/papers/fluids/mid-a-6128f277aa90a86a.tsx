import {drawing, ink, paper, wash, red, gray, green, motion, inside, path, rect, circle, label, axis, arrow, hatch, type Drawing} from '../../Ink'

export default {
  1:drawing("Two liquid layers",
    "A 0.75 mm upper layer of viscosity 0.30 Pa·s sits above 0.50 mm of 0.10 Pa·s liquid. The top plate moves at 0.90 m/s above the stationary lower plate. The gap is enlarged.", 203, <>
    {rect(55,57,239,69,paper,gray)}{rect(55,126,239,46,wash,gray)}
    {rect(45,46,259,11,wash)}{hatch(45,172,259,11)}
    {arrow(71,31,193,31,motion)}{label(206,36,'0.90 m/s',motion,'start')}
    {path('M294 57H325V172H294 M294 126H325',1,gray)}
    {label(166,98,'0.30 Pa·s')}{label(166,155,'0.10 Pa·s')}{label(338,98,'0.75 mm',ink,'start')}{label(338,155,'0.50 mm',ink,'start')}
  </>),
  2:drawing("Water and oil in a U-tube",
    "A and B are gas spaces above water and oil respectively. The oil column is 0.40 m high. Its lower interface is 0.25 m below the free surface in the left arm. Water is continuous around the bend.", 246, <>
    {path('M102 90V170Q102 220 152 220H249Q299 220 299 170V165H273V170Q273 194 249 194H152Q128 194 128 170V90Z',1.8,green,wash)}
    {path('M102 90V24M128 90V24M273 165V24M299 165V24',1.8)}
    {Array.from({length:14},(_,j)=><g key={j}>{path('M274 '+(55+8*j)+'l24 -8',1.4,inside)}</g>)}
    {path('M102 90H128M273 45H299M273 165H299',2)}
    {path('M128 90H205V165H273 M299 45H357V165H299',1,gray)}
    {label(204,133,'0.25 m')}{label(357,112,'0.40 m')}{label(115,59,'A')}{label(286,29,'B')}
    {label(201,212,'Water',green)}{label(248,75,'Oil',inside)}
  </>),
  5:drawing("Moving face in uniform flow",
    "The right face of the control volume moves right at 6 m/s. Gas travels right at 4 m/s. The short open arrow n marks the outward normal.", 197, <>
    {path('M71 48H256V161H71Z',1.5,gray,wash,'7 5')}{path('M256 48V161',3,red)}
    {arrow(256,66,391,66,motion)}{label(323,48,'Face 6 m/s',motion)}
    {arrow(111,113,201,113,green)}{label(156,98,'Gas 4 m/s',green)}
    {arrow(256,140,302,140,gray,true)}{label(319,146,'n',gray)}
    {label(161,184,'Control volume',gray)}
  </>),
  6:drawing("Atmospheric discharge",
    "Water flows right from the 0.010 m² inlet at 3 m/s and 120 kPa gauge to a 0.0020 m² opening at ambient pressure. The longitudinal nozzle section is schematic.", 191, <>
    {path('M42 47H146C206 47 221 73 279 73H348 M42 143H146C206 143 221 117 279 117H348',4)}
    {path('M42 47V143M348 73V117',1.3,red,'none','5 4')}
    {axis(15,95,393,95)}{arrow(62,95,165,95,green)}
    {label(105,79,'3 m/s',green)}{label(108,125,'120 kPa (g)')}{label(87,30,'0.010 m²')}
    {label(323,56,'0.0020 m²')}{label(328,143,'Ambient',gray)}{label(60,172,'NTS',gray)}
  </>),
  7:drawing("Rising contraction",
    "Section 2 lies 1.20 m above section 1. The first speed and gauge pressure are 2.0 m/s and 85 kPa. The second values are 4.0 m/s and 62 kPa. Pipe dimensions are schematic.", 228, <>
    {path('M26 131H125L258 38H330M26 179H139L272 72H330',2.5)}
    {path('M84 131V179M293 38V72',1.4,red,'none','5 4')}
    {arrow(43,155,84,155,green)}{arrow(246,55,328,55,green)}
    {path('M85 155H374V55H338',1,gray,'none','4 3')}
    {label(66,89,'85 kPa')}{label(65,112,'2.0 m/s',green)}
    {label(289,24,'62 kPa')}{label(290,98,'4.0 m/s',green)}
    {label(373,115,'1.20 m')}{label(176,211,'Gauge pressures · NTS',gray)}
  </>),
  12:drawing("Two reservoir surfaces",
    "Water leaves a large open reservoir through a pump and enters a closed tank at 30 kPa gauge. The receiving surface is 8.0 m higher. The pump and connecting line are schematic.", 233, <>
    {path('M26 141V207H144V141 M272 21H396V116H272Z',1.8)}
    {path('M27 165H143V206H27Z M273 61H395V115H273Z',.6,green,wash)}
    {path('M144 188H185 M229 188H335V116',5,ink)}
    {circle(207,188,22)}{path('M191 174L226 188L191 202Z',1.4,ink,wash)}
    {arrow(259,188,318,188,green)}{label(289,172,'12 L/s',green)}
    {path('M144 165H183V61H272',1,gray)}{label(183,118,'8.0 m')}
    {label(83,142,'Open')}{label(334,47,'30 kPa (g)')}{label(205,151,'Pump')}{label(59,45,'NTS',gray)}
  </>),
} satisfies Record<number,Drawing>
