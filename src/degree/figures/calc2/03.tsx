import {drawing,axis,green,paper,motion,ink,wash,gray,red,circle,rect,arrow,span,label,path,type Figures} from '../Ink'
import {trace,guide,tx,ty,axes,rise} from '../Plane'

const speed=(x:number)=>[213+3.28*x,187-126*Math.sqrt(1-(x/50)**2)] as const
// At 144 units per h, the two cuts are 108 and 192 units from x = 0.
const loadOrdinate=(s:number)=>146-92*(1+.45*s)/Math.pow(1+s*s,1.5)
const stripUpper=(s:number)=>[158+144*s,loadOrdinate(s)] as const

export const model={edition:'6fe99a027e0a', ...drawing('Two unequal cuts through a distributed load',
  'A rigid strip runs from x = −3h/4 to +4h/3. Downward arrows represent w(x) normal to the strip. At the interior datum x = 0 the load per length is q. The profile illustrates b = 0.45. The single support is omitted.',244,<>
  {rect(50,148,300,15,wash,ink)}
  {path(trace(stripUpper,-.75,4/3),1.7,red)}
  {Array.from({length:13},(_,i)=>{const x=50+i*25;return <g key={i}>
    {arrow(x,loadOrdinate((x-158)/144),x,145,red,false,1.55)}
  </g>})}
  {axis(158,29,158,210)}
  {circle(158,54,3,ink)}
  {label(139,45,'q')}{label(253,39,'w(x)',red)}
  {path('M251 45L228 59',1.2,red)}
  {arrow(30,190,395,190,ink,true,1.3)}
  {path('M50 166V198M350 166V198',1,gray)}
  {label(50,220,'−3h/4')}{label(158,220,'0')}{label(350,220,'4h/3')}{label(396,214,'x')}
  {label(210,16,'illustration at b = 0.45',gray)}
</>)}

export default {
  'example-1':drawing('A chord off center',
    'A circle of radius 30 mm has a vertical chord at x = 15 mm measured from its center O. The segment between the chord and the right-hand arc is shaded.',291,<>
      {circle(190,125,105,paper)}
      {path('M242.5 34.07A105 105 0 0 1 242.5 215.93Z',1.8,green,wash)}
      {axis(60,125,314,125)}{axis(190,6,190,241)}
      {circle(190,125,2.5,ink)}
      {arrow(190,125,115.75,50.75,ink,false,1.4)}{label(133,102,'R30')}
      {label(176,144,'O')}
      {span(190,242.5,270,238,'15')}
      {label(327,274,'mm',gray)}
      {label(307,67,'Chord',green,'start')}{path('M303 71H280L242.5 93',1,green)}
    </>),
  'example-2':drawing('Source above a strip',
    'The source is a units directly above the left end of a horizontal segment of length a. A strip of width dx at x is joined to the source by a straight line.',269,<>
      {path('M117 32V194H279',2)}
      {path('M117 32L228 194',1.8,green)}
      {path('M117 181h13v13',1,gray)}{rect(222,189,12,10,wash,ink)}
      {circle(117,32,5,red,red)}
      {label(132,31,'Source (0, a)',red,'start')}
      {label(199,90,'Distance',green,'start')}{path('M197 96l-29 10',1,green)}
      {label(252,166,'dx')}{path('M245 170l-12 16',1)}
      {label(117,215,'0')}{label(228,215,'x')}{label(279,215,'a')}
      {rise(82,32,194,108,'a')}{span(117,279,254,223,'a')}
    </>),
  'example-4':drawing('Speed between two gates',
    'Slider speed follows the upper half of an ellipse between x = −50 and 50 mm. Gates at −40 and 30 mm bound the trip. The curve reaches 100 mm/s at zero.',239,<>
      {axes(213,187,19,402,26)}
      {guide('M81.8 187V65 M311.4 187V65 M43 61h170')}
      {path(trace(speed,-50,50,200),1.35,gray)}
      {path(trace(speed,-40,30),2.8,green)}
      {label(227,27,'v (mm/s)',ink,'start')}
      {label(54,52,'100')}
      {tx(81.8,187,'−40')}{tx(213,187,'0')}{tx(311.4,187,'30')}
      {label(360,228,'x (mm)')}
      {arrow(119,133,285,133,motion)}
      {label(202,122,'Travel',motion)}
    </>),
  'problem-3':drawing('The specified part of the arc',
    'The shaded interval runs from x = −2 to x = 0. The arc of y = √(−4x − x²) continues left of the integration window as a broken line.',245,<>
      {path('M54 195A152 152 0 0 1 206 43',1.4,gray,'none','5 4')}
      {path('M206 195V43A152 152 0 0 1 358 195Z',1.75,green,wash)}
      {axes(358,195,22,401,22)}{guide('M206 43H330')}
      {tx(54,195,'−4')}{tx(206,195,'−2')}{tx(358,195,'0')}{ty(358,43,'2')}
      {label(379,33,'y')}{label(399,218,'x')}
    </>),
  assignment:drawing('The blank after two straight cuts',
    'An ellipse has semiaxes 100 mm horizontally and 40 mm vertically. The central piece between vertical cuts at x = −60 and +60 mm is retained. Dashed arcs show the waste.',220,<>
      <ellipse cx="210" cy="100" rx="172" ry="68.8" fill="none" stroke={gray} strokeWidth="1.25" strokeDasharray="6 4"/>
      {path('M106.8 44.96A172 68.8 0 0 1 313.2 44.96V155.04A172 68.8 0 0 1 106.8 155.04Z',1.7,green,wash)}
      {axis(19,100,402,100)}{axis(210,12,210,178)}
      {label(210,85,'Keep',green)}
      {label(29,150,'−100',gray)}{label(391,150,'100',gray)}
      {label(229,22,'40')}
      {span(106.8,313.2,203,160,'120 mm')}
    </>)
} satisfies Figures
