import {drawing, ink, wash, gray, motion, path, rect, label, arrow, hatch, type Figures} from '../Ink'

export default {
  'example-1': drawing("Pressure gradient between fixed plates",
    "In a 2 mm gap between two stationary walls the pressure falls by 1800 Pa per metre to the right. Newtonian oil in the gap has viscosity 0.020 Pa·s. The plate spacing is enlarged.", 170, <>
    {hatch(96,35,297,13)}{hatch(96,123,297,13)}
    {path('M96 48H68M96 123H68M73 48V123',1,gray)}
    {path('M73 48l-3 9h6ZM73 123l-3 -9h6Z',1,gray,gray)}
    {label(64,90.5,'2 mm',ink,'end',15)}
    {arrow(132,80,354,80,gray,true,1.5)}
    {label(243,68,'Pressure falls')}
    {label(243,107,'1800 Pa per metre')}
    {label(204,158,'Oil   0.020 Pa·s')}{label(370,158,'NTS',gray)}
  </>),
  'assignment': drawing("A moving wall against a pressure rise",
    "The upper plate moves at 0.60 m/s along +x. The vertical y coordinate starts at the fixed lower surface. Pressure increases to the right across a 1.0 mm film with zero net flow.", 197, <>
    {hatch(94,149,293,14)}{rect(103,46,277,15,wash,ink)}
    {arrow(139,30,235,30,motion)}{label(252,35,'0.60 m/s',motion,'start')}
    {arrow(116,149,189,149,ink,true,1.5)}{arrow(116,149,116,81,ink,true,1.5)}
    {label(205,144,'x')}{label(132,87,'y')}
    {arrow(211,104,351,104,gray,true,1.6)}{label(282,93,'Pressure rises')}
    {path('M100 61H79M100 149H79M84 61V149',1,gray)}
    {path('M84 61l-3 9h6ZM84 149l-3 -9h6Z',1,gray,gray)}
    {label(75,110,'1.0 mm',ink,'end',15)}
    {label(196,187,'Zero net flow')}{label(370,187,'NTS',gray)}
  </>),
} satisfies Figures
