import {drawing,type PairDrawings,ink,wash,red,inside,path,rect,circle,label,hatch} from '../../Ink'

export default {
  a:drawing('Fin surface and base patch',
    'An insulated tip closes the straight fin. The exposed surface totals 0.012 m². The patch where the fin meets the base covers 0.00060 m². The section only locates the two areas.',221,<>
      {hatch(116,31,26,167,9)}
      {rect(142,87,213,53,wash)}
      {path('M142 87 H355 M142 140 H355',2.5,inside)}
      {path('M142 87 V140',3,red)}
      {hatch(355,87,13,53,6)}
      {path('M48 78 H89 L142 113.5 M256 61 V87 M361 114 H389 V169 H352',1.15)}
      {circle(142,113.5,2.6,red)}{circle(256,87,2.4,inside)}{circle(361,114,2.4,ink)}
      {label(58,47,'base patch',red,'middle',16)}
      {label(58,68,'0.00060 m²',red,'middle',16)}
      {label(248,32,'active surface',inside,'middle',17)}
      {label(248,54,'0.012 m²',inside,'middle',17)}
      {label(300,190,'insulated tip',ink,'middle',17)}
    </>)
} satisfies PairDrawings
