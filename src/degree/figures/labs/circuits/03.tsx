import {drawing,ink,wash,red,inside,path,rect,circle,label,arrow} from '../../Ink'

const resistor=(x:number,y:number,a=0)=><g transform={'translate('+x+' '+y+') rotate('+a+')'}>
  {path('M-28 0h4l4 -8l8 16l8 -16l8 16l8 -16l8 16l4 -8h4',1.8)}
</g>

export default drawing('Recorder terminals',
  'Separate source currents enter nodes A and B. The bridge R joins A and B. The A branch uses 2 kΩ and the B branch 4 kΩ to a common ground. The optional recorder also connects from B to ground. Its internal circuit is unspecified.',248,<>
    {path('M90 76 H142 M198 76 H273 M90 76 V107 M273 76 V107 M90 163 V194 H367 M273 163 V194',1.8)}
    {resistor(170,76)}{resistor(90,135,90)}{resistor(273,135,90)}
    {arrow(22,76,85,76,red)}{arrow(273,20,273,71,red)}
    {label(49,61,'Iₐ',red,'middle',21)}{label(298,42,'Iᵦ',red,'middle',21)}
    {label(90,55,'A',ink,'middle',18)}{label(249,59,'B',ink,'middle',18)}
    {label(170,53,'R',ink,'middle',19)}
    {label(67,141,'2 kΩ',ink,'end',17)}{label(247,141,'4 kΩ',ink,'end',17)}
    {path('M273 76 H367 V104 M367 166 V194',1.7,inside,'none','6 4')}
    {rect(317,104,98,62,wash,inside,4)}
    {label(366,130,'optional',inside,'middle',16)}
    {label(366,151,'recorder',inside,'middle',16)}
    {path('M170 194 V210 M151 210 H189 M157 216 H183 M164 222 H176',1.8)}
    {[[90,76],[273,76],[273,194],[170,194]].map(([x,y])=><g key={x+'-'+y}>{circle(x,y,3.5,ink)}</g>)}
    {label(217,231,'ground',ink,'start',16)}
  </>)
