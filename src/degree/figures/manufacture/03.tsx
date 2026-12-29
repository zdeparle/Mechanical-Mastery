import {drawing, ink, paper, wash, red, gray, motion, path, rect, circle, label, axis, arrow, type Figures} from '../Ink'

export default {
  'example-1': drawing("The changing contact face",
    "The initial billet in elevation has height 30 mm and contact area 600 mm². The lower platen is fixed in this view. The dashed line indicates the final upper platen level, 20 mm above the lower face. No final diameter is assumed.", 231, <>
    {rect(62,176,286,19,wash,ink)}
    {rect(62,26,286,15,wash,ink)}
    {rect(142.81,41,124.38,135,paper,ink)}
    {axis(205,12,205,203)}
    {path('M142.81 41H267.19',3,red)}
    {path('M105 86H309',1.8,gray,'none','6 5')}
    {arrow(109,43,109,82,motion)}
    {path('M136 41H73M136 176H73M78 41V176',1,gray)}
    {path('M78 41l-3 9h6ZM78 176l-3 -9h6Z',1,gray,gray)}
    {label(69,113.5,'30 mm',ink,'end',15)}
    {path('M311 86H334M311 176H334M329 86V176',1,gray)}
    {path('M329 86l-3 9h6ZM329 176l-3 -9h6Z',1,gray,gray)}
    {label(338,136,'20 mm',ink,'start',15)}
    {label(205,129,'600 mm²',red)}{label(205,151,'initial face')}
    {label(205,220,'Final level dashed',gray)}
  </>),
  'example-2': drawing("Four readings during a press stroke",
    "Measured travel in millimetres increases to the right. The corresponding forces rise from 40 kN at zero travel through 65 and 100 kN at 2 and 4 mm to 150 kN at 6 mm. Straight line segments join consecutive points.", 227, <>
    {arrow(72,179,393,179,gray,true,1.4)}
    {arrow(72,179,72,15,gray,true,1.4)}
    {path('M72 139L164 114L256 79L348 29',2,red)}
    {[40,65,100,150].map((f,i)=><g key={f}>
     {path('M72 '+(179-f)+'H'+(72+92*i)+'V179',1,gray,'none','4 5')}
     {circle(72+92*i,179-f,3.8,ink,ink)}
     {label(57,184-f,String(f),ink,'end')}
     {label(72+92*i,203,i===3?'6 mm':String(2*i))}
    </g>)}

    {label(176,57,'Force in kN',red)}
  </>),
  'problem-4': drawing("Flow across an extrusion die",
    "A steady stream enters the die from the left. The upstream cross section is 900 mm² and the inlet speed is 6 mm/s. Downstream the cross section is 120 mm². The taper is illustrative. Arrow lengths give direction only.", 191, <>
    {path('M27 52H164L231 85H393V119H231L164 152H27',1.7,wash,wash)}
    {path('M27 52H164L231 85H393M393 119H231L164 152H27',1.7)}
    {path('M164 52V25H264V85H231Z M164 152V179H264V119H231Z',1.6,ink,paper)}
    {path('M174 52l13 -22M184 58l17 -28M194 63l20 -33M205 68l24 -38M216 73l27 -43M227 79l29 -49M240 79l18 -28M252 79l6 -9 M174 152l13 22M184 146l17 28M194 141l20 33M205 136l24 38M216 131l27 43M227 125l29 49M240 125l18 28M252 125l6 9',.85,gray)}
    {path('M52 52V152M309 85V119',2.6,red)}
    {arrow(72,104,140,104,motion)}{arrow(323,102,388,102,motion)}
    {label(108,89,'6 mm/s',motion)}
    {label(77,39,'900 mm²',red)}{label(334,70,'120 mm²',red)}
    {label(367,168,'NTS',gray)}
  </>),
} satisfies Figures
