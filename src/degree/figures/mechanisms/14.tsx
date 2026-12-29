import {drawing, ink, paper, wash, red, gray, path, rect, circle, label, axis, arrow, support, hub, type Figures} from '../Ink'

export default {
  'example-1': drawing("The proposed large-gear loading",
    "End view of the draft model. The 180 mm pitch circle is loaded by a tangential 800 N force at P. The same draft adds a 72 N·m drive couple at the center. An illustrative counterclockwise sense is shown for both.", 247, <>
    {circle(165,117,90,wash)}{circle(165,117,78,paper,gray,1)}
    {hub(165,117,17)}
    {axis(51,117,299,117)}{axis(165,14,165,211)}
    {circle(255,117,4,red,red)}{arrow(255,117,255,28,red)}
    {label(277,43,'800 N',red,'start')}{label(270,135,'P',red)}
    {path('M201 97A41 41 0 1 0 172 157',1.9,red)}{arrow(170,157,182,154,red)}
    {path('M172 157L264 183H308',1,gray)}
    {label(317,188,'72 N·m',red,'start')}
    {label(165,234,'Pitch diameter 180 mm')}
  </>),
  'example-3': drawing("Two views of the reducer shaft",
    "Top drawing uses x right and y up. A gear is centered between bearings at 0 and 0.30 m. The tangential force reverses. The overhung pulley at 0.36 m sees +1000 N in y in either direction. Bottom drawing uses x right and z up. The separating load always acts along +z.", 317, <>
    {[86,217].map(y=><g key={y}>
     {support(65,y)}{support(320,y,true)}
     {rect(47,y-6,337,12,wash,ink)}
     {rect(180.5,y-23,24,46,paper,ink)}
     {rect(363,y-38,16,76,paper,ink,2)}
     {axis(39,y,395,y)}
    </g>)}
    {arrow(192.5,86,192.5,27,red)}{arrow(192.5,86,192.5,145,red)}
    {arrow(371,86,371,22,red)}
    {label(216,42,'Either',red,'start')}{label(216,64,'sense',red,'start')}
    {label(353,29,'1000 N',red,'end')}
    {arrow(192.5,217,192.5,161,red)}
    {label(209,178,'Separation',red,'start')}
    {label(45,42,'+y',gray)}{label(45,176,'+z',gray)}
    {label(65,276,'0')}{label(192,276,'Gear')}{label(310,276,'0.30')}{label(374,276,'0.36')}
    {label(171,305,'x in m · NTS',gray)}
  </>),
} satisfies Figures
