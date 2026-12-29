import {drawing, ink, wash, red, gray, green, path, rect, circle, label, arrow, type Figures} from '../Ink'

export default {
  'example-1': drawing("The four ideal Otto states",
    "Schematic pressure versus volume cycle. State 1 at 300 K lies at the larger volume. Compression leads to 2, constant-volume heating to 3 at 1800 K, expansion to 4 and constant-volume cooling back to 1. The compression ratio is 8.", 248, <>
    {arrow(48,204,398,204,gray,true,1.5)}{arrow(48,204,48,15,gray,true,1.5)}
    {label(30,28,'p',gray)}{label(394,228,'V',gray)}
    {path('M91 104C121 148 191 164 334 178 M91 32C135 89 228 104 334 106',1.9)}
    {arrow(91,104,91,32,red)}{arrow(334,106,334,178,green,true)}
    {[32,104].map(y=><g key={y}>{circle(91,y,3,ink,ink)}</g>)}
    {circle(334,106,3,ink,ink)}{circle(334,178,3,ink,ink)}
    {label(74,110,'2')}{label(74,34,'3')}{label(353,111,'4')}{label(353,184,'1')}
    {label(107,28,'1800 K',red,'start')}{label(323,230,'300 K',green)}
    {label(313,33,'r = 8')}{label(313,57,'k = 1.4')}
    {label(84,230,'NTS',gray)}
  </>),
  'example-2': drawing("A finite cutoff in the Diesel cycle",
    "In this pressure–volume sketch, compression from 1 to 2 is followed by constant-pressure heating to 3. Expansion ends at 4 where cooling starts at constant volume. The compression ratio is 16 and the cutoff ratio is 2.", 231, <>
    {arrow(46,196,399,196,gray,true,1.5)}{arrow(46,196,46,16,gray,true,1.5)}
    {label(28,29,'p',gray)}{label(392,217,'V',gray)}
    {path('M90 52C93 112 142 162 341 171 M168 52C183 96 233 127 341 129',1.9)}
    {arrow(90,52,168,52,red)}{arrow(341,129,341,171,green,true)}
    {circle(90,52,3,ink,ink)}{circle(168,52,3,ink,ink)}
    {circle(341,129,3,ink,ink)}{circle(341,171,3,ink,ink)}
    {label(89,35,'2')}{label(168,35,'3')}{label(361,135,'4')}{label(361,177,'1')}
    {label(308,35,'r = 16')}{label(308,58,'rc = 2')}{label(308,81,'k = 1.4')}
    {label(84,219,'NTS',gray)}
  </>),
  'example-3': drawing("One flow path for the Brayton model",
    "The ideal gas moves clockwise from the compressor inlet at 300 K, through heating to the turbine inlet at 1350 K, then around the cooler. The compressor pressure ratio is 8. Shaft transfers are separate.", 254, <>
    {path('M90 205V59H330V205Z',1.8)}
    {arrow(90,191,90,157,green,true)}
    {arrow(107,59,147,59,green,true)}
    {arrow(330,73,330,103,green,true)}
    {arrow(314,205,273,205,green,true)}
    {rect(150,40,120,38,wash,ink,5)}{label(210,65,'Heating')}
    {rect(271,109,118,43,wash,ink,5)}{label(330,136,'Turbine')}
    {rect(150,186,120,38,wash,ink,5)}{label(210,211,'Cooling')}
    {rect(31,109,118,43,wash,ink,5)}{label(90,136,'Compressor')}
    {[[90,205],[90,59],[330,59],[330,205]].map(([x,y],i)=><g key={i}>
     {circle(x,y,4,red,red)}
     {label(x,y+(y===205?28:-17),['1 · 300 K','2','3 · 1350 K','4'][i],red)}
    </g>)}
    {label(210,138,'rp = 8')}
  </>),
} satisfies Figures
