import {drawing,type PairDrawings,ink,paper,wash,gray,motion,path,rect,circle,label,axis,arrow,span,hatch} from '../../Ink'

export default {
  a:drawing('Sliders on crossing guides',
    'A rod joins a slider at positive x on the horizontal guide to one at positive y on the vertical guide. The span x is twice y. Only the horizontal speed u is given.',226,<>
      {path('M92 24 V168 H384 M116 24 V144 H384',2,ink)}
      {axis(104,13,104,191)}{axis(64,156,399,156)}
      {rect(94,40,20,42,wash,ink,3)}{rect(273,146,42,20,wash,ink,3)}
      {path('M104 61 L294 156',14,ink)}{path('M104 61 L294 156',10,paper)}
      {circle(104,61,5)}{circle(294,156,5)}
      {span(104,294,206,173,'x = 2y')}
      {path('M86 61 H43 M59 156 H43 M50 61 V156',1,gray)}
      {path('M47 70 L50 61 L53 70 Z M47 147 L50 156 L53 147 Z',1,ink,ink)}
      {label(33,113,'y',ink,'middle',18)}
      {arrow(316,132,385,132,motion)}{label(350,118,'u',motion,'middle',19)}
      {label(136,42,'(0, y)',ink,'start')}{label(301,192,'(x, 0)',ink,'start')}
    </>),
  b:drawing('Cable from a fixed eye',
    'The eye is fixed 0.30 m above the reference corner. A taut span reaches a guide 0.40 m to the right of the corner. The guide moves right at 0.75 m/s.',232,<>
      {hatch(71,17,50,9)}{path('M90 26 V38 H102 V26',1.5,ink,wash)}
      {axis(96,39,96,191)}{axis(64,166,389,166)}
      {path('M96 46 L256 166',3)}
      {circle(96,46,9)}{circle(96,46,4,ink)}
      {label(120,47,'fixed eye',ink,'start',17)}
      {path('M152 179 H392',2)}{hatch(152,180,240,8,11)}
      {rect(237,154,38,24,wash,ink,4)}{circle(256,166,5)}
      {arrow(280,148,382,148,motion)}{label(331,131,'0.75 m/s',motion,'middle',17)}
      {path('M80 46 H34 M59 166 H34 M43 46 V166',1,gray)}
      {path('M40 55 L43 46 L46 55 Z M40 157 L43 166 L46 157 Z',1,ink,ink)}
      {label(51,112,'0.30 m',ink,'middle',17)}
      {span(96,256,218,192,'0.40 m')}
    </>)
} satisfies PairDrawings
