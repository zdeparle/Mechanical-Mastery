import {drawing, ink, paper, wash, red, gray, green, motion, path, rect, circle, label, axis, arrow, span, hatch, type Drawing} from '../../Ink'

export default {
  1:drawing("Range to a moving camera",
    "The camera lies 3 m left of the fixed sensor’s vertical projection. Its horizontal guide lies 4 m below the sensor. The sloping range s joins the sensor and camera.", 234, <>
    {hatch(244,10,72,9)}{rect(269,19,22,14,ink)}{circle(280,26,6,paper,ink,1.5)}
    {axis(280,39,280,194)}{hatch(36,180,348,9)}
    {rect(146,158,58,14,wash,ink,2)}{circle(155,176,4)}{circle(195,176,4)}
    {circle(175,166,4,red,red)}{path('M175 166L280 26',1.8,red)}
    {label(202,86,'s',red)}{label(253,54,'Sensor',ink,'end')}
    {path('M280 26H359M201 166H359 M351 26V166',1,gray)}{label(351,101,'4 m')}
    {span(175,280,221,190,'x = −3 m')}
  </>),
  2:drawing("Follower on a circular guide",
    "A follower runs on the inner face of the guide. From the follower the radius to the center points right and downward along (0.8, −0.6). The path radius is 2.5 m.", 236, <>
    {path('M93.21 221A178.5 178.5 0 0 1 383.74 53.26',9,gray)}
    {path('M93.21 221A178.5 178.5 0 0 1 383.74 53.26',6,wash)}
    {path('M269 190L141 94',1.2,ink)}
    {circle(141,94,14,paper,ink,1.8)}{circle(141,94,3,ink)}
    {circle(269,190,4,ink)}{label(283,207,'O')}
    {arrow(141,94,197,136,green,true)}
    {label(162,172,'(0.8, −0.6)',green)}
    {path('M221 154L263 109H312',1,gray)}{label(318,115,'2.5 m',ink,'start')}
    {arrow(38,122,38,50,gray,true)}{label(38,36,'+y',gray)}
  </>),
  5:drawing("Impact on a level line",
    "The 3 kg cart trails the 6 kg cart. Before impact both move to the right at 5 and 1 m/s respectively. After impact only the 3 kg cart speed of 1.4 m/s to the right is marked.", 237, <>
    {[70,184].map(y=><g key={y}>
    {path('M18 '+(y+25)+'H404',1.6,gray)}
    {rect(53,y-11,94,26,wash,ink,3)}{rect(259,y-11,118,26,wash,ink,3)}
    {[69,131,278,358].map(x=><g key={x}>{circle(x,y+20,5)}</g>)}
    {label(100,y+7,'3 kg')}{label(318,y+7,'6 kg')}</g>)}
    {arrow(80,40,230,40,motion)}{arrow(302,40,332,40,motion)}
    {label(155,27,'5 m/s',motion)}{label(317,27,'1 m/s',motion)}
    {arrow(80,154,122,154,motion)}{label(101,140,'1.4 m/s',motion)}
    {label(317,150,'?',gray)}{label(22,26,'In',ink,'start')}{label(22,141,'Out',ink,'start')}
  </>),
  6:drawing("Two marks on a plate",
    "A and B are 0.50 m apart horizontally. The velocity at A points up at 0.60 m/s, while that at B points down at 0.20 m/s. The arrows share one speed scale.", 203, <>
    {rect(51,93,318,43,wash,ink,12)}{axis(33,114,385,114)}
    {circle(95,114,4,ink)}{circle(325,114,4,ink)}{label(77,119,'A')}{label(343,119,'B')}
    {arrow(95,114,95,24,motion)}{arrow(325,114,325,144,motion)}
    {label(113,43,'0.60 m/s',motion,'start')}{label(303,153,'0.20 m/s',motion,'end')}
    {span(95,325,187,153,'0.50 m')}
  </>),
  9:drawing("Two streams through a cart",
    "At the inlet the horizontal ground velocity is +3 m/s. The cart travels at +6 m/s on level rails. At the bottom port the outgoing grains descend vertically in cart coordinates.", 231, <>
    {path('M37 194H393',2,gray)}{circle(140,180,14,wash)}{circle(289,180,14,wash)}
    {path('M96 87L117 163H194V179H205V151H128L111 87Z M314 87L298 151H218V179H229V163H309L329 87Z',1.6,ink,wash)}
    {path('M117 111L139 107L171 114L201 103L245 119L307 112L298 151H128Z',1,gray,wash)}
    {label(213,140,'60 kg')}
    {arrow(71,43,131,43,motion)}{label(99,27,'+3 m/s',motion)}
    {label(101,70,'2 kg/s',gray)}
    {[0,1,2,3].map(j=><g key={j}>{circle(132+8*j,54+12*j,2.6,ink)}</g>)}
    {arrow(240,43,360,43,motion)}{label(300,27,'+6 m/s',motion)}
    {label(301,67,'Ground frame',motion)}
    {arrow(211,163,211,218,green,true)}
    {label(187,218,'Cart frame',green,'end')}{label(229,218,'2 kg/s',green,'start')}
  </>),
  10:drawing("Two measured velocity vectors",
    "The position of A is the origin. B lies 0.60 m right and 0.20 m above it. In m/s the measured velocities are (1.2, 0.6) at A and (0.6, 2.4) at B.", 236, <>
    {axis(36,177,391,177)}{axis(78,210,78,26)}
    {path('M78 177L258 117',20)}{path('M78 177L258 117',16,wash)}
    {circle(78,177,5)}{circle(258,117,5)}
    {arrow(78,177,126,153,motion)}{arrow(258,117,282,21,motion)}
    {label(61,169,'A')}{label(281,123,'B')}
    {label(125,130,'(1.2, 0.6)',motion)}{label(295,48,'(0.6, 2.4)',motion,'start',15)}
    {label(287,156,'(0.60, 0.20) m')}{label(391,165,'x',gray)}{label(60,32,'y',gray)}
    {label(210,214,'Velocities in m/s',motion)}
  </>),
  11:drawing("Instant of belt contact",
    "A wheel of radius R touches a level belt moving and accelerating to the right. The red dot marks the current wheel point at contact. The sense of spin is unspecified.", 210, <>
    {circle(181,87,68,wash,ink,2)}{circle(181,87,11)}{circle(181,87,2.5,ink)}
    {axis(92,87,285,87)}{path('M181 87L133 39',1.3)}{label(139,71,'R')}
    {rect(33,155,352,12,paper,ink,5)}
    {circle(181,155,4.5,red,red)}{path('M188 150L246 126H275',1,gray)}
    {label(283,132,'Wheel point',red,'start')}
    {arrow(55,187,119,187,motion)}{label(131,192,'Belt travel',motion,'start')}
    {arrow(291,187,355,187,green,true)}{label(374,192,'b',green)}
  </>),
} satisfies Record<number,Drawing>
