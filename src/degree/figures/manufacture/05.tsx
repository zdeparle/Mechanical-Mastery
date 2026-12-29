import {drawing, ink, paper, wash, red, gray, motion, path, circle, label, arrow, type Figures} from '../Ink'

export default {
  'example-1': drawing("Chip thickness normal to the rake face",
    "Viewed along the 2 mm cutting width, stock moves right at 2 m/s. The 0.20 mm layer crosses a dashed shear plane and exits as a 0.40 mm chip. Positive rake tilts the face 10 degrees right of vertical. The chip thickness is measured across it.", 250, <>
    {path('M20 152H144.073L162.892 45.276L218.041 55L196 180H397V225H20Z',1.6,ink,wash)}
    {path('M196 180L223.331 25H379V148Z',1.8,ink,paper)}
    {path('M144.073 152L196 180',1.6,red,'none','5 4')}
    {path('M196 180V67 M196 87A93 93 0 0 1 212.149 88.413',1.25)}
    {path('M204 87L240 63H257',1,gray)}
    {label(267,67,'10° rake',ink,'start')}
    {label(306,116,'Tool')}
    {path('M162.892 45.276L166.018 27.55M218.041 55L221.167 37.274M166.018 27.55L221.167 37.274',1.2,gray)}
    {path('M166.018 27.55L134 23H118',1,gray)}
    {label(109,28,'0.40 mm',ink,'end')}
    {label(106,81,'Chip')}{path('M131 77H157',1,gray)}
    {path('M23 180H188',1,gray,'none','7 4')}
    {path('M116 152H94M116 180H94M99 152V180',1,gray)}
    {path('M99 152l-3 9h6ZM99 180l-3 -9h6Z',1,gray,gray)}
    {label(90,171,'0.20 mm',ink,'end',15)}
    {arrow(39,202,124,202,motion)}
    {label(141,207,'2 m/s',motion,'start')}
    {label(248,211,'New surface',ink,'start')}
    {path('M346 196V182',1,gray)}
  </>),
  'example-3': drawing("Two force records at a common width",
    "At a common 3.00 mm width and speed the two observations are 210 N at 0.050 mm and 570 N at 0.200 mm. An open tick marks the requested thickness, 0.100 mm. No force trend is drawn.", 226, <>
    {arrow(73,163,398,163,gray,true,1.4)}{arrow(73,163,73,11,gray,true,1.4)}
    {path('M73 112.6H141V163M73 26.2H345V163',1,gray,'none','5 5')}
    {circle(141,112.6,4,ink,ink)}{circle(345,26.2,4,ink,ink)}
    {label(57,118,'210 N',ink,'end')}{label(57,32,'570 N',ink,'end')}
    {path('M209 153V171',2,red)}
    {label(141,187,'0.050')}{label(209,187,'0.100',red)}{label(345,187,'0.200')}
    {label(237,213,'Uncut thickness in mm')}
    {label(187,58,'Width 3.00 mm',gray)}
  </>),
} satisfies Figures
