import {drawing,arrow,circle,hatch,label,path,rect,span,gray,ink,inside,motion,paper,type Figures} from '../Ink'

export default {
  'example-3':drawing("First index window and the repeat pitch",
    "The switch edge is the origin of forward travel. The first index lies between 4.70 and 5.30 mm from the switch. A separate ruler shows the 8.00 mm separation of consecutive marks on the same scale. Later arrival times remain unknown.",237,<>
    {path('M37 107H392 M57 66V123',1.55)}
    {label(57,52,'Switch')}
    {hatch(235.6,72,22.8,51)}
    {path('M235.6 67V55H258.4V67',1,inside)}
    {label(247,43,'4.70 to 5.30 mm',inside)}
    {arrow(82,86,194,86,motion,true,1.5)}
    {label(141,69,'100 mm/s',motion)}
    {label(57,145,'0')}{label(247,145,'First mark',inside)}
    {span(57,361,181,198,'8.00 mm')}
    {label(210,224,'Pitch between successive marks',gray,'middle',15)}
  </>),
  'assignment':drawing("Three event records on the same clock",
    "A has index edges at zero and 6 ms and a switch edge at 2 ms. B has a switch at 2 and index at 7 ms. C records both edges together at 2 ms. Squares and circles on opposite sides of each row distinguish the two inputs.",264,<>
    {rect(60,12,10,10,paper,ink)}{label(83,23,'Switch',ink,'start')}
    {circle(250,17,5,inside,inside)}{label(267,23,'Index',inside,'start')}
    {[0,1,2,3,4,5,6,7].map(t=><g key={t}>
     {path(`M${55+45*t} 37V217`,.8,gray,'none','2 5')}
     {label(55+45*t,235,String(t))}
    </g>)}
    {[71,130,189].map((y,i)=><g key={i}>
     {path(`M50 ${y}H394`,1.15,gray)}
     {label(24,y+5,['A','B','C'][i])}
     {path(`M145 ${y}v-13`,1.5)}
     {rect(140,y-23,10,10,paper,ink)}
     {[[0,6],[7],[2]][i].map(t=><g key={t}>
       {path(`M${55+45*t} ${y}v13`,1.45,inside)}
       {circle(55+45*t,y+17,4.5,inside,inside)}
     </g>)}
    </g>)}
    {label(215,256,'Time, ms',gray,'middle',14)}
  </>),
} satisfies Figures
