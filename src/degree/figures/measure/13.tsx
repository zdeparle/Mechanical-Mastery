import {drawing, ink, paper, wash, red, gray, path, rect, circle, label, arrow, type Figures} from '../Ink'

export default {
  'example-1': drawing("Neighboring coupons from each bar",
    "Five stock bars independently provide two neighboring coupons each. One possible random assignment puts finish A on one coupon and B on the other within the same bar. Each coupon then provides 400 steady samples.", 234, <>
    {label(106,24,'Stock bar')}{label(293,24,'Adjacent coupons')}
    {[0,1,1,0,1].map((flip,i)=><g key={i} transform={'translate(0 '+(40+i*32)+')'}>
     {label(34,17,String(i+1))}
     {rect(60,0,107,23,wash,ink)}
     {path('M69 6H158 M69 14H158',.8,gray)}
     {arrow(175,11.5,208,11.5,gray,true,1.25)}
     {rect(222,0,71,23,flip?paper:wash,ink)}
     {rect(293,0,71,23,flip?wash:paper,ink)}
     {label(257,17,flip?'B':'A',flip?ink:red)}
     {label(328,17,flip?'A':'B',flip?red:ink)}
    </g>)}
    {label(210,222,'400 samples per coupon')}
  </>),
  'example-2': drawing("Power readings at unequal intervals",
    "A power record starts at 10 W. It reaches 14 W at 1 s and stays at 14 W through 5 s. Straight lines between readings show the specified linear interpolation. Equal horizontal lengths represent equal elapsed time.", 207, <>
    {arrow(65,161,397,161,gray,true,1.4)}
    {arrow(65,161,65,12,gray,true,1.4)}
    {path('M65 35H125V161 M365 35V161',1,gray,'none','6 4')}
    {path('M65 71L125 35H365',2.2,red)}
    {circle(65,71,4,ink,ink)}{circle(125,35,4,ink,ink)}{circle(365,35,4,ink,ink)}
    {label(52,76,'10 W',ink,'end')}{label(52,40,'14 W',ink,'end')}
    {label(65,186,'0')}{label(125,186,'1 s')}{label(365,186,'5 s')}
  </>),
} satisfies Figures
