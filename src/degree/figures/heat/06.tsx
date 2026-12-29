import {drawing, ink, wash, red, gray, green, path, rect, circle, label, span, type Figures} from '../Ink'

export default {
  'assignment': drawing("The same depth in two wall models",
    "Both sketches locate a point 8 mm from the cooled left face at x = 0. The first model continues rightward into a half-space. The second ends at 10 mm with its far face also cooled. Initial temperature is 180 °C.", 233, <>
    {path('M116 45H382L372 57L382 70L372 82L382 95H116Z',1.6,ink,wash)}
    {rect(116,154,220,50,wash,ink)}
    {path('M116 45V95M116 154V204M336 154V204',3,green)}
    {path('M292 70V179',1,gray,'none','6 4')}
    {circle(292,70,4,red,red)}{circle(292,179,4,red,red)}
    {span(116,292,30,44,'8 mm')}
    {span(116,336,137,150,'10 mm')}
    {label(67,76,'20 °C',green)}{label(67,184,'20 °C',green)}
    {label(378,184,'Cooled',green)}
    {label(195,75,'Half-space')}{label(195,184,'Finite wall')}
    {label(210,225,'Initially 180 °C',gray)}
  </>),
} satisfies Figures
