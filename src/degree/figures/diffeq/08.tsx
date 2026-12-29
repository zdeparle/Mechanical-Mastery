import {drawing,label,path,rect,span,axis,arrow,hatch,coil,paper,ink,gray,wash,red,motion,inside,type Figures} from '../Ink'

export default {
  'example-1':drawing('Two bodies in the same room',
    'Two identical bodies are joined by a thermal link. Each has a separate connection to the room at zero excess. The initial excesses above room temperature are x = 12 K and y = 4 K. No heat flow direction is imposed.',228,<>
    {rect(32,57,102,64,wash,ink,4)}
    {rect(286,57,102,64,wash,ink,4)}
    {label(83,38,'Body 1')}{label(337,38,'Body 2')}
    {label(83,94,'x = 12 K')}{label(337,94,'y = 4 K')}
    {path('M134 86H286M134 92H286',1.8,inside)}
    {label(210,73,'Exchange',inside)}
    {path('M83 121V171M337 121V171',2)}
    {rect(31,171,358,36,paper,gray)}
    {label(210,194,'Room · zero excess',gray)}
  </>),
  'problem-1':drawing('Position, velocity and force at one instant',
    'The 2 kg mass lies 0.2 m to the right of equilibrium, moves left at 0.5 m/s and has 2 N applied to the right. Parallel elements connect it to the wall. No internal force or acceleration is shown.',254,<>
    {hatch(22,88,15,150)}
    {coil(37,125,225,6,11)}
    {path('M37 195H93M152 180H93V210H152')}
    {path('M126 183V207M126 195H225',2.3)}
    {label(121,104,'30 N/m')}{label(120,167,'4 N·s/m')}
    {rect(225,95,74,125,wash,ink,4)}{label(262,162,'2 kg')}
    {path('M37 221H376M37 227H376')}
    {axis(190,38,190,221)}
    {span(190,262,35,88,'0.2 m')}
    {label(177,41,'x = 0',gray,'end')}
    {arrow(262,68,203,68,motion)}
    {label(280,74,'−0.5 m/s',motion,'start')}
    {arrow(299,157,380,157)}
    {label(340,137,'+2 N',red)}
  </>),
  'problem-5':drawing('Solute moves in both directions',
    'Two compartments start with 11 kg and 3 kg of solute. The upper arrow carries solute at 0.3x kg/min from x to y. The lower arrow carries 0.1y kg/min back. The arrows refer to mass transfer, not to liquid volume.',233,<>
    {rect(30,53,89,134,paper,ink,5)}{rect(301,53,89,134,paper,ink,5)}

    {label(74,35,'x')}{label(345,35,'y')}
    {label(74,134,'11 kg')}{label(345,134,'3 kg')}
    {arrow(119,98,301,98,motion)}
    {arrow(301,155,119,155,motion)}
    {label(210,82,'0.3x kg/min',motion)}
    {label(210,183,'0.1y kg/min',motion)}
    {label(210,219,'Initial solute masses',gray)}
  </>)
} satisfies Figures
