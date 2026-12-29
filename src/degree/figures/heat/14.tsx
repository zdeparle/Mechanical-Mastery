import {drawing, ink, wash, red, gray, green, path, rect, label, arrow, coil, type Figures} from '../Ink'

export default {
  'example-1': drawing("A device inside the case heat budget",
    "A 20 W device connects through 0.70 K/W to a case at 320 K. Other devices heat the same case. The combined dissipation is 55 W. The diagram identifies where each power is measured.", 187, <>
    {rect(21,37,97,55,wash,ink,3)}
    {label(70,59,'Device')}{label(70,83,'20 W',red)}
    {coil(118,65,282,6,9)}{label(198,43,'0.70 K/W')}
    {rect(282,37,26,122,wash,ink)}
    {path('M295 37V159',2.2,green)}
    {arrow(122,127,282,127,red)}
    {label(112,133,'Other heat',ink,'end')}
    {label(295,25,'Case 320 K',green)}
    {arrow(308,98,399,98,red)}{label(357,80,'55 W',red)}
  </>),
  'example-2': drawing("A single source with two external paths",
    "The only component sends 50 W through a 0.60 K/W path to the case. Convection to air and radiation to the walls are separate external paths. Air and walls are both at 300 K. The emissivity is 0.80.", 193, <>
    {rect(16,70,73,58,wash,ink)}
    {label(52,93,'Device')}{label(52,115,'50 W',red)}
    {coil(89,99,214,6,10)}
    {label(149,76,'0.60 K/W')}
    {rect(214,34,23,128,wash,ink)}
    {label(226,23,'Case')}
    {arrow(237,56,390,56,red)}{arrow(237,132,390,132,red)}
    {label(316,41,'Air 300 K')}{label(316,83,'Convection',gray)}
    {label(316,118,'Walls 300 K')}{label(316,159,'Radiation',gray)}
    {label(126,175,'ε = 0.80')}
  </>),
} satisfies Figures
