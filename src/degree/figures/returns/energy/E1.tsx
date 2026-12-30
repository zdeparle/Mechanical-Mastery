import {drawing,arrow,label,path,rect,ink,paper,red,wash,type PairDrawings} from '../../Ink'

export default {
  a:drawing("Energy transfers at the compressor",
    "The working stream passes through at 1.5 kg/s. The compressor receives 85 kW through its shaft and gives up 10 kW to the room. The two power arrows refer to transfers across the casing.",218,<>
    {path('M130 54L274 83V142L130 171Z',1.7,ink,wash)}
    {arrow(22,112,129,112,ink,false,1.7)}{arrow(275,112,390,112,ink,false,1.7)}
    {label(73,97,'1.5 kg/s')}{label(203,118,'Compressor')}
    {arrow(202,17,202,67,red)}
    {label(215,34,'85 kW shaft',red,'start')}
    {arrow(202,159,202,201,red)}
    {label(216,194,'10 kW to room',red,'start')}
  </>),
  b:drawing("Streams entering an insulated mixer",
    "Two inlets feed one insulated chamber. The upper stream carries 1 kg/s at 100 kJ/kg and the lower stream 3 kg/s at 180 kJ/kg. There is one outlet and no shaft work.",207,<>
    {rect(169,31,118,143,wash,ink,8)}{rect(176,38,104,129,paper,ink,3)}
    {arrow(19,67,168,67,ink,false,1.7)}{arrow(19,147,168,147,ink,false,1.7)}
    {arrow(288,103,398,103,ink,false,1.7)}
    {label(92,27,'1 kg/s')}{label(92,52,'100 kJ/kg')}
    {label(92,107,'3 kg/s')}{label(92,132,'180 kJ/kg')}
    {label(228,109,'Mixer')}{label(347,88,'Outlet')}
  </>)
} satisfies PairDrawings
