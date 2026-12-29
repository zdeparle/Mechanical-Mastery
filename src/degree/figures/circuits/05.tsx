import {drawing, ink, paper, red, gray, motion, path, rect, circle, label, arrow, type Figures} from '../Ink'

export default {
  'example-2': drawing("Reference polarity of a winding",
    "The current entering a 50 mH inductor’s upper reference terminal falls linearly from 2 A to 0.5 A in 10 ms. The upper terminal is marked positive for measuring voltage.", 205, <>
    {path('M69 22V166',1.6,ink)}{rect(62,68,14,52,paper,paper)}
    {path('M69 66a7 7 0 0 1 0 14a7 7 0 0 1 0 14a7 7 0 0 1 0 14a7 7 0 0 1 0 14',1.9,ink)}
    {label(90,100,"50 mH",ink,'start')}
    {circle(69,22,4,paper,ink)}{circle(69,166,4,paper,ink)}
    {arrow(69,28,69,60,red)}{label(46,43,'I',red)}
    {label(46,77,'+',ink)}{label(46,124,'−',ink)}
    {arrow(215,161,404,161,gray,true,1.5)}{arrow(215,161,215,20,gray,true,1.5)}
    {path('M215 45L370 132',2.5,red)}
    {path('M215 132H370V161',1,gray,'none','4 4')}
    {label(199,50,'2',ink,'end')}{label(199,137,'0.5',ink,'end')}
    {label(196,23,'A',red)}{label(215,184,'0')}{label(370,184,'10 ms')}
  </>),
  'example-3': drawing("A charged capacitor changes branches",
    "The selector common is the positive plate of the 20 μF capacitor. It moves at t = 0 from the left 6 V contact to the right 2 kΩ discharge contact. The three branches share a return.", 205, <>
    {path('M161 59H76V172H330V59H253 M207 82V172 M207 82L161 59',1.6,ink)}
    {circle(161,59,4,paper,ink)}{circle(253,59,4,paper,ink)}{circle(207,82,4,paper,ink)}{circle(207,172,3.1,ink,ink)}{path('M207 172v10m-13 0h26m-21 5h16m-12 5h8',1.6,ink)}
    {circle(76,115,22)}
    {path('M71 107h10m-5 -5v10m-5 12h10',2,red)}
    {label(44,120,"6 V",ink,'end')}{rect(191,125,32,8,paper,paper)}
    {path('M189 125h36m-36 8h36',2.4,ink)}
    {label(234,135,"20 μF",ink,'start')}{rect(321,90,18,50)}
    {label(350,120,"2 kΩ",ink,'start')}
    {label(183,120,'+',red)}{label(183,151,'−',red)}
    {label(119,43,'Before')}{label(300,43,'After')}
    {path('M179 49Q208 25 230 44',1.45,motion,'none','5 4')}{arrow(229,43,240,51,motion)}
    {label(207,25,'t = 0',motion)}
  </>),
  'problem-4': drawing("Joining positive plates through a resistor",
    "The 2 μF capacitor on the left starts at 3 V. The 3 μF capacitor on the right starts at 8 V. Their positive plates are linked by a finite resistance and their negative plates share a wire.", 173, <>
    {path('M100 145V45H314V145Z',1.6,ink)}{rect(182,36,50,18)}
    {label(207,27,"R",ink,'middle')}
    {rect(84,91,32,8,paper,paper)}
    {path('M82 91h36m-36 8h36',2.4,ink)}
    {label(73,101,"2 μF",ink,'end')}{rect(298,91,32,8,paper,paper)}
    {path('M296 91h36m-36 8h36',2.4,ink)}
    {label(341,101,"3 μF",ink,'start')}
    {[100,314].map(x=><g key={x}>
      {label(x===100?126:288,78,'+',red)}
      {label(x===100?126:288,125,'−',red)}
    </g>)}
    {label(150,101,'3 V')}{label(266,101,'8 V')}
  </>),
} satisfies Figures
