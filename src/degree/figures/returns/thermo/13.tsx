import {drawing,type PairDrawings,ink,wash,red,green,path,rect,label,arrow} from '../../Ink'

export default {
  b:drawing('Heat pickup in the suction line',
    'The compressor inlet and outlet are at 398 and 448 kJ/kg. Liquid at 258 kJ/kg passes through the valve toward the evaporator. The suction line gains 12 kJ/kg outside the cooled space, between the evaporator and the compressor.',277,<>
      {rect(156,18,126,39,wash,ink,5)}
      {label(219,44,'condenser',ink,'middle',17)}
      {path('M41 37 H156 M282 37 H355 V105 M355 161 V229 H205 M68 229 H41 V37',1.8)}
      {path('M41 109 H55 L27 139 H55 L27 109 Z',1.5,ink,wash)}
      {path('M315 161 H395 L377 105 H333 Z',1.7,ink,wash)}
      {label(354,138,'comp.',ink,'middle',16)}
      {rect(68,209,137,40,wash,ink,4)}
      {label(136,235,'evaporator',ink,'middle',17)}
      {arrow(134,37,72,37,green)}
      {arrow(41,150,41,202,green)}
      {arrow(355,95,355,52,green)}
      {arrow(355,217,355,169,green)}
      {arrow(238,229,304,229,green)}
      {label(57,92,'258 kJ/kg',green,'start',16)}
      {label(63,130,'valve',ink,'start',17)}
      {label(335,80,'448 kJ/kg',green,'end',16)}
      {label(336,188,'398 kJ/kg',green,'end',16)}
      {arrow(271,263,271,232,red)}
      {label(289,260,'12 kJ/kg',red,'start',17)}
      {label(271,217,'suction',ink,'middle',16)}
    </>)
} satisfies PairDrawings
