import {drawing,arrow,axis,circle,label,path,rect,span,gray,ink,inside,motion,red,wash,type Figures} from '../Ink'

export default {
  'example-1':drawing("Chord directions at positive incidence",
    "With the air moving to the right, the wing chord descends by 6° toward the trailing edge. The positive normal force points upward and slightly right. The negative axial force points forward along the chord. The two force arrows use different scales.",235,<>
    {arrow(23,44,115,44,motion)}{label(69,29,'Air',motion)}
    {path('M173 128H395',1,gray,'none','4 4')}
    <g transform="translate(173 128) rotate(6)">
      {path('M-130 0C-128 -38,-21 -36,207 0C-14 18,-125 21,-130 0Z',1.65,ink,wash)}
      {axis(-142,0,226,0)}
      {arrow(0,0,0,-103)}{arrow(0,0,-81,0)}
      {circle(0,0,3,ink,ink)}
    </g>
    {label(198,31,'N = 30 N',red,'start')}
    {label(84,86,'A = −2 N',red)}
    {path('M74 92L108 120',1,red)}
    {path('M347 128A174 174 0 0 1 346.05 146.19 M347 137L369 102H388',1.15,inside)}
    {label(379,94,'6°',inside)}
    {label(39,153,'Nose',gray)}
    {label(210,193,'Positive axial direction is aft',gray,'middle',15)}
    {label(210,217,'Force arrows schematic',gray,'middle',14)}
  </>),
  'example-2':drawing("A rectangular wing seen in plan",
    "A single rectangular planform spans 1.20 m from tip to tip. Its leading and trailing edges are 0.25 m apart. Flow is normal to the span in this top view.",221,<>
    {rect(38,82,312,65)}
    {path('M38 82H350',2.8)}
    {axis(194,60,194,165)}
    {[80,140,248,308].map(x=><g key={x}>{arrow(x,15,x,64,motion,true,1.45)}</g>)}
    {label(194,43,'Air',motion)}
    {label(194,120,'Planform')}
    {span(38,350,201,154,'Span 1.20 m')}
    {path('M356 82H378 M356 147H378 M372 82V147 M369 90L372 82L375 90 M369 139L372 147L375 139',1,gray)}
    <g transform="translate(399 114.5) rotate(-90)">{label(0,0,'0.25 m')}</g>
  </>),
  'problem-4':drawing("Moment references on one chord",
    "The leading edge lies to the left. The second reference lies one quarter of the way aft. A small clockwise arrow shows positive nose-up rotation as viewed from the side. It is a sign convention only.",207,<>
    {path('M46 109C49 58,182 67,374 109C165 121,49 137,46 109Z',1.7,ink,wash)}
    {axis(22,109,397,109)}
    {circle(46,109,4.5,inside,inside)}{circle(128,109,4.5,inside,inside)}
    {span(46,128,172,137,'c/4')}
    {label(44,75,'LE',inside)}
    {label(128,60,'New point',inside)}
    {path('M128 66V102',1,inside)}
    {path('M240 48A53 53 0 0 1 325 66',1.7,motion,'none','5 3')}
    {arrow(319,56,325,66,motion,true)}
    {label(285,25,'+ nose up',motion)}
    {label(258,175,'Aft',gray)}{arrow(287,170,368,170,gray,true,1.3)}
  </>),
} satisfies Figures
