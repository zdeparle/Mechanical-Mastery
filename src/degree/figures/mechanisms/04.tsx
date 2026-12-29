import {drawing, ink, paper, wash, red, gray, motion, path, rect, circle, label, axis, arrow, hatch, type Figures} from '../Ink'

export default {
  'example-1': drawing("The rise and return intervals",
    "The left sector covers a 120° rise. The right sector covers a 60° return. The lift magnitude is 12 mm in both cases. The sectors are shown independently, with no dwell or phase implied.", 205, <>
    {path('M118 126H205A87 87 0 0 0 74.5 50.65Z',1.7,ink,wash)}
    {path('M264 126H351A87 87 0 0 0 307.5 50.65Z',1.7,ink,wash)}
    {path('M150 126A32 32 0 0 0 102 98.29 M296 126A32 32 0 0 0 280 98.29',1.6,red)}
    {circle(118,126,5,paper,ink,1.9)}{circle(264,126,5,paper,ink,1.9)}
    {label(142,81,'120°',red)}{label(321,102,'60°',red)}
    {label(118,153,'Rise')}{label(292,153,'Return')}
    {label(211,187,'Lift 12 mm · Same speed')}
  </>),
  'example-2': drawing("Normal direction at the roller contact",
    "The follower axis points right. A 2 kg follower accelerates outward at 6 m/s² against a 68 N inward spring load. The common normal through the roller center rises 25° above the guide. Only the local tangent of the cam is shown.", 221, <>
    {hatch(231,89,93,13)}{hatch(231,124,93,13)}
    {rect(124,102,226,22,paper,ink,2)}
    {circle(124,113,36,wash,ink,1.7)}
    {axis(66,113,381,113)}
    {path('M64.32 70.21L118.4 186.20',3)}
    {path('M46.96 148.92L268.1 45.80',1.6,gray,'none','6 4')}
    {path('M188 113A64 64 0 0 0 182.0 85.95',1.5,red)}
    {label(207,100,'25°',red)}
    {circle(124,113,5,paper,ink,1.9)}
    {circle(91.37,128.21,3.5,red,red)}
    {label(215,37,'Normal',gray)}{label(51,172,'Cam')}
    {arrow(322,71,374,71,motion)}{label(330,51,'6 m/s²',motion)}
    {arrow(382,113,332,113,red)}{label(366,148,'68 N',red)}
    {label(279,166,'2 kg')}{label(367,200,'NTS',gray)}
  </>),
} satisfies Figures
