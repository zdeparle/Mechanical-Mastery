import {drawing,label,path,circle,gray,red,inside,type Figures} from '../Ink'

export default {
  'example-1':drawing('An intermediate flow setting',
    'The two known points are 1.2 L/min at 29 K and 2.0 L/min at 21 K. A straight line joins them. The vertical guide marks 1.5 L/min without a labeled temperature value. The temperature axis starts at 20 K.',266,<>
    {path('M80 28V197H383')}
    {path('M80 53H102V197M80 181H358V197',1,gray,'none','4 5')}
    {path('M198 35V197',1.15,red,'none','6 4')}
    {path('M102 53L358 181',2,inside)}
    {circle(102,53,4,inside,inside)}{circle(358,181,4,inside,inside)}
    {label(64,58,'29',gray,'end')}{label(64,186,'21',gray,'end')}
    {label(102,223,'1.2')}{label(198,223,'1.5',red)}{label(358,223,'2.0')}
    {label(112,23,'Rise (K)')}{label(234,253,'Flow (L/min)')}
  </>),
  'example-2':drawing('A target pressure on a falling segment',
    'Flow goes from 2 to 8 L/min while pressure falls from 86 to 62 kPa along a straight segment. The target pressure of 70 kPa is marked. No corresponding flow is given.',254,<>
    {path('M70 22V201H388')}
    {path('M70 45H123V201M70 189H363V201',1,gray,'none','4 5')}
    {path('M70 141H387',1.2,red,'none','6 4')}
    {path('M123 45L363 189',2,inside)}
    {circle(123,45,4,inside,inside)}{circle(363,189,4,inside,inside)}
    {label(52,50,'86',gray,'end')}{label(52,146,'70',red,'end')}{label(52,194,'62',gray,'end')}
    {label(123,225,'2')}{label(363,225,'8')}
    {label(152,25,'Pressure (kPa)')}{label(240,238,'Flow (L/min)')}
  </>),
  assignment:drawing('Four pressure intervals and one requirement',
    'The pressure samples at 2, 5, 9 and 12 L/min are 84, 75, 51 and 24 kPa, each with a ±1 kPa bound. A crosshair points to 7 L/min and 64 kPa. It indicates a requirement, not an extra sample. No interpolant is shown.',316,<>
    {path('M78 32V235H388')}
    {path('M78 103H379M222 34V235',1.1,red,'none','6 4')}
    {path('M213 103H231M222 94V112',1.9,red)}
    {[84,75,51,24].map((v,i)=>{
      const f=[2,5,9,12][i],x=54+f*24,y=235-3*(v-20)
      return <g key={v}>
        {path('M78 '+y+'H'+x+'V235',1,gray,'none','3 5')}
        {path('M'+(x-6)+' '+(y-3)+'h12m-6 0v6m-6 0h12',1.7,inside)}
        {circle(x,y,1.5,inside,inside)}
        {label(63,y+5,String(v),gray,'end')}
        {label(x,258,String(f))}
      </g>
    })}
    {label(64,108,'64',red,'end')}{label(222,258,'7',red)}
    {label(144,22,'Pressure (kPa)')}{label(310,59,'±1 kPa',inside)}
    {label(218,282,'Flow (L/min)')}{label(222,307,'Cross = requirement',red,'middle',15)}
  </>)
} satisfies Figures
