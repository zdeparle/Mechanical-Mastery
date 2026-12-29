import {drawing, red, gray, motion, path, label, type Figures} from '../Ink'

export default {
  'assignment': drawing("Running time within a ten-hour block",
    "The first 6 h are at 300 rpm and 3.0 kN. Over the next 2 h the speed is 900 rpm and the load 1.5 kN. The bearing then stops for 2 h. No load is specified during the stop.", 248, <>
    {path('M77 104H387 M77 187H387 M77 29V187',1.3,gray)}
    {path('M257 26V190 M317 26V190 M377 26V190',1,gray,'none','4 4')}
    {path('M77 82H257V38H317V104H377',2.5,motion)}
    {path('M77 139H257V163H317',2.5,red)}
    {label(58,64,'rpm',gray,'end')}{label(58,156,'kN',gray,'end')}
    {label(158,65,'300',motion)}{label(287,25,'900',motion)}
    {label(158,127,'3.0',red)}{label(287,151,'1.5',red)}
    {label(347,72,'Stop',motion)}
    {[0,6,8,10].map(t=><g key={t}>{label(77+30*t,211,String(t))}</g>)}
    {label(155,226,'Elapsed hours',gray)}
  </>),
} satisfies Figures
