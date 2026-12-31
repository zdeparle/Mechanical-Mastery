import {drawing,arrow,circle,label,path,rect,gray,ink,inside,motion,paper,wash,type Drawing} from '../../Ink'
const rails=<>
  {path('M65 76 H105 q0 -17 9 -17 q9 0 9 17 q0 -17 9 -17 q9 0 9 17 q0 -17 9 -17 q9 0 9 17 q0 -17 9 -17 q9 0 9 17 H353 M65 201 H353',2)}
  {path('M65 76 V104 l-8 5 l16 9 l-16 9 l16 9 l-16 9 l16 9 l-8 5 V201',1.8)}
  {label(141,40,'10.8 mH')}
  <g transform="translate(33 135) rotate(-90)">{label(0,0,'0.540 Ω')}</g>
  {[106,153,200].map(x=><g key={x}>{[107,139,171].map(y=><g key={y}>{circle(x,y,7,paper,inside,1.4)}{circle(x,y,1.5,inside,inside)}</g>)}</g>)}
  {rect(278,69,12,139,wash,ink,2)}
  {arrow(252,170,252,107,ink,true,1.6)}
  {label(230,134,'+i')}
  {label(230,158,'ref',ink,'middle',15)}
  {path('M304 76 V201 M298 76 H310 M298 201 H310',1.1,gray)}
  {label(313,144,'0.180 m',ink,'start')}
  {label(125,238,'0.350 T out of page',inside)}
  {arrow(267,233,363,233,ink,true,1.35)}
  {label(385,238,'+x')}
</>
export default {
  main:drawing("Moving side of the loop",
    "A vertical sliding bar of length 0.180 m moves right at 0.720 m/s. The 0.350 T field points out of the page. The upward current arrow through the bar is a positive reference only. The inductor is stationary.",259,<>
    {rails}
    {arrow(284,46,389,46,motion)}
    {label(336,30,'+0.720 m/s',motion)}
  </>),
  transfer:drawing("Return of the sliding bar",
    "At the reversal the bar is driven left at 0.360 m/s. The positive current reference remains upward through the bar, and the magnetic field still points out of the page. The sketch is taken at reversal.",259,<>
    {rails}
    {arrow(284,46,231,46,motion)}
    {label(290,30,'−0.360 m/s',motion)}
  </>)
} satisfies {main?:Drawing,transfer?:Drawing}
