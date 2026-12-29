import {drawing, ink, paper, wash, red, gray, motion, path, rect, circle, label, arrow, hatch, type Figures} from '../Ink'

export default {
  'example-1': drawing("A straight expansion path",
    "Pressure falls in a straight line on the pressure–volume axes from 300 kPa absolute at 0.10 m³ to 150 kPa absolute at 0.18 m³. Heat added is 30 kJ.", 252, <>
    {arrow(58,210,400,210,gray,true,1.5)}
    {arrow(58,210,58,15,gray,true,1.5)}
    {label(45,25,'kPa',gray,'end')}{label(394,234,'m³',gray)}
    {label(52,234,'0',gray)}
    {path('M58 66H218V210 M58 138H346V210',1,gray,'none','4 4')}
    {path('M218 66L346 138',2.3,red)}
    {arrow(259,89.0625,301,112.6875,red)}
    {circle(218,66,3.4,red,red)}{circle(346,138,3.4,red,red)}
    {label(45,71,'300',ink,'end')}{label(45,143,'150',ink,'end')}
    {label(218,234,'0.10')}{label(346,234,'0.18')}{label(205,29,'Heat in 30 kJ')}
  </>),
  'example-3': drawing("The load and the surrounding air",
    "The gas on the left is at 160 kPa absolute. The piston moves right, displacing 20 L into a room at 100 kPa. A separate rod delivers work to the frictionless load.", 182, <>
    {rect(26,60,205,92,wash,wash)}
    {path('M269 60H26V152H269',2)}
    {rect(244,99,82,13,paper,ink)}
    {rect(231,60,17,92,paper,ink)}
    {rect(326,81,72,49,wash,ink,4)}
    {path('M163 60V152',1.4,gray,'none','6 4')}
    {arrow(163,38,231,38,motion)}
    {label(197,25,'20 L',motion)}
    {label(362,112,'Load',ink,'middle')}
    {label(92,98,'Gas')}{label(92,121,'160 kPa')}
    {label(337,54,'100 kPa')}{label(337,31,'Room')}
    {label(374,167,'NTS',gray)}
  </>),
  'problem-3': drawing("An internal divider before release",
    "Inside a sealed rigid insulated vessel, gas fills the left chamber. A divider separates it from the evacuated right chamber. The external wall stays fixed while the internal divider opens.", 170, <>
    {hatch(45,42,331,12)}{hatch(45,133,331,12)}{hatch(45,54,12,79)}{hatch(364,54,12,79)}
    {rect(57,54,138,79,wash,ink)}
    {rect(195,54,8,79,paper,red)}
    {label(128,99,'Gas')}{label(285,99,'Vacuum')}
    {path('M199 54L228 20H255',1.25,red)}
    {label(266,26,'Divider',red,'start')}
  </>),
  'assignment': drawing("Recorded path with a final pressure drop",
    "The pressure–volume path starts at 2 L and 300 kPa, proceeds to 4 L at that pressure, slopes to 7 L and 150 kPa, then stays at 7 L through the fall to 100 kPa. All pressures are absolute.", 251, <>
    {arrow(58,210,400,210,gray,true,1.5)}
    {arrow(58,210,58,15,gray,true,1.5)}
    {label(45,25,'kPa',gray,'end')}{label(394,234,'L',gray)}
    {label(52,234,'0',gray)}
    {path('M58 66H138V210 M218 66V210 M58 138H338 M58 162H338V210',1,gray,'none','4 4')}
    {path('M138 66H218L338 138V162',2.2,red)}
    {arrow(165,66,194,66,red)}
    {arrow(264,93.6,290,109.2,red)}
    {arrow(338,143,338,160,red)}
    {circle(138,66,3,red,red)}{circle(218,66,3,red,red)}{circle(338,138,3,red,red)}
    {label(45,71,'300',ink,'end')}{label(45,143,'150',ink,'end')}{label(45,167,'100',ink,'end')}
    {label(138,234,'2')}{label(218,234,'4')}{label(338,234,'7')}
  </>),
} satisfies Figures
