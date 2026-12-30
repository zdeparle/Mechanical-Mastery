import {drawing,arrow,axis,circle,label,path,span,gray,ink,inside,motion,red,wash,type Drawing} from '../../Ink'

export default {
  1:drawing("Balance axes at the model chord",
    "The chord runs down 6 degrees from the downstream horizontal. A 0.95 N component points along it toward the trailing edge and 8.40 N acts along the upward normal. The arrow lengths are schematic.",205,<>
    <g transform="translate(60 128) rotate(6)">
      {path('M0 0C2 -19 68 -40 167 -23Q231 -14 307 0C169 6 11 15 0 0Z',1.6,ink,wash)}
      {axis(-12,0,318,0)}
      {circle(143,0,4)}
      {arrow(150,0,238,0)}
      {arrow(143,-6,143,-114)}
      {label(194,21,'0.95 N',red)}
    </g>
    {label(229,44,'8.40 N',red,'start')}
    {arrow(16,57,136,57,motion,true)}
    {label(75,40,'Downstream',motion)}
    {label(61,116,'LE',ink,'end')}
    {label(365,181,'TE')}
    {path('M60 128H387',1,gray,'none','4 3')}
    {label(356,108,'6° down',gray,'middle',15)}
    {label(174,193,'Loads schematic',gray,'middle',14)}
  </>),
  3:drawing("Chordwise pressure jump",
    "The lower-minus-upper pressure coefficient declines linearly from 1.8 at the nose to zero at the trailing edge. A vertical marker identifies the quarter-chord section, with positive normal load upward.",196,<>
    {arrow(52,144,396,144,ink,true,1.4)}
    {arrow(52,144,52,13,ink,true,1.4)}
    {path('M52 43L364 144',2.2,inside)}
    {label(39,48,'1.8',inside,'end')}
    {label(65,24,'ΔCₚ',inside,'start')}
    {path('M130 29V153',1.3,gray,'none','5 3')}
    {label(143,40,'Quarter chord',gray,'start',15)}
    {label(52,169,'0')}{label(130,169,'0.25')}{label(364,169,'1')}{label(396,168,'ξ')}
    {arrow(310,89,310,35,red,true)}{label(324,61,'+N',red,'start')}
  </>),
  6:drawing("Angular coordinate along the chord",
    "The arc starts at the leading-edge datum at θ = 0 on the left and ends at θ = π on the right. A generic point projects down to ξ on the chord. Positive incidence raises the nose. No camber or flow solution is shown.",210,<>
    {path('M72 143A137 137 0 0 1 346 143',1.6,inside)}
    {path('M72 143H346',2.2)}
    {path('M209 143L125 34.76',1.6)}
    {path('M125 34.76V151',1.3,gray,'none','5 3')}
    {circle(125,34.76,4,inside,inside)}
    {circle(209,143,3,ink,ink)}
    {path('M162 143A47 47 0 0 1 180.2 105.9',1.5,gray)}
    {label(148,117,'θ')}{label(124,168,'ξ')}
    {label(62,167,'0')}{label(347,167,'1')}
    {label(60,128,'LE',ink,'end')}{label(358,128,'TE',ink,'start')}
    {label(221,196,'Positive incidence raises LE',gray,'middle',14)}
  </>),
  10:drawing("Panel limits in chordwise projection",
    "The two panel averages refer to one projected width of 0.12 m. The upper value is −0.65 and the lower is +0.15. The section cut and thickness are schematic.",190,<>
    {path('M27 89Q189 50 393 105L387 119Q191 101 21 124Z',1.5,ink,wash)}
    {path('M126 41V149M293 41V149',1,gray,'none','5 4')}
    {path('M126 75Q207 68 293 83 M126 114Q208 110 293 113',2.5,inside)}
    {label(209,54,'Upper −0.65',inside)}{label(209,138,'Lower +0.15',inside)}
    {span(126,293,175,149,'0.12 m')}
    {arrow(22,48,100,48,motion,true)}{label(62,29,'30 m/s',motion)}
    {label(394,46,'Panel cut',gray,'end',14)}
  </>),
  12:drawing("Section axes and circulation convention",
    "The 0.45 m chord is shown with freestream along +x at 25 m/s and positive lift upward. A separate circular arrow defines positive circulation as counterclockwise. It indicates the sign convention only.",208,<>
    {path('M87 128C86 96 177 87 285 112L368 128Q212 127 133 137Q90 141 87 128Z',1.5,ink,wash)}
    {axis(70,128,390,128)}
    {arrow(22,77,119,77,motion,true)}
    {label(71,60,'25 m/s',motion)}{label(125,82,'+x',motion,'start')}
    {arrow(206,92,206,16)}{label(219,39,'+L',red,'start')}
    {path('M373 47A27 27 0 1 0 346 74',1.8,inside)}{arrow(337,72.5,346,74,inside,true)}
    {label(346,53,'+Γ',inside)}
    {label(340,96,'Convention',gray,'middle',14)}
    {span(87,368,184,144,'0.45 m')}
  </>),
} satisfies Record<number,Drawing>
