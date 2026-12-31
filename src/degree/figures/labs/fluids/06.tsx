import {drawing,ink,paper,wash,green,inside,path,circle,label,axis,arrow,hatch} from '../../Ink'

export default drawing('Jet and plate',
  'In side view a free water jet leaves the nozzle along positive x and spreads along the face of the plate. An end view identifies a generic ring in the inlet section. No velocity profile, sampling boundaries or forces are specified.',217,<>
    {path('M19 79 H42 L72 98 H91 V120 H72 L42 139 H19',1.9)}
    {path('M91 98 H156 Q176 98 176 76 V49 M91 120 H156 Q176 120 176 142 V169',1.9,green)}
    {hatch(190,42,15,136,9)}
    {arrow(183,91,183,50,green,false,1.7)}{arrow(183,127,183,168,green,false,1.7)}
    {arrow(66,109,156,109,green,false,1.8)}
    {label(126,87,'jet',green,'middle',17)}
    {label(48,61,'nozzle',ink,'middle',17)}
    {label(197,205,'plate',ink,'middle',17)}
    {arrow(30,165,99,165,ink,true,1.6)}
    {label(117,171,'+x',ink,'middle',18)}
    {circle(320,109,65)}
    {circle(320,109,44,wash,inside,1.75)}
    {circle(320,109,27,paper,inside,1.75)}
    {axis(307,109,333,109)}{axis(320,96,320,122)}
    {label(320,28,'inlet',ink,'middle',17)}
    {path('M312 186 H294 L324 145',1.25,inside)}
    {circle(324,145,2,inside,inside)}
    {label(340,192,'ring',inside,'middle',17)}
  </>)
