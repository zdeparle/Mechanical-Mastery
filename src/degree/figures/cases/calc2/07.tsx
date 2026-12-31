import {drawing,arrow,circle,label,path,span,gray,green,ink,inside,red,type Drawing} from '../../Ink'
// 225 drawing units per metre, with the exact quadratic Bézier control.
const profile=<>
  {path('M161 140.47 V188 H167.3 V135.21',1.25,green,'none','4 3')}
  {arrow(44,188,44,18,ink,true,1.3)}
  {arrow(44,188,394,188,ink,true,1.3)}
  {label(24,28,'y')}
  {label(398,211,'x')}
  {path('M44 188 Q152 188 260 26',4,inside)}
  {path('M168 162 H234',1,green)}
  {label(242,150,'Support range',green,'start')}
  {label(242,176,'520–548 mm',green,'start')}
  {path('M260 39 V121',1,gray,'none','4 5')}
  {path('M260 186 V194',1,gray)}
  {span(44,260,232,194,'0.960 m')}
</>
export default {
  main:drawing("The rail in its vertical plane",
    "A rail starts level at the origin and rises to the right over 0.960 m. Gravity is downward. A narrow strip from 520 to 548 mm marks the available support positions.",245,<>
    {profile}
    {label(136,54,'0.800 kg/m',inside)}
    {path('M133 62 L143 92 L150 146',1,gray)}
    {arrow(352,39,352,94,red)}
    {label(370,72,'g',red)}
  </>),
  transfer:drawing("Tapered rail and removable tip",
    "The profile and support interval are unchanged. The mass per metre now varies along the rail. A removable tip, shown at the upper end, has a proposed mass of 0.120 kg.",245,<>
    {profile}
    {circle(260,26,8,red,ink)}
    {path('M269 26 H289',1,gray)}
    {label(298,31,'Tip',red,'start')}
    {label(298,54,'0.120 kg',red,'start')}
    {label(148,41,'0.800(1 − 0.28u) kg/m',inside,'middle',15)}
    {path('M116 50 L121 89 L146 149',1,gray)}
  </>)
} satisfies {main?:Drawing,transfer?:Drawing}
