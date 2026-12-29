import {drawing, ink, red, gray, motion, path, circle, label, arrow, type Figures} from '../Ink'

export default {
  'example-1': drawing("Nonuniform pressure samples at a piston",
    "Uniform pressure acts over 0.002 m². Pressure above reference at 0, 0.02, 0.05 and 0.09 s is 0, 30, 20 and 0 kPa. Straight segments preserve the actual time intervals.", 214, <>
    {arrow(56,161,393,161,gray,true,1.4)}
    {arrow(56,161,56,16,gray,true,1.4)}
    {path('M56 41H126V161 M56 81H231V161',1,gray,'none','5 5')}
    {path('M56 161L126 41L231 81L371 161',2,red)}
    {[[56,161,0],[126,41,.02],[231,81,.05],[371,161,.09]].map(([x,y,t])=><g key={x}>
     {circle(x,y,4.1,ink,ink)}
     {label(x,184,String(t))}
    </g>)}
    {label(44,46,'30',ink,'end')}{label(44,86,'20',ink,'end')}
    {label(26,22,'kPa',gray)}
    {label(209,206,'Time in seconds',gray)}
    {label(284,43,'Area 0.002 m²')}
  </>),
  'assignment': drawing("A braking force that fades to zero",
    "The sled starts at +1 m/s. The only horizontal load is initially −120 N. It follows the specified quartic law until it reaches zero at 0.4 s. Force is drawn below the time axis throughout this interval.", 212, <>
    {arrow(85,46,393,46,gray,true,1.4)}
    {arrow(85,185,85,11,gray,true,1.4)}
    {path(Array.from({length:129},(_,i)=>(i?'L':'M')+(85+2.25*i)+' '+(46+132*(1-i/128)**4)).join(' '),2.35,red)}
    {circle(85,178,4,red,red)}{circle(373,46,4,red,red)}
    {label(45,183,'−120 N',red)}
    {label(68,40,'0')}{label(366,27,'0.4 s')}
    {label(274,79,'Time',gray)}
    {label(262,143,'Initial +1 m/s',motion)}
    {arrow(208,160,316,160,motion)}
  </>),
} satisfies Figures
