import {drawing,label,path,rect,arrow,paper,ink,gray,wash,red,inside,type Figures} from '../Ink'

export default {
  'example-1':drawing('The calorimeter during calibration',
    'The dashed thermal boundary encloses the vessel walls and liquid. A total energy input of 840 J enters this boundary. The contained liquid mass is 80.0 g. Both vessel and liquid rise by 2.00 K.',248,<>
    <rect x="38" y="46" width="225" height="178" rx="16" stroke={gray} fill="none" strokeDasharray="6 4" strokeWidth="1.35"/>
    {path('M65 73V199H233V73H217V183H81V73Z',1.7,ink,wash)}
    {rect(81,109,136,74,paper)}
    {path('M81 109H217',2,inside)}
    {label(151,144,'80.0 g',inside)}
    {label(151,167,'Liquid',inside)}
    {arrow(147,16,147,89,red)}
    {label(128,27,'840 J',red,'end')}
    {path('M230 186L298 164H366',1.2)}
    {label(330,151,'Vessel')}
    {label(343,71,'Both rise')}
    {label(343,95,'2.00 K')}
  </>),
  'example-3':drawing('Two changes with the same starting state',
    'Relative enthalpy increases upward. Both arrows begin at A. One goes upward to B by 30 kJ per mole. The other goes downward to C by 45 kJ per mole. No arrow joins B and C.',265,<>
    {arrow(55,218,55,29,gray,true,1.4)}
    {label(30,40,'H',gray)}
    {path('M93 112H364M93 46H364M93 211H364',1.7)}
    {label(387,118,'A')}{label(387,52,'B')}{label(387,217,'C')}
    {arrow(155,112,155,46,red)}
    {arrow(259,112,259,211,inside)}
    {label(195,84,'+30',red)}
    {label(301,169,'−45',inside)}
    {label(210,246,'Relative enthalpy (kJ/mol)',gray)}
  </>)
} satisfies Figures
