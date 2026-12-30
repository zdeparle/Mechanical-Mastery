import {drawing,arrow,axis,circle,label,path,rect,support,gray,ink,inside,motion,paper,red,wash,type Drawing} from '../../Ink'

export default {
  2:drawing("Upright body at a positive angle",
    "Angle θ is measured clockwise from the upward vertical in this schematic. Gravity acts downward, the torsion spring surrounds the pivot and the motor acts at the same axis. The bearing provides viscous resistance.",251,<>
    {axis(162,15,162,211)}
    <g transform="translate(162 195) rotate(28)">
      {rect(-12,-174,24,175,wash,ink,10)}
      {circle(0,-127,6,ink)}
    </g>
    {support(162,195)}
    {path('M162 195c12 0 7-14 -1-14c-24 0 -22 36 2 36c32 0 37-52 -2-52c-18 0-31 13-31 31v25',2,inside)}
    {path('M162 120A75 75 0 0 1 197 129',1.8,motion,'none','5 3')}{arrow(189,125,197,129,motion,true)}
    {label(185,110,'θ',motion)}
    {arrow(222,84,222,167)}
    {label(237,143,'Gravity',red,'start')}
    {label(81,179,'Spring',inside)}{path('M105 186L130 193',1,inside)}
    {path('M194 192L245 210H263',1,gray)}
    {label(269,206,'Motor and',ink,'start',15)}{label(269,228,'bearing',ink,'start',15)}
    {label(147,39,'Upright',gray,'end')}
  </>),
  3:drawing("Sensor offset in a unity return path",
    "Zero reference and negative feedback enter a gain of 3, followed by the plant. The bias of +0.40 is added to the measured output on the return path, before subtraction.",202,<>
    {arrow(18,52,62,52,ink,false,1.6)}{label(35,37,'0')}
    {circle(77,52,14)}{label(56,39,'+')}{label(94,80,'−')}
    {arrow(92,52,142,52,ink,false,1.6)}{rect(143,32,50,40)}{label(168,58,'3')}
    {arrow(194,52,236,52,ink,false,1.6)}
    {rect(237,32,77,40)}{label(275,58,'P(s)')}
    {arrow(315,52,403,52,ink,false,1.6)}
    {label(378,37,'y')}{circle(350,52,3,ink)}
    {path('M350 52V121',1.6)}{arrow(350,121,246,121,ink,false,1.6)}
    {circle(231,121,14)}{label(255,110,'+')}{label(248,149,'+')}
    {arrow(231,176,231,136)}{label(243,183,'0.40',red,'start')}
    {path('M217 121H77',1.6)}{arrow(77,121,77,67,ink,false,1.6)}
  </>),
  9:drawing("Two steps in the reference",
    "The reference r rises from zero to 0.5 at time zero and then to 1 at π/3 s. Only the input command is plotted.",177,<>
    {arrow(83,141,83,12,ink,true,1.4)}{arrow(25,136,403,136,ink,true,1.4)}
    {label(99,23,'r')}{label(393,160,'t (s)',ink,'end',15)}
    {path('M83 36H246V136M83 86H246',1,gray,'none','4 4')}
    {path('M25 136H83 M83 86H246M246 36H388',2.4,inside)}
    {path('M83 136V86M246 86V36',1.4,inside,'none','4 3')}
    {[83,246].map((x,i)=><g key={x}>{circle(x,136-i*50,4,paper,inside)}{circle(x,86-i*50,4,inside,inside)}</g>)}
    {label(66,41,'1',ink,'end')}{label(66,91,'0.5',ink,'end')}
    {label(83,159,'0')}{label(246,159,'π/3')}
  </>),
} satisfies Record<number,Drawing>
