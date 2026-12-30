import {drawing,label,circle,arrow,hatch,coil,ink,gray,red,inside,path,rect,span,wash,type Figures} from '../Ink'

export default {
  'problem-1':drawing('A tie between rigid joints',
    'End forces of 5.50 kN stretch a uniform tie of length 500 mm and unknown section area A. Both the extension limit of 0.50 mm and the normal stress limit of 100 MPa must hold.',204,<>
    {span(90,330,42,67,'500 mm')}
    {rect(90,81,240,36,wash)}{hatch(80,65,10,68)}{hatch(330,65,10,68)}
    {arrow(80,99,15,99)}{arrow(340,99,405,99)}
    {label(44,84,'5.50 kN',red,'middle',15)}{label(376,84,'5.50 kN',red,'middle',15)}
    {label(210,105,'E = 150 GPa')}
    {path('M121 81V117L154 147H175',1.4,inside)}
    {label(184,152,'Area A',inside,'start')}
    {label(210,189,'Limits   ΔL ≤ 0.50 mm   ·   σ ≤ 100 MPa',gray,'middle',15)}
  </>),
  'example-3':drawing('A flexible joint at each end',
    'Three axial compliances in series. From left to right they represent a joint of stiffness 100 kN/mm, a tie of stiffness 20 kN/mm and another joint of stiffness 100 kN/mm. The applied tensile force is 4 kN. Spring lengths are symbolic.',201,<>
    {hatch(17,57,12,86)}
    {coil(29,100,120,4,14)}
    {coil(120,100,252,7,14,inside)}
    {coil(252,100,341,4,14)}
    {circle(120,100,3,ink,ink)}{circle(252,100,3,ink,ink)}
    {arrow(341,100,403,100,red)}
    {label(74,48,'Joint')}{label(186,48,'Tie',inside)}{label(296,48,'Joint')}
    {label(74,143,'100')}{label(186,143,'20',inside)}{label(296,143,'100')}
    {label(375,80,'4 kN',red)}
    {label(210,184,'Stiffness in kN/mm',gray)}
  </>)
} satisfies Figures
