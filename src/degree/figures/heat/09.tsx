import {drawing, ink, wash, red, gray, path, rect, label, arrow, span, type Figures} from '../Ink'

export default {
  'example-2': drawing("A vertical panel in still air",
    "The isothermal rectangular panel has height 0.20 m and width 0.30 m. One face is 40 K warmer than still air. Gravity points down, parallel to the height.", 212, <>
    {rect(128,53,195,130,wash,ink)}
    {path('M128 183H323',2.8,red)}
    {span(128,323,34,51,'0.30 m')}
    {path('M126 53H98M126 183H98M103 53V183',1,gray)}
    {path('M103 53l-3 9h6ZM103 183l-3 -9h6Z',1,gray,gray)}
    {label(94,123,'0.20 m',ink,'end',15)}
    {arrow(370,78,370,161,ink)}{label(370,63,'g')}
    {label(225,106,'One face')}{label(225,135,'+40 K',red)}
  </>),
  'problem-4': drawing("Two orientations of a warm surface",
    "The same plate is shown edge-on. The initial warm face is vertical. After the turn the horizontal plate’s warm face points downward into still air. The direction of gravity is unchanged.", 182, <>
    {rect(89,29,16,112,wash,ink)}{rect(247,77,112,16,wash,ink)}
    {path('M105 29V141 M247 93H359',3.4,red)}
    {label(118,90,'Warm',red,'start')}{label(303,116,'Warm',red)}
    {arrow(204,33,204,129,ink)}{label(186,71,'g')}
    {label(90,165,'Vertical')}{label(307,165,'Horizontal')}
  </>),
} satisfies Figures
