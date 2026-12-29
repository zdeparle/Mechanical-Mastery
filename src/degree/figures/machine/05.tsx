import {drawing,arrow,axis,circle,hatch,label,path,span,gray,ink,inside,motion,paper,wash,type Figures} from '../Ink'

export default {
  'example-1':drawing("Two lengths under the same head",
    "A schematic axial section shows a bolt at 18 kN preload through a clamped stack. A 30 mm segment has area 80 mm², followed by 10 mm at effective area 50 mm². The member settlement acts through the same grip.",234,<>
    {hatch(72,72,256,27)}{hatch(72,145,256,27)}
    {path('M72 90L65 82H40L33 90V154L40 162H65L72 154Z',1.6,ink,wash)}
    {path('M33 101H72 M33 143H72',1,gray)}
    {path('M72 104H378L384 110V134L378 140H72Z',1.6,ink,paper)}
    {path('M264 107H381 M264 137H381 M264 104V140',1,gray)}
    {Array.from({length:18},(_,i)=><g key={i}>
      {path(`M${266+i*6.4} 104l-2 3 M${266+i*6.4} 140l2-3`,1,gray)}
    </g>)}
    {path('M328 104V87L335 80H360L367 87V104Z M328 140V157L335 164H360L367 157V140Z',1.7,ink,wash)}
    {path('M334 81V103 M360 81V103 M334 141V163 M360 141V163',1,gray)}
    {axis(17,122,401,122)}
    {span(72,264,41,66,'30 mm')}{span(264,328,41,66,'10 mm')}
    {path('M264 67V101',1,gray,'none','4 4')}
    {label(168,127,'80 mm²')}{label(296,127,'50 mm²',ink,'middle',15)}
    {label(210,199,'Preload 18 kN',inside)}{label(210,221,'Axial section · NTS',gray,'middle',14)}
  </>),
  'problem-2':drawing("Turn from the seated position",
    "At left a nut in end view carries a reference mark. A dashed arc marks 30 degrees from seating. At right an enlarged single-start thread profile has 1.5 mm axial pitch between adjacent crests.",206,<>
    {circle(96,105,67,paper,gray,1)}
    {path('M40 105L68 56.5H124L152 105L124 153.5H68Z',1.8,ink,wash)}
    {circle(96,105,39)}{circle(96,105,34,paper,gray,1)}
    {axis(26,105,165,105)}{axis(96,25,96,178)}
    {path('M96 55V26 M119 65L136 35',1.4,inside)}
    {path('M96 30A75 75 0 0 1 133.5 40.05',2,motion,'none','5 3')}
    {arrow(124,35.4,133.5,40.05,motion)}{label(154,28,'30°',motion)}
    {path('M214 125l17 -27h8l14 27h8l14 -27h8l14 27h8l14 -27h8l14 27h8l14 -27h8l14 27v24H214Z',1.8,ink,wash)}
    {span(279,323,61,93,'1.5 mm')}
    {label(96,197,'End view',gray)}{label(299,177,'Single start')}{label(299,197,'Profile enlarged',gray,'middle',14)}
  </>),
} satisfies Figures
