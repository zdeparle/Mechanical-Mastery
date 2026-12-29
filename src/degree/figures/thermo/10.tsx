import {drawing, ink, wash, red, gray, green, path, rect, label, arrow, type Figures} from '../Ink'

export default {
  'example-1': drawing("The isolated pair of reservoirs",
    "Within one insulated boundary, a 500 K reservoir transfers 120 kJ of heat directly to a 300 K reservoir. The heat arrow runs left to right.", 154, <>
    {path('M17 43H402V138H17Z',1.3,gray,'none','7 4')}
    {rect(34,57,96,66,wash,ink,3)}{rect(288,57,96,66,wash,ink,3)}
    {label(82,96,'500 K')}{label(336,96,'300 K')}
    {arrow(130,90,288,90,red)}
    {label(210,76,'120 kJ',red)}
    {label(209,27,'Insulated boundary',gray)}
  </>),
  'example-3': drawing("Boundary and ambient temperatures",
    "A steady stream gains 0.90 kW/K in entropy flow from inlet to outlet. At one boundary at 400 K, the device receives 300 kW of heat. The reference environment is at 300 K.", 199, <>
    {rect(98,68,224,88,wash,ink,5)}
    {arrow(21,113,98,113,green,true)}{arrow(322,113,399,113,green,true)}
    {label(210,107,'Entropy flow gain')}{label(210,133,'0.90 kW/K')}
    {path('M151 68H269',3,red)}
    {arrow(210,18,210,64,red)}
    {label(191,33,'300 kW',red,'end')}{label(227,54,'400 K',red,'start')}
    {label(211,184,'Reference 300 K',gray)}
  </>),
} satisfies Figures
