import {arrow,circle,drawing,gray,green,ink,label,paper,path,red,wash,type Drawing} from '../../Ink'

// Keep the sight section distinct from the two slow outlets. No phases are drawn to scale.
const vessel=<>
  {path('M196 68 C196 38 297 38 297 68 V161 C297 191 196 191 196 161 Z',1.7,ink,paper)}
  {path('M197 140 C213 132 230 147 247 140 S278 132 296 140 V161 C296 189 197 189 197 161 Z',1,gray,wash)}
  {path('M196 68 H297 M196 161H297',1,gray)}
  {path('M19 102 H70 L84 107 H90 L117 94 H196 M19 122 H70 L84 117 H90 L117 130 H196',2)}
  {path('M70 102L84 107H90 M70 122L84 117H90',4,ink)}
  {path('M137 85V137',1.3,gray,'none','5 3')}
  {arrow(17,112,64,112,green,true)}
  {arrow(111,112,221,112,green,true)}
  {label(138,79,'Jet')}
  {label(140,156,'155 m/s')}
  {label(45,80,'25 m/s')}
  {label(73,184,'0.720 kg/s')}
  {path('M51 128 V162 H72',1,gray)}
  {path('M241 47V20H398 M252 47V31H398 M241 183V210H398 M252 183V199H398',1.65)}
  {arrow(359,25.5,397,25.5,green,true)}
  {arrow(359,204.5,397,204.5,green,true)}
  {label(353,190,'Liquid')}
</>
export default {
  main:drawing('Jet section and separator outlets',
    'Schematic section. Liquid enters a restriction on the left at 25 m/s and 0.720 kg/s. The jet section lies after the restriction and before the separator. The jet enters at 155 m/s. The upper and lower separator outlets carry slow saturated vapour and liquid respectively.',227,<>
      {vessel}
      {label(346,55,'Vapour')}
      {label(248,90,'Separator',ink,'middle',15)}
    </>),
  transfer:drawing('Meter on the upper outlet',
    'The jet enters the same separator. Up to 4.00 kW of heat can now enter. The upper meter reads 0.119 kg/s of total flow. Only saturated liquid leaves at the lower outlet. The upper phase split is unknown.',227,<>
      {vessel}
      {circle(319,25.5,14)}
      {label(319,31,'M')}
      {label(352,61,'0.119 kg/s')}
      {label(352,85,'total')}
      {arrow(389,130,276,130,red)}
      {label(353,119,'0 to 4 kW',red)}
    </>)
} satisfies {main:Drawing,transfer:Drawing}
