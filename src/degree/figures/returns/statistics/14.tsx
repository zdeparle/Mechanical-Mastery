import {drawing,type PairDrawings,ink,gray,inside,circle,label,arrow} from '../../Ink'

export default {
  a:drawing('Two changes of factor A',
    'Each horizontal arrow represents the same change of A from low to high at one fixed setting of B. The signed changes in response are +14 N and −6 N. Row height denotes the B setting alone.',203,<>
      {label(157,28,'low A',ink,'middle',17)}
      {label(353,28,'high A',ink,'middle',17)}
      {label(20,79,'low B',ink,'start',17)}
      {label(20,166,'high B',ink,'start',17)}
      {arrow(157,73,347,73,ink,true,1.5)}
      {arrow(157,160,347,160,ink,true,1.5)}
      {[73,160].map(y=><g key={y}>{circle(157,y,5)}{circle(354,y,5)}</g>)}
      {label(254,61,'+14 N',inside,'middle',18)}
      {label(254,148,'−6 N',inside,'middle',18)}
      {label(253,193,'change in A',gray,'middle',16)}
    </>)
} satisfies PairDrawings
