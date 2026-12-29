import {drawing, ink, paper, wash, red, gray, motion, path, label, axis, arrow, type Figures} from '../Ink'

export default {
  'example-3': drawing("The speed used by a contraction rating",
    "The flow moves right through a contraction. Upstream speed is 1 m/s and downstream speed is 4 m/s. The loss coefficient K = 0.50 is referenced to the downstream speed.", 171, <>
    {path('M22 33H138L216 58H395 M22 133H138L216 108H395',2.1)}
    {axis(21,83,398,83)}
    {arrow(57,83,96,83,motion)}{arrow(229,83,385,83,motion)}
    {label(77,60,'1 m/s',motion)}{label(307,45,'4 m/s',motion)}
    {path('M290 108V126H326',1,gray)}
    {label(303,150,'K = 0.50 here',red)}{label(167,150,'NTS',gray)}
  </>),
  'assignment': drawing("An entrance, two bends and a valve",
    "The hose has a 20 mm bore and 4 m total length. The indicated direction passes an entrance with K = 0.5, two elbows with K = 0.8 each and a valve with K = 6.0. Positions are schematic.", 214, <>
    {path('M28 34V118 M28 138V170',3)}
    {path('M28 128H125V54H388',24,ink)}
    {path('M20 128H125V54H396',20,paper)}
    {path('M296 37L345 71V37L296 71Z',1.8,ink,wash)}
    {path('M320.5 54V92M304 92H337',2)}
    {arrow(42,128,100,128,motion)}{arrow(151,54,220,54,motion)}
    {label(79,157,'0.50 L/s',motion)}
    {label(125,29,'0.8',red)}{label(155,141,'0.8',red)}
    {label(66,99,'0.5',red)}{label(321,119,'6.0',red)}
    {label(198,192,'K values · 4 m hose · 20 mm bore')}{label(371,192,'NTS',gray)}
  </>),
} satisfies Figures
