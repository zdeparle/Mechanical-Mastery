import {drawing, ink, paper, wash, red, gray, motion, path, rect, circle, label, axis, arrow, span, hatch, hub, type Figures} from '../Ink'

export default {
  'example-1': drawing("A marked point at contact",
    "A wheel of radius 0.25 m rolls right on a fixed level track. The center has constant speed 2 m/s. P marks the material point on the rim touching the track at this instant.", 232, <>
    {path('M35 192H389',2)}{hatch(44,193,337,11,12)}
    {circle(180,110,82,wash)}{circle(180,110,69,paper)}
    {path('M180 110L122 52 M180 110L238 168 M180 110L238 52 M180 110L122 168',3,gray)}
    {hub(180,110,16)}{axis(81,110,292,110)}
    {path('M180 130V190',2.2,red)}{circle(180,192,5,paper,red,2)}{label(200,182,'P',red)}
    {arrow(200,110,358,110,motion)}{label(312,94,'2 m/s',motion)}
    {path('M180 28H59V110H90 M56 37L59 28L62 37M56 101L59 110L62 101',1,gray)}
    {label(53,74,'0.25 m',gray,'middle',15)}
    {label(313,224,'Fixed track',gray)}
  </>),
  'example-3': drawing("A circular channel on a turning table",
    "The table turns counterclockwise at 4 rad/s about O. The channel center C is 0.30 m right of O. The slider is 0.20 m directly above C, traveling clockwise at 0.80 m/s relative to the table.", 275, <>
    {rect(25,34,317,200,wash,gray,32)}
    {circle(243,134,89,paper,ink,1.6)}{circle(243,134,71,wash)}
    {axis(66,134,351,134)}{axis(243,42,243,225)}
    {hub(123,134,15)}{label(123,168,'O')}{circle(243,134,3,ink)}{label(226,150,'C')}
    {circle(243,54,8,paper,red,2)}{circle(243,54,2.5,red,red)}
    {arrow(255,54,339,54,motion)}{label(315,23,'0.80 m/s relative',motion)}
    {path('M148 101A41.4 41.4 0 0 0 83 145',2,motion,'none','6 4')}
    {path('M76 136L83 145L86 134Z',1,motion,motion)}{label(112,73,'4 rad/s',motion)}
    {path('M346 54H371 M346 134H371 M365 54V134 M362 63L365 54L368 63 M362 125L365 134L368 125',1,gray)}
    {label(367,101,'0.20 m',gray,'middle',15)}
    {span(123,243,261,236,'0.30 m')}
  </>),
  'problem-4': drawing("A translating pin and a guided pin",
    "The separation from A to B is 0.30 m right and 0.20 m up. B is constrained to the horizontal guide. A accelerates at (2, −0.60) m/s² and the link turns clockwise at 3 rad/s.", 240, <>
    {path('M182 40H395 M182 60H395',1.5)}{axis(165,50,402,50)}
    {rect(254,32,50,36,wash,ink,3)}
    {path('M99 170L279 50',17)}{path('M99 170L279 50',13,wash)}
    {circle(99,170,6)}{circle(279,50,6)}
    {label(78,163,'A')}{label(311,24,'B')}
    {arrow(109,173,209,203,motion)}{label(288,219,'(2, −0.60) m/s²',motion)}
    {path('M164 90A44 44 0 0 1 229 131',2,motion,'none','6 4')}
    {path('M225 120L229 131L234 120Z',1,motion,motion)}{label(293,125,'3 rad/s',motion)}
    {path('M88 170H43V50H159M40 59L43 50L46 59M40 161L43 170L46 161',1,gray)}
    {label(45,112,'0.20 m',gray,'middle',15)}
    {path('M99 167V23M279 34V23M99 29H279 M107 26L99 29L107 32 M271 26L279 29L271 32',1,gray)}
    {label(189,22,'0.30 m')}
  </>),
} satisfies Figures
