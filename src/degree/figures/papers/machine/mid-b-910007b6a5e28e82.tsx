import {drawing,arrow,axis,circle,coil,hatch,label,path,rect,gray,ink,inside,motion,red,wash,type Drawing} from '../../Ink'

export default {
  7:drawing("Parallel throat lines",
    "The two vertical welds are 120 mm long, centered on y = 0 at x = −40 and +40 mm. Their effective throats are 3.0 mm thick. A pure couple of magnitude 720 N·m acts at the centroid.",241,<>
    {rect(66,10,183,219,wash,ink,3)}
    {axis(30,119,290,119)}{axis(157,5,157,234)}
    {[93,221].map(x=><g key={x}>
      {rect(x-2.4,23,4.8,192,inside,inside)}
      {path(`M${x-6} 23h12 M${x-6} 215h12`,1,inside)}
    </g>)}
    {path('M85 23H44M85 215H44M50 23V215M47 31L50 23L53 31M47 207L50 215L53 207',1,gray)}
    <g transform="translate(34 119) rotate(-90)">{label(0,0,'120 mm')}</g>
    {circle(157,119,3,ink)}{label(143,107,'O')}
    {label(144,62,'−40',ink,'end',14)}{label(171,62,'+40',ink,'start',14)}
    {path('M224 35L270 35H278 M161 124L281 175H290',1,gray)}
    {label(284,40,'3.0 mm',inside,'start')}{label(284,60,'throat',inside,'start',14)}
    {label(292,120,'y = 0',gray,'start',15)}
    {label(293,163,'Couple',ink,'start',15)}{label(293,185,'720 N·m',red,'start')}
    {label(285,222,'x in mm',gray,'start',14)}
  </>),
  11:drawing("Spring lengths from a common seat",
    "Schematic lengths from a fixed seat. The spring is 75 mm long when free and 39 mm at solid height. Starting at an unknown installed length L the mechanism advances another 14 mm. The remaining clearance at full stroke must be at least 4 mm.",248,<>
    {hatch(34,34,8,177)}
    {coil(42,49,364,9,9)}
    {coil(42,110,300,9,9)}
    {coil(42,162,240,9,9)}
    {[364,300,240].map((x,i)=><g key={x}>{rect(x,[36,97,149][i],6,26,ink,ink)}</g>)}
    {path('M209 174V221M42 193H209',1,gray,'none','4 3')}
    {label(211,23,'Free 75 mm')}
    {label(146,87,'Installed L')}
    {arrow(306,132,246,132,motion,true)}
    {label(320,137,'14 mm',motion,'start')}
    {label(120,212,'Solid 39 mm')}
    {path('M240 179V219 M202 204H209 M240 204H256M201 201L209 204L201 207 M248 201L240 204L248 207',1,gray)}
    {label(262,209,'≥4 mm gap',inside,'start')}
    {label(210,239,'Installed positions schematic',gray,'middle',14)}
  </>),
} satisfies Record<number,Drawing>
