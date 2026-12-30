import {drawing,arrow,circle,label,path,rect,span,gray,ink,inside,paper,red,wash,type Drawing} from '../../Ink'

export default {
  1:drawing("Two event logs and clock offsets",
    "Clock A reports damage at 54.0 s and runs 3.0 to 3.4 s ahead of the common reference. Clock B reports a stop at 51.6 s and runs 0.4 to 0.6 s behind the reference. The offset intervals concern the clocks only.",176,<>
    {label(14,30,'Clock readings',gray,'start',15)}
    {label(270,30,'Offset from reference',gray,'middle',15)}
    {arrow(165,139,403,139,ink,true,1.4)}
    {path('M205 41V146',1,gray,'none','5 4')}
    {label(205,164,'0')}
    {label(16,64,'A   54.0 s',ink,'start')}
    {label(16,114,'B   51.6 s',ink,'start')}
    {path('M355 58H375M355 52V64M375 52V64 M175 108H185 M175 102V114M185 102V114',2,inside)}
    {label(338,63,'+3.0 to +3.4',inside,'end',15)}
    {label(219,112,'−0.6 to −0.4',inside,'start',15)}
    {label(398,164,'s',ink,'end')}
  </>),
  9:drawing("Coupon across a through-thickness flaw",
    "The intact coupon had width 20 mm. The crack runs inward 7 mm from one edge and through the 6 mm thickness. The recorded axial load is 15.6 kN. A separate schematic end view shows the thickness.",233,<>
    {path('M80 48H320V151H80V108L164 104L80 100Z',1.6,ink,wash)}
    {path('M80 100L164 104L80 108',1.6,inside)}
    {arrow(200,45,200,11)}{arrow(200,153,200,187)}
    {label(215,30,'15.6 kN',red,'start')}
    {span(80,164,81,97,'7 mm')}
    {span(80,320,140,118,'20 mm')}
    {rect(80,196,240,22,paper,ink)}
    {path('M80 196H164V218H80Z',1.4,inside,wash)}
    {label(334,212,'6 mm',ink,'start')}
    {label(315,177,'Section · NTS',gray,'middle',14)}
  </>),
  10:drawing("Distance ahead of a crack tip",
    "At the illustrated tip the positive radial coordinate r points straight ahead on the comparison ray. The sketch places no yield contour. The assigned opening intensity is 36 MPa·√m.",164,<>
    {path('M22 18H399V143H22V98L172 82L22 66Z',1.5,ink,wash)}
    {path('M22 66L172 82L22 98',1.8,inside)}
    {arrow(172,82,375,82,ink,true,1.5)}
    {circle(172,82,3,inside,inside)}
    {label(171,112,'Tip',inside)}
    {label(328,68,'+r')}
    {label(83,48,'Opening',inside)}
    {label(323,121,'Schematic',gray,'middle',14)}
  </>),
  11:drawing("Order of the four cycles",
    "The full histories read H, L, L, H for A and L, H, H, L for B. The dashed cut crosses the middle of cycle three. Column widths measure progress in cycles, independent of elapsed time.",177,<>
    {[0,1,2,3].map(i=><g key={i}>
      {label(107+i*82,27,String(i+1),gray)}
      {['HLLH','LHHL'].map((s,j)=><g key={j}>
        {rect(66+i*82,42+50*j,82,43,s[i]==='H'?wash:paper)}
        {label(87+i*82,69+50*j,s[i],inside)}
      </g>)}
    </g>)}
    {label(35,69,'A')}{label(35,119,'B')}
    {path('M271 33V147',2,red,'none','5 4')}
    {label(271,166,'Cut',red)}
  </>),
} satisfies Record<number,Drawing>
