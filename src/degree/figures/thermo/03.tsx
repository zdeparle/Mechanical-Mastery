import {drawing, ink, red, gray, path, circle, label, arrow, type Figures} from '../Ink'

export default {
  'example-3': drawing("Specific heat over the heating interval",
    "For the specified straight-line model cₚ = 0.90 + 0.00040T in kJ/(kg·K), the domain is 300 to 600 K. The vertical scale starts at 1.00. The specified gas constant R = 0.28 kJ/(kg·K).", 207, <>
    {arrow(80,163,80,25,gray,true,1.5)}{arrow(80,163,398,163,gray,true,1.5)}
    {path('M76 43H355 M76 103H355 M127 151V163M355 79V163',1,gray,'none','4 5')}
    {label(66,48,'1.20',ink,'end')}{label(66,108,'1.10',ink,'end')}{label(66,168,'1.00',ink,'end')}
    {path('M127 151L355 79',2.4,red)}
    {circle(127,151,3,red,red)}{circle(355,79,3,red,red)}
    {label(127,192,'300 K')}{label(355,192,'600 K')}
    {label(227,25,'cₚ in kJ/(kg·K)')}{label(216,77,'0.90 + 0.00040T',red)}
  </>),
} satisfies Figures
