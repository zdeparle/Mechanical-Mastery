import {drawing, ink, wash, motion, path, rect, label, arrow, type Figures} from '../Ink'

export default {
  'example-2': drawing("A damper connecting two moving points",
    "A 20 N·s/m damper acts between two points of a symmetric pair. The indicated directions are the opposite signs of the supplied 40 Hz mode shape (1, −1). The two ends of the damper both move.", 162, <>
    {rect(72,74,52,55,wash,ink,4)}{rect(296,74,52,55,wash,ink,4)}
    {path('M124 101.5H207.95999999999998 M207.95999999999998 90.5v22 M197.95999999999998 86.5h34v30h-34 M231.95999999999998 101.5H296',1.9)}
    {label(98,107,'1')}{label(322,107,'2')}
    {arrow(98,51,163,51,motion)}{arrow(322,51,257,51,motion)}
    {label(210,29,'40 Hz mode (1, −1)',motion)}
    {label(210,146,'20 N·s/m')}
  </>),
} satisfies Figures
