import {drawing, ink, red, gray, path, circle, label, arrow, type Figures} from '../Ink'

export default {
  'example-1': drawing("A step and two later samples",
    "Voltage starts at 2 V and eventually settles to 10 V. The measured output is 6 V after 0.20 s and 8 V after 0.40 s. The dashed line denotes the final level, with no response fit between observations.", 214, <>
    {arrow(58,174,396,174,gray,true,1.4)}
    {arrow(58,174,58,13,gray,true,1.4)}
    {path('M58 34H383',1.5,red,'none','6 4')}
    {label(184,24,'Final level',red)}
    {[2,6,8].map((v,i)=><g key={v}>
     {path('M58 '+(174-14*v)+'H'+(58+143*i)+'V174',1,gray,'none','4 4')}
     {circle(58+143*i,174-14*v,4,ink,ink)}
     {label(45,179-14*v,String(v),ink,'end')}
    </g>)}
    {label(45,39,'10',red,'end')}{label(18,80,'V',gray)}
    {label(58,199,'0')}{label(201,199,'0.20 s')}{label(344,199,'0.40 s')}
  </>),
  'problem-4': drawing("A calibration step with finite rise time",
    "First the reference temperature changes. The sensor responds to that changing temperature. Both contributions to the elapsed response are significant. The curves illustrate the time scales. No particular fit or exact delay is assumed.", 213, <>
    {arrow(56,164,394,164,gray,true,1.4)}{arrow(56,164,56,21,gray,true,1.4)}
    {label(318,192,'Time',gray)}{label(124,23,'Temperature',gray)}
    {path('M56 137H95C139 43 215 44 382 44',2.1,red)}
    {path('M56 137H95C170 137 158 56 382 47',2,ink,'none','6 4')}
    {path('M103 59H123L139 78M263 112H229L211 80',1,gray)}
    {label(114,50,'Input',red)}{label(307,119,'Probe')}
    {label(86,191,'NTS',gray)}
  </>),
} satisfies Figures
