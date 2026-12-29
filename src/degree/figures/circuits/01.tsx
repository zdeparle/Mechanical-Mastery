import {drawing, ink, paper, wash, red, gray, path, rect, circle, label, arrow, type Figures} from '../Ink'

export default {
  'example-1': drawing("Two signed readings at a drive port",
    "The voltage reference is +24 V at the upper drive terminal relative to the lower one. The fixed current arrow points into that upper terminal for both readings, +2.5 A and −1.5 A.", 181, <>
    {rect(240,41,130,100,wash,ink,4)}
    {path('M54 62H240M54 120H240',1.8)}
    {arrow(105,62,189,62,red)}
    {circle(54,62,4,paper,ink)}{circle(54,120,4,paper,ink)}
    {label(54,44,'+',red)}{label(54,145,'−',red)}
    {label(55,97,'+24 V')}{label(305,97,'Drive')}
    {label(147,43,'I',red)}{label(186,156,'+2.5 A then −1.5 A',red)}
  </>),
  'example-2': drawing("A sensor turns on",
    "Current in milliamperes ramps from zero at t = 0 to 40 at 2 ms, then remains at 40 through 5 ms. Supply voltage stays at 5 V.", 191, <>
    {arrow(55,140,396,140,gray,true,1.4)}{arrow(55,140,55,16,gray,true,1.4)}
    {path('M55 46H177V140 M360 46V140',1,gray,'none','5 4')}
    {path('M55 140L177 46H360',2.6,red)}
    {circle(177,46,3,red,red)}{circle(360,46,3,red,red)}
    {label(41,27,'mA',gray,'end')}{label(42,52,'40',ink,'end')}
    {label(54,162,'0')}{label(177,162,'2')}{label(360,162,'5')}
    {label(392,162,'ms',gray)}{label(269,96,'5 V supply')}
  </>),
  'example-3': drawing("Source and two series elements",
    "One loop passes from the positive terminal of a 12 V source through a 4 Ω top resistor, then an 8 Ω right resistor and back to the negative terminal.", 173, <>
    {path('M91 139V43H316V139Z',1.6,ink)}
    {circle(91,91,22)}
    {path('M86 83h10m-5 -5v10m-5 12h10',2,red)}
    {label(59,96,"12 V",ink,'end')}{rect(180,34,50,18)}
    {label(205,25,"4 Ω",ink,'middle')}{rect(307,66,18,50)}
    {label(336,96,"8 Ω",ink,'start')}
    {path('M91 139v10m-13 0h26m-21 5h16m-12 5h8',1.6,ink)}
  </>),
  'assignment': drawing("Three intervals at a drive terminal",
    "At a steady +24 V the current reference points into the positive terminal. The drive draws 3 A for 2.0 s and 0.50 A for 1.0 s, then returns 2.0 A for 0.50 s.", 208, <>
    {arrow(44,112,399,112,gray,true,1.4)}
    {arrow(44,179,44,15,gray,true,1.4)}
    {path('M44 40H224 M224 100H314 M314 160H359',2.8,red)}
    {path('M224 40V112 M314 100V116 M314 146V160 M359 112V116 M359 146V160',1.1,gray,'none','5 4')}
    {label(33,101,'A',gray,'end')}{label(134,30,'3 A')}{label(269,90,'0.50 A')}
    {label(336,184,'−2.0 A')}{label(295,33,'+24 V')}{label(134,137,'2.0 s')}
    {label(265,137,'1.0 s')}{label(339,137,'0.50 s')}{label(129,183,'Positive into drive',gray)}
  </>),
} satisfies Figures
