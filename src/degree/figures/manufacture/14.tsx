import {drawing, ink, paper, red, gray, path, circle, label, type Figures} from '../Ink'

export default {
  'example-1': drawing("Part reading and subgroup mean",
    "Both rows show bore readings as deviations in micrometres from 40.000 mm. An individual reads 40.026 mm and has a 3 μm error bound. The fresh subgroup mean is 40.024 mm and the historical mean is 40.018 mm. Only the individual row carries the part specification.", 243, <>
    {label(210,24,'Deviation from 40.000 mm in μm')}
    {path('M55 70H355 M55 176H355',1.3,gray)}
    {path('M55 59V81 M355 59V81',2,red)}
    {circle(315,70,4.5,ink,ink)}
    {label(52,99,'0',red)}{label(355,99,'30',red)}
    {label(315,55,'26')}{label(55,55,'One part',ink,'start')}
    {label(199,100,'Bound ±3 μm',gray)}
    {circle(235,176,4.5,paper,ink,1.9)}
    {circle(295,176,4.5,ink,ink)}
    {label(235,161,'18')}{label(295,161,'24')}
    {label(55,158,'Mean',ink,'start')}
    {path('M235 186L207 205H172 M295 186L321 205H335',1.1,gray)}
    {label(168,228,'Historical')}{label(326,228,'Fresh')}
  </>),
} satisfies Figures
