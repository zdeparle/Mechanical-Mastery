import {drawing, ink, wash, red, gray, green, inside, path, rect, label, arrow, type Figures} from '../Ink'

export default {
  'example-1': drawing("Two transfers across a compressor casing",
    "A stream of 0.30 kg/s enters at 290 kJ/kg and exits at 430 kJ/kg. The stream moves left to right. A drive supplies shaft work from below. Heat leaves through the casing at 6 kW.", 221, <>
    {rect(203,136,13,62,wash,ink)}
    {path('M139 45L277 83V133L139 171Z',2,ink,wash)}
    {arrow(23,108,139,108,green,true)}{arrow(277,108,395,108,green,true)}
    {label(73,87,'0.30 kg/s')}{label(78,135,'290 kJ/kg')}{label(337,135,'430 kJ/kg')}
    {arrow(222,67,222,16,red)}{label(239,37,'6 kW',red,'start')}
    {arrow(232,200,232,153,inside)}{label(251,186,'Shaft work',inside,'start')}
    {label(201,114,'Stream')}
  </>),
  'example-3': drawing("Valve and downstream property limits",
    "Liquid at 260 kJ/kg enters an insulated valve from the left. At the lower downstream pressure, the saturated liquid and vapor enthalpies are 200 and 400 kJ/kg. No exit state is drawn.", 176, <>
    {path('M142 48H222V115H142Z',1.1,gray,'none','6 4')}
    {path('M153 63L211 101V63L153 101Z',1.7,ink,wash)}
    {path('M182 82V33M162 33H202',1.7)}
    {arrow(22,82,148,82,green,true)}{arrow(216,82,380,82,green,true)}
    {label(77,65,'Liquid')}{label(80,109,'260 kJ/kg')}
    {label(315,61,'Lower pressure')}
    {label(93,143,'Saturation values',gray)}
    {label(311,132,'Liquid  200 kJ/kg')}
    {label(311,157,'Vapor   400 kJ/kg')}
  </>),
} satisfies Figures
