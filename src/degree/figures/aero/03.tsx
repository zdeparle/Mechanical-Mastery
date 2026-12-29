import {drawing,arrow,circle,label,path,rect,span,gray,ink,inside,paper,red,wash,type Figures} from '../Ink'

export default {
  'example-2':drawing("Three taps and a piecewise linear load",
    "The lower-minus-upper coefficient rises linearly from zero at the leading edge to 1.5 at 20 percent chord and falls linearly to zero at the trailing edge. The x coordinate is the chord fraction ξ.",207,<>
    {path('M61 151L125 43L381 151Z',1.7,ink,wash)}
    {path('M61 24V151H401 M61 43H125V151',1,gray,'none','4 4')}
    {path('M61 151V26 M61 151H400',1.3)}
    {[[61,151],[125,43],[381,151]].map(([x,y],i)=><g key={i}>
     {circle(x,y,4,inside,inside)}
     {label(x,176,['0','0.20','1'][i])}
    </g>)}
    {label(39,48,'1.5')}{label(74,24,'ΔCₚ',inside,'start')}
    {label(237,196,'Chord fraction ξ',gray,'middle',15)}
  </>),
  'problem-2':drawing("Two uniform pressure panels",
    "The first quarter of chord carries a lower-minus-upper coefficient of 1.5. It drops to 0.50 on the rear three quarters. The discontinuity sits at ξ equal to 0.25.",224,<>
    {rect(59,48,80,105,wash,inside)}{rect(139,118,240,35,paper,inside)}
    {path('M59 18V153H400',1.3)}
    {label(57,20,'ΔCₚ',inside,'end')}
    {label(99,106,'1.5',inside)}
    {label(259,141,'0.50',inside)}
    {span(59,139,192,158,'0.25 c')}{span(139,379,192,158,'0.75 c')}
    {label(59,218,'Front',gray,'middle',14)}{label(379,218,'Rear',gray,'middle',14)}
  </>),
  'problem-3':drawing("Two load contributions along the chord",
    "Two upward normal contributions act at 0.125 and 0.625 of the chord measured from the leading edge. The forward contribution of 0.4 has twice the length of the aft contribution of 0.2.",199,<>
    {path('M50 127H370',3)}
    {circle(50,127,4,ink,ink)}
    {[90,250].map((x,i)=><g key={x}>
      {arrow(x,127,x,i?81:35)}
      {label(x,i?66:22,i?'0.2':'0.4',red)}
      {label(x,155,i?'0.625':'0.125')}
    </g>)}
    {label(46,105,'LE')}{label(370,155,'1')}
    {label(210,187,'Chord fraction from leading edge',gray,'middle',14)}
  </>),
} satisfies Figures
