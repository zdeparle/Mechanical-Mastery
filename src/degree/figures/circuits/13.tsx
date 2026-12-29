import {drawing, red, gray, green, path, label, arrow, type Figures} from '../Ink'

export default {
  'example-1': drawing("Voltage guarantees on one scale",
    "The driver guarantees a high of at least 2.9 V and a low of at most 0.35 V. The receiver accepts high at 2.3 V and above and low at 0.8 V and below. All levels share the same voltage scale.", 249, <>
    {label(128,27,'Driver')}{label(292,27,'Receiver')}
    {arrow(43,215,43,28,gray,true,1.5)}
    {label(26,38,'V',gray)}
    {path('M128 39V210 M292 39V210',1,gray)}
    {path('M115 65H304M115 95H304M115 170H304M115 192.5H304',1,gray,'none','5 5')}
    {path('M128 39V65H107M128 210V192.5H107',2.4,red)}
    {path('M292 39V95H313M292 210V170H313',2.4,green)}
    {label(98,71,'2.9',red,'end')}{label(98,198,'0.35',red,'end')}
    {label(323,101,'2.3',green,'start')}{label(323,176,'0.8',green,'start')}
    {label(210,55,'High')}{label(210,229,'Low')}
    {path('M43 210H341',1,gray)}{label(26,216,'0',gray)}
  </>),
} satisfies Figures
