import {drawing,arrow,axis,circle,hub,label,path,span,gray,inside,paper,red,wash,type Figures} from '../Ink'

export default {
  'example-1':drawing("Gravity at elbow and tip",
    "In a vertical plane the 2 kg elbow mass is 0.4 m to the right of the shoulder. The 1 kg tip mass is directly above it by 0.3 m. Gravity acts down on both masses and there is no applied tool load.",278,<>
    {path('M61 162H225V39',8)}{path('M61 162H225V39',4,wash)}
    {hub(61,162,13)}
    {circle(225,162,13,inside,inside)}{circle(225,39,9.19,inside,inside)}
    {path('M225 51V93',5,paper)}
    {arrow(225,49,225,91)}{arrow(225,176,225,260)}
    {label(244,44,'1 kg',inside,'start')}{label(244,167,'2 kg',inside,'start')}
    {label(248,87,'m₂g',red,'start')}{label(245,238,'m₁g',red,'start')}
    {label(176,106,'0.3 m')}
    {label(144,193,'0.4 m')}
    {label(352,103,'Vertical',gray,'middle',15)}
    {label(352,123,'plane',gray,'middle',15)}
  </>),
  'example-3':drawing("An unpowered elbow at release",
    "In plan, a horizontal first link carries a 1 kg point at its end. The second link rises 60° counterclockwise in the plane to a 2 kg point. The shoulder alone is driven by +2 N·m. The arm starts at rest.",247,<>
    {path('M86 142H266L311 64.058',8)}{path('M86 142H266L311 64.058',4,wash)}
    {hub(86,142,12)}{circle(266,142,9,inside,inside)}{circle(311,64.058,12.73,inside,inside)}
    {axis(277,142,392,142)}
    {path('M316 142A50 50 0 0 0 291 98.7',1.4,gray)}
    {label(336,119,'60°')}
    {label(256,119,'1 kg',inside,'end')}{label(338,49,'2 kg',inside)}
    {label(235,78,'0.200 m')}
    {path('M122 129A38.3 38.3 0 1 0 51 158',2,red)}
    {arrow(48,147,51,158)}
    {label(89,86,'+2.00 N·m',red)}
    {span(86,266,197,166,'0.400 m')}
    {label(210,234,'Plan view · zero elbow torque',gray,'middle',14)}
  </>),
} satisfies Figures
