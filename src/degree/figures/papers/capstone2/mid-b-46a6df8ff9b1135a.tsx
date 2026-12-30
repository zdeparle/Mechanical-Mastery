import {drawing,arrow,axis,circle,label,path,rect,span,gray,ink,inside,paper,red,wash,type Drawing} from '../../Ink'

export default {
  3:drawing("Two shoulder positions on one datum",
    "The same datum defines both shoulder readings, 32.15 and 54.83 mm. Each has a common zero offset and its own measurement error. Neither spacing nor offset corrections are shown.",205,<>
    {path('M42 73H222V94H349V107H398V137H349V150H222V171H42Z',1.6,ink,wash)}
    {axis(24,122,404,122)}
    {path('M42 50V186',1.8,inside)}
    {span(42,222,62,70,'32.15 mm')}
    {span(42,349,33,59,'54.83 mm')}
    {path('M349 54V90',1,gray)}
    {label(42,198,'Datum',inside)}
  </>),
  4:drawing("Trigger and optical sensor timestamps",
    "The trigger is stamped 410.0 ms on the controller clock. Light is detected at 423.6 ms on a second clock leading by 3.1 ±0.6 ms. Both stamps have ±0.2 ms error bounds. Positions are schematic.",185,<>
    {[72,139].map((y,i)=><g key={y}>
      {arrow(124,y,393,y,ink,true,1.35)}
      {label(110,y+5,i?'Light':'Trigger',ink,'end')}
    </g>)}
    {circle(169,72,5,inside,inside)}{circle(335,139,5,red,red)}
    {label(169,56,'410.0 ms',inside)}
    {label(335,125,'423.6 ms',red)}
    {label(210,21,'Sensor clock ahead by 3.1 ± 0.6 ms',gray,'middle',15)}
    {label(212,174,'Each stamp ±0.2 ms · NTS',gray,'middle',15)}
  </>),
  7:drawing("First and fourth rim peaks",
    "Two same-sign peaks are shown, the first at 1.60 mm and the fourth at 0.20 mm. Their separation is 0.75 s. Heights of peaks two and three are not plotted.",180,<>
    {path('M50 130H375',1.5)}
    {path('M87 34V130 M327 118V130',1.4,gray,'none','4 4')}
    {circle(87,34,5,inside,inside)}{circle(327,118,5,inside,inside)}
    {label(103,38,'Peak 1 · 1.60 mm',inside,'start')}
    {label(327,81,'Peak 4',inside)}{label(327,102,'0.20 mm',inside)}
    {span(87,327,165,136,'0.75 s')}
  </>),
  10:drawing("Reference checks around one trial block",
    "An opening 18 s pulse and a different closing 18 s pulse bracket up to eight 23 s trials. A reference check belongs to one block. The widths are schematic and no full schedule is drawn.",159,<>
    {rect(20,55,75,46,wash,inside)}
    {rect(106,55,207,46,paper,ink)}
    {rect(324,55,75,46,wash,inside)}
    {label(57,83,'18 s',inside)}{label(209,83,'Up to 8 trials')}{label(361,83,'18 s',inside)}
    {label(57,39,'Ref.',inside)}{label(209,39,'23 s each')}{label(361,39,'Ref.',inside)}
    {path('M20 111V121H399V111',1,gray)}
    {label(209,145,'One block · NTS',gray,'middle',14)}
  </>),
  11:drawing("Reference readings and trial order",
    "Eight trials are grouped in fours. The signed reference offsets are +0.02 degrees before trial 1, +0.05 after trial 4 and −0.01 after trial 8. Trial 4 reports +0.06 degrees. No pass or fail designation is shown.",168,<>
    {[50,210,370].map((x,i)=><g key={x}>
      {path(`M${x} 43V107`,1.6,inside)}
      {label(x,34,['+0.02°','+0.05°','−0.01°'][i],inside)}
    </g>)}
    {Array.from({length:8},(_,i)=><g key={i}>
      {rect(54+i*40,62,32,35,i===3?wash:paper)}
      {label(70+i*40,85,String(i+1))}
    </g>)}
    {path('M190 98V118',1,gray)}
    {label(190,141,'Trial 4   +0.06°')}
  </>),
} satisfies Record<number,Drawing>
