import {drawing,arrow,label,path,rect,gray,red,wash,type PairDrawings} from '../../Ink'

export default {
  a:drawing("Initial tank contents and flow paths",
    "The mixed 30 L tank initially holds 1.2 kg of solute. Feed at 0.10 kg/L enters on the left. Both streams flow at 3 L/min.",203,<>
    {rect(124,77,172,99,wash,wash)}{path('M124 40V176H296V40 M124 77H296',2)}
    {path('M210 19V146 M182 145H238 M183 140V150 M237 140V150',2,gray)}
    {rect(187,9,46,19)}
    {arrow(19,59,147,59,red,true)}{arrow(296,148,393,148,red,true)}
    {label(68,46,'3 L/min',red)}{label(67,91,'0.10 kg/L')}
    {label(348,137,'3 L/min',red)}
    {label(165,102,'30 L')}{label(252,132,'1.2 kg')}
  </>),
  b:drawing("Mixed vessel after the feed change",
    "A feed enters a well-mixed vessel at fixed volume. The outlet flow matches the inlet flow. The vessel concentration is unspecified.",192,<>
    {path('M133 66H287V149H133Z',1.2,gray,wash)}{path('M133 31V149H287V31',2)}
    {arrow(37,48,153,48,red,true)}{arrow(287,122,403,122,red,true)}
    {label(77,33,'feed step',red)}{label(210,114,'fixed volume')}{label(210,181,'equal flow rates')}
  </>)
} satisfies PairDrawings
