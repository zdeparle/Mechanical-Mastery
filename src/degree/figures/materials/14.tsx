import {drawing,label,circle,arrow,hatch,coil,ink,gray,red,inside,type Figures} from '../Ink'

export default {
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
