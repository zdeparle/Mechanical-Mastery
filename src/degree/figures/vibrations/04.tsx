import {drawing, ink, wash, red, gray, path, rect, circle, label, arrow, hatch, coil, type Figures} from '../Ink'

export default {
  'example-3': drawing("Two shakers on one coordinate",
    "A 2.00 kg stage moves along a single axis. A spring of 2000 N/m and a damper of 20.0 N·s/m share its ground reference. Both force arrows point along the positive axis. They are sign conventions, with no assumed phase for B.", 207, <>
    {hatch(17,46,13,114)}
    {coil(30,66,198,7,10)}
    {path('M30 131H112.24 M112.24 120v22 M102.24 116h34v30h-34 M136.24 131H198',1.9)}
    {rect(198,49,85,103,wash,ink,4)}{label(240.5,106.5,'2.00 kg')}
    {circle(212,158,6)}{circle(269,158,6)}
    {path('M177 164H309',1.6)}
    {arrow(283,72,355,72,red)}{arrow(283,129,355,129,red)}
    {label(374,78,'A',red)}{label(374,135,'B',red)}
    {label(112,43,'2000 N/m')}{label(109,108,'20.0 N·s/m')}
    {arrow(210,29,274,29,gray,true,1.4)}{label(294,35,'+x',gray)}
    {label(235,194,'Positive force references',gray)}
  </>),
  'assignment': drawing("Test stations inside a continuous band",
    "Three isolated angular frequencies of 32, 40 and 48 rad/s are scheduled. The 7.60 mm amplitude ceiling applies everywhere between the outer two. The drawing shows the requirement and the test coordinates only.", 189, <>
    {arrow(52,139,399,139,gray,true,1.6)}{arrow(52,139,52,17,gray,true,1.6)}
    {path('M96 56H336',2.3,red)}
    {label(216,39,'7.60 mm ceiling',red)}
    {[96,216,336].map((x,i)=><g key={x}>
     {path('M'+x+' 56V139',1.1,gray,'none','5 5')}
     {path('M'+x+' 139v8',1.2,ink)}
     {label(x,168,String(32+8*i))}
    </g>)}
    {label(382,168,'rad/s',gray)}
    {label(26,32,'mm',gray)}
  </>),
} satisfies Figures
