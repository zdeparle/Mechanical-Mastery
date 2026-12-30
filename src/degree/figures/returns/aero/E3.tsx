import {drawing,arrow,circle,label,path,gray,ink,red,type PairDrawings} from '../../Ink'

export default {
  a:drawing("Pressure across the loaded strip",
    "The end taps bound the strip from x = 0 to 0.6 m and its width is 0.5 m. The measured pressure difference rises linearly from 10 Pa to 30 Pa at x = 0.2 m, then falls linearly to 0 Pa. Each value applies across the width.",240,<>
    {arrow(75,180,75,17,ink,false,1.3)}{arrow(75,180,385,180,ink,false,1.3)}
    {label(88,34,'Δp (Pa)',ink,'start')}
    {path('M69 60H81 M69 140H81 M166 174V186 M348 174V186',1.1)}
    {path('M75 60H166V180',1,gray,'none','4 4')}
    {path('M75 140L166 60L348 180',2.3,red)}
    {circle(75,140,4,red,red)}{circle(166,60,4,red,red)}{circle(348,180,4,red,red)}
    {label(59,66,'30',ink,'end')}{label(59,146,'10',ink,'end')}{label(59,186,'0',ink,'end')}
    {label(75,205,'0')}{label(166,205,'0.2')}{label(348,205,'0.6')}{label(211,231,'x (m)')}
    {label(306,36,'Width 0.5 m')}
  </>)
} satisfies PairDrawings
