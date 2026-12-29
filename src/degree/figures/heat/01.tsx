import {drawing, ink, wash, red, gray, path, rect, label, arrow, span, type Figures} from '../Ink'

export default {
  'example-1': drawing("Heat through just one face",
    "The upper 40 mm by 30 mm face of a component passes 12 W outward, uniformly. The thickness is 5 mm. Every other face is insulated. The oblique view shortens the receding edges.", 232, <>
    {path('M63 146L140.94 101H380.94L303 146Z',1.9,ink,wash)}
    {path('M63 146V176H303V146 M303 176L380.94 131V101',1.9)}
    {[131,218,305].map(x=><g key={x}>{arrow(x,123.5,x,59,red)}</g>)}
    {label(218,35,'12 W through this face',red)}
    {span(63,303,214,180,'40 mm')}
    {path('M63 146L46 116M140.94 101L123.94 71M46 116L123.94 71',1.05,gray)}
    {label(73,81,'30 mm')}
    {path('M60 146H45M60 176H45M40 146V176',1,gray)}
    {path('M40 146l-3 9h6ZM40 176l-3 -9h6Z',1,gray,gray)}
    {label(32,201,'5 mm',ink,'middle',15)}
    {label(362,207,'NTS',gray)}
  </>),
  'example-3': drawing("Opposite outward normals",
    "The slab extends along x to the right. Its left and right boundaries have opposite outward normals. The interior temperature field is T = 310 − 200x in kelvins, with x in metres. No heat direction has been assigned.", 168, <>
    {rect(119,44,182,100,wash,ink)}
    {path('M119 44V144M301 44V144',2.5)}
    {arrow(119,94,31,94,gray,true,1.5)}{arrow(301,94,389,94,gray,true,1.5)}
    {label(71,77,'Normal',gray)}{label(348,77,'Normal',gray)}
    {label(210,88,'T = 310 − 200x')}{label(210,112,'K',gray)}
    {arrow(156,24,239,24,ink,true,1.3)}{label(254,30,'x',ink,'start')}
  </>),
} satisfies Figures
