import {drawing, ink, red, gray, path, label, arrow, type Figures} from '../Ink'

export default {
  'example-1': drawing("A bracket for the force imbalance",
    "A continuous, decreasing force imbalance is positive at 4 mm and negative at 12 mm. No value inside the interval is supplied. Each endpoint is marked by its sign, with the horizontal coordinate representing travel.", 157, <>
    {arrow(22,82,402,82,gray,true,1.4)}
    {path('M79 82H343M79 70V94 M343 70V94',2,ink)}
    {path('M79 32V58 M66 45H92 M330 45H356',2.3,red)}
    {label(79,117,'4 mm')}{label(343,117,'12 mm')}
    {label(210,27,'Imbalance sign',red)}
    {label(210,142,'Travel',gray)}
  </>),
} satisfies Figures
