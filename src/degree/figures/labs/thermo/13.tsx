import {drawing,ink,paper,wash,green,path,rect,label,arrow} from '../../Ink'

export default drawing('Refrigerator line connections',
  'In the proposed cycle the liquid line and suction line pass separately through one insulated exchanger. Stations 1 and 2 bracket its suction side. Stations 4 and 5 bracket the liquid side. Station 3 follows the compressor. Station 6 follows the throttle.',275,<>
    {rect(119,13,112,37,wash,ink,5)}
    {label(175,37,'condenser',ink,'middle',16)}
    {rect(143,218,133,37,wash,ink,5)}
    {label(210,243,'evaporator',ink,'middle',17)}
    {rect(76,96,268,70,wash,ink,7)}
    {path('M119 31 H103 V236 H143 M276 236 H317 V79 M317 31 H231',1.9)}
    {path('M281 79 H353 L338 31 H296 Z',1.7,ink,wash)}
    {path('M89 181 H117 L89 205 H117 Z',1.7,ink,paper)}
    {path('M264 77 H272 L281 89 H317',1.1)}
    {label(383,60,'comp.',ink,'middle',16)}
    {label(50,196,'throttle',ink,'middle',16)}
    {label(210,125,'insulated',ink,'middle',17)}
    {label(210,148,'exchanger',ink,'middle',17)}
    {arrow(103,105,103,155,green)}{arrow(317,155,317,105,green)}
    {arrow(283,31,246,31,green)}{arrow(317,220,317,179,green)}
    {label(148,78,'liquid',ink,'middle',16)}
    {label(245,194,'suction',ink,'middle',16)}
    {label(84,78,'4',green,'middle',19)}
    {label(122,183,'5',green,'start',18)}
    {label(84,242,'6',green,'middle',19)}
    {label(335,199,'1',green,'middle',19)}
    {label(253,81,'2',green,'middle',18)}
    {label(264,21,'3',green,'middle',16)}
  </>)
