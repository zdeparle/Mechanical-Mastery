import {drawing, ink, wash, red, gray, path, rect, label, arrow, span, type Figures} from '../Ink'

export default {
  'example-3': drawing("A compact before and after sintering",
    "Plan and edge views of the rectangular compact. After binder removal it is 100 by 50 by 20 mm. After sintering the two longer edges are 98 and 49 mm. The final thickness is unknown. All given dimensions use the same scale.", 244, <>
    {label(113,24,'Debound')}{label(308,24,'Sintered')}
    {rect(41,73,140,70,wash,ink)}{rect(239.4,73,137.2,68.6,wash,ink)}
    {span(41,181,58,69,'100 mm')}{span(239.4,376.6,58,69,'98 mm')}
    {label(111,113,'50 mm')}{label(308,112,'49 mm')}
    {path('M56 73V143M361.6 73V141.6',1,gray)}
    {path('M56 73l-3 8h6ZM56 143l-3 -8h6ZM361.6 73l-3 8h6ZM361.6 141.6l-3 -8h6Z',1,gray,gray)}
    {rect(41,171,140,28,wash,ink)}{label(111,191,'20 mm')}
    {path('M239.4 171H376.6M239.4 171V210M376.6 171V210',1.5,gray,'none','5 4')}
    {label(308,196,'?',red)}
    {label(210,229,'Edge views',gray)}
  </>),
  'problem-3': drawing("Loading relative to the build layers",
    "The two tensile coupon axes are perpendicular. The left one aligns with the upward build direction. The right one crosses the build direction at a right angle. Parallel horizontal lines represent the layers. Arrows show the loading directions only.", 258, <>
    {[0,90].map((a,i)=><g key={a} transform={'translate('+(i?286:121)+' 124) rotate('+a+')'}>
     {path('M-21 -74H21V-45Q10 -37 10 -26V26Q10 37 21 45V74H-21V45Q-10 37 -10 26V-26Q-10 -37 -21 -45Z',1.6,ink,wash)}
     {arrow(0,-75,0,-106,red)}{arrow(0,75,0,106,red)}
    </g>)}
    {[-65,-55,-25,-15,-5,5,15,25,55,65].map(y=><g key={y} transform={'translate(121 '+(124+y)+')'}>
     {path(Math.abs(y)>25?'M-20 0H20':'M-9 0H9',1,gray)}
    </g>)}
    {path('M213 119H359 M213 129H359 M213 109H241 M331 109H359 M213 139H241 M331 139H359',1,gray)}
    {arrow(50,167,50,73,gray,true,1.6)}
    {label(47,57,'Build',gray)}
    {label(121,248,'Along')}{label(286,182,'Across')}
  </>),
} satisfies Figures
