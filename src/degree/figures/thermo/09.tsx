import {drawing, ink, paper, wash, red, gray, inside, path, rect, circle, label, arrow, type Figures} from '../Ink'

export default {
  'example-1': drawing("Reported engine transfers",
    "A source at 500 K delivers 100 kW to the cyclic machine. Reported work output is 50 kW to the right and heat rejection is 50 kW to the 300 K sink. These are reported values to be checked.", 240, <>
    {rect(86,13,186,35,wash,ink,3)}{rect(86,192,186,35,wash,ink,3)}
    {label(179,36,'Source 500 K')}{label(179,216,'Sink 300 K')}
    {circle(179,120,35)}{label(179,126,'Engine')}
    {arrow(179,48,179,85,red)}{arrow(179,155,179,192,red)}
    {arrow(214,120,376,120,inside,true)}
    {label(159,74,'100 kW',red,'end')}{label(159,177,'50 kW',red,'end')}
    {label(303,105,'Work 50 kW',inside)}
  </>),
  'example-3': drawing("A refrigerator working between reservoirs",
    "The lower reservoir at 260 K supplies 8 kW of heat to the refrigerator. Work enters from the right. The refrigerator rejects heat to the upper reservoir at 300 K.", 232, <>
    {rect(82,12,186,35,wash,ink,3)}{rect(82,184,186,35,wash,ink,3)}
    {label(175,36,'300 K')}{label(175,207,'260 K')}
    {rect(103,93,144,45,paper,ink,7)}
    {label(175,121,'Refrigerator')}
    {arrow(175,184,175,138,red)}{arrow(175,93,175,47,red)}
    {arrow(385,115,247,115,inside,true)}
    {label(155,167,'8 kW',red,'end')}{label(318,99,'Work in',inside)}
    {label(155,76,'Heat out',red,'end')}
  </>),
  'assignment': drawing("The compressor and the external fan",
    "The heat pump draws 2.0 kW, extracts heat at 270 K and delivers 9.0 kW to a 300 K space. The external fan draws 0.40 kW. Its heat goes outside the useful space. A dashed outline encloses both devices.", 276, <>
    {rect(34,14,180,33,wash,ink,3)}{rect(34,223,180,33,wash,ink,3)}
    {label(124,36,'Space 300 K')}{label(124,246,'Source 270 K')}
    {path('M19 76H398V196H19Z',1.3,gray,'none','6 4')}
    {rect(60,108,128,52,paper,ink,5)}
    {label(124,140,'Heat pump')}
    {circle(326,134,28)}
    {label(326,140,'Fan')}
    {arrow(124,108,124,47,red)}{arrow(124,223,124,160,red)}
    {arrow(326,106,326,47,red)}
    {arrow(241,134,188,134,inside,true)}{arrow(241,134,298,134,inside,true)}
    {circle(241,134,3,inside,inside)}
    {path('M241 134V237',1.8,inside)}
    {label(219,111,'2.0 kW',inside)}{label(287,180,'0.40 kW',inside)}
    {label(141,67,'9.0 kW',red,'start')}{label(326,34,'Outdoors',red)}
    {label(254,242,'Electrical',inside,'start')}
  </>),
} satisfies Figures
