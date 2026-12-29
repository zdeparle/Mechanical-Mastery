import {drawing,arrow,circle,hatch,label,path,rect,span,gray,inside,motion,paper,red,wash,type Figures} from '../Ink'

export default {
  'example-1':drawing("Advance of a single crack front",
    "In the crack plane the initial front spans 10 mm. A neighboring parallel front lies a small distance da farther along the growth direction. The hatched strip is the projected increment of crack area.",232,<>
    {rect(69,48,310,128,paper)}
    {rect(69,48,138,128,wash)}
    {hatch(207,48,40,128)}
    {path('M207 48V176',2.4,inside)}
    {path('M247 48V176',2.2,inside,'none','4 4')}
    {label(138,104,'Existing')}{label(138,125,'crack')}
    {arrow(273,112,356,112,motion)}
    {label(314,96,'Growth',motion)}
    {span(207,247,28,43,'da')}
    {path('M62 48H38 M62 176H38 M43 48V176 M40 56L43 48L46 56 M40 168L43 176L46 168',1,gray)}
    <g transform="translate(26 112) rotate(-90)">{label(0,0,'10 mm')}</g>
    {label(210,208,'Crack plane · increment enlarged',gray,'middle',14)}
  </>),
  'assignment':drawing("Three compliance measurements",
    "Compliance increases from 0.010 to 0.012 to 0.014 mm/kN as crack size grows from 9 to 10 to 11 mm. The middle test is the 8 kN reference. Markers are the measured calibration points.",239,<>
    {path('M86 35V176H400',1.4,gray)}
    {label(131,22,'Compliance, mm/kN',gray,'middle',15)}
    {path('M125 153L357 45',1.7,inside)}
    {[9,10,11].map((a,i)=><g key={a}>
      {path(`M86 ${153-54*i}H${125+116*i}V176`,1,gray,'none','3 5')}
      {circle(125+116*i,153-54*i,4,inside,inside)}
      {label(73,158-54*i,(.010+.002*i).toFixed(3),inside,'end')}
      {label(125+116*i,199,String(a))}
    </g>)}
    {label(305,141,'8 kN test',red,'middle',15)}
    {path('M270 128L244 104',1,red)}
    {label(241,225,'Crack size, mm',gray,'middle',15)}
  </>),
} satisfies Figures
