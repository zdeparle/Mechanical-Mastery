import {drawing, ink, paper, wash, red, gray, motion, path, rect, circle, label, axis, arrow, span, support, hub, type Figures} from '../Ink'

export default {
  'example-1': drawing("Slider in a turning slot",
    "Viewed from above, a 0.40 kg slider is 0.30 m from a fixed pivot along a horizontal radial slot. It slides outward at 0.25 m/s relative to the slot, which is turning counterclockwise at 8 rad/s.", 198, <>
    {path('M85 80H380V126H85A23 23 0 0 1 85 80Z',1.8,ink,wash)}
    {rect(130,91,250,24,paper,ink)}{axis(42,103,398,103)}{hub(85,103,14)}
    {rect(234,92,59,22,wash,red,5)}{circle(264,103,6,paper,red,2)}
    {label(254,66,'0.40 kg')}
    {path('M264 72V89',1,gray)}
    {arrow(297,103,369,103,motion)}{label(350,66,'0.25 m/s',motion)}
    {path('M132 76A54 54 0 0 0 31 103',2,motion,'none','6 4')}
    {path('M27 91L31 103L36 91Z',1.5,motion,motion)}{label(85,34,'8 rad/s',motion)}
    {span(85,264,178,132,'0.30 m')}
  </>),
  'example-3': drawing("Tracking from a fixed optical head",
    "A slider moves left along a straight rail. A stationary optical head lies below the rail and to its left at this instant. The sight line is 5 m long. Range is closing at 3 m/s and bearing increases at 0.80 rad/s.", 254, <>
    {path('M20 40H397 M20 56H397',1.7)}{axis(13,48,406,48)}
    {rect(192,27,60,42,wash,ink,3)}{circle(222,48,7,paper,red,2)}
    {arrow(182,48,54,48,motion)}{label(118,30,'Constant speed',motion)}
    {path('M108 200L222 48',1.9,red)}{label(137,110,'5 m',red)}
    {path('M188 93H243',1,gray)}{label(248,98,'−3 m/s range rate',gray,'start',15)}
    {axis(91,200,389,200)}{path('M169 200A61 61 0 0 0 144.6 151.2',2,motion,'none','6 4')}
    {path('M155 153L144.6 151.2L149 161Z',1,motion,motion)}
    {label(189,178,'+0.80 rad/s',motion,'start')}
    {support(108,200)}{circle(108,200,10,wash)}{circle(108,200,4,paper,red,1.4)}
    {label(144,235,'Fixed head',gray,'start')}
  </>),
} satisfies Figures
