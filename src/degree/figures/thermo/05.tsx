import {drawing, ink, red, gray, green, path, circle, label, arrow, type Figures} from '../Ink'

export default {
  'example-1': drawing("Different paths between the same states",
    "At 0.10 m³ and 300 kPa both paths start. One follows an isotherm to 0.20 m³ and 150 kPa. The other runs at constant pressure followed by a fall at constant volume to the same endpoint.", 251, <>
    {arrow(58,210,400,210,gray,true,1.5)}
    {arrow(58,210,58,15,gray,true,1.5)}
    {label(45,25,'kPa',gray,'end')}{label(394,234,'m³',gray)}
    {label(52,234,'0',gray)}
    {path('M58 66H198V210M58 138H338V210',1,gray,'none','4 4')}
    {path('M198 66H338V138',2.1,green)}
    {arrow(239,66,297,66,green,true)}{arrow(338,80,338,120,green,true)}
    {path(Array.from({length:41},(_,i)=>(i?'L':'M')+(198+3.5*i)+' '+(210-144/(1+i/40))).join(''),2.3,red)}
    {circle(198,66,4,ink,ink)}{circle(338,138,4,ink,ink)}
    {label(45,71,'300',ink,'end')}{label(45,143,'150',ink,'end')}
    {label(198,234,'0.10')}{label(338,234,'0.20')}
    {label(268,44,'Two stages',green)}{label(268,174,'Isotherm',red)}
    {path('M263 152V120',1.1,red)}
  </>),
} satisfies Figures
