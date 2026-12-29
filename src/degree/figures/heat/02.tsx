import {drawing, ink, paper, wash, red, gray, green, path, rect, circle, label, axis, arrow, coil, type Figures} from '../Ink'

export default {
  'example-1': drawing("Thermal contact between two blocks",
    "A single 40 W stream crosses the shared 0.010 m² face from the hot block on the left to the cold block on the right. The 70 °C reading refers to the hot side of the interface.", 180, <>
    {rect(39,53,168,93,wash,ink)}{rect(213,53,168,93,paper,ink)}
    {path('M207 53V146 M213 53V146',2,red)}
    {arrow(102,100,315,100,red)}
    {label(132,88,'40 W',red)}{label(119,130,'Hot')}{label(297,130,'Cold')}
    {path('M203 62L167 26H117M217 62L253 26H302',1,gray)}
    {label(107,32,'70 °C',ink,'end')}{label(315,32,'?',red)}
    {label(211,169,'Interface 0.010 m²')}
  </>),
  'example-2': drawing("Two paths between isothermal faces",
    "The 60 °C face at left and 20 °C face at right share two independent paths. One has resistance 4 K/W and the other 12 K/W. They meet only at the common temperatures.", 169, <>
    {rect(85,19,16,130,wash,ink)}{rect(319,19,16,130,wash,ink)}
    {path('M93 19V149',2.6,red)}{path('M327 19V149',2.6,green)}
    {coil(101,58,319,7,9)}{coil(101,130,319,7,9)}
    {label(210,35,'4 K/W')}{label(210,107,'12 K/W')}
    {label(47,89,'60 °C',red)}{label(375,89,'20 °C',green)}
  </>),
  'example-3': drawing("Cylindrical insulation in cross section",
    "The annulus has inner radius 10 mm and outer radius 20 mm. The length into the page is 1 m. A 30 K difference is specified without naming a hotter face.", 237, <>
    {circle(146,108,90,wash,ink,1.8)}{circle(146,108,45,paper,ink,1.8)}
    {axis(37,108,260,108)}{axis(146,11,146,205)}
    {arrow(146,108,173,72,ink,true,1.45)}
    {arrow(146,108,218,162,ink,true,1.45)}
    {path('M173 72L218 42H268 M218 162L245 184H268',1,gray)}
    {label(281,48,'R 10 mm',ink,'start')}{label(281,191,'R 20 mm',ink,'start')}
    {label(317,113,'ΔT = 30 K',red)}
    {label(208,226,'Length into page 1 m')}
  </>),
} satisfies Figures
