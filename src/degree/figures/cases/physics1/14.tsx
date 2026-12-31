import {drawing,arrow,circle,coil,hatch,label,path,rect,span,gray,ink,inside,motion,red,wash,type Drawing} from '../../Ink'

export default {
  main:drawing("Carriage before capture",
    "The slider arrives from the left. The parked carriage touches the relaxed spring with its front face at x = 0. The marked travel limit lies 105 mm farther right.",230,<>
    {path('M17 136 H395 M17 142 H395',1.6,ink)}
    {hatch(387,58,16,84)}
    {rect(31,91,77,45,wash,inside,3)}
    {path('M108 102 h15 v11 h-15',2,inside)}
    {label(69,116,'Slider',inside)}
    {label(70,79,'0.500 kg',inside)}
    {arrow(36,47,138,47,motion)}
    {label(88,29,'+3.00 m/s',motion)}
    {circle(186,126.5,9.5)}
    {circle(234,126.5,9.5)}
    {rect(161,79,97,38,wash,ink,3)}
    {path('M161 99 h-9 v17 h9',2)}
    {label(209,103,'Carriage')}
    {label(209,63,'1.000 kg')}
    {coil(258,97,387,6,13)}
    {label(323,65,'100 N/m')}
    {path('M258 120 V165 M353 124 V165',1,gray,'none','5 4')}
    {label(258,181,'x = 0')}
    {label(353,181,'Limit',red)}
    {span(258,353,218,188,'105 mm')}
    {arrow(36,172,117,172,ink,true,1.3)}
    {label(139,177,'+x')}
  </>)
} satisfies {main?:Drawing,transfer?:Drawing}
