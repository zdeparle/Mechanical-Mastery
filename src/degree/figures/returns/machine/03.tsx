import {drawing,axis,circle,label,path,span,gray,ink,wash,type PairDrawings} from '../../Ink'

export default {
  a:drawing("Two coil sections",
    "Each axial section cuts the round wire on opposite sides of the spring. The outside diameters are 27 mm for A and 33 mm for B. The wire diameter is 3 mm in both springs.",201,<>
    {span(30,165,43,59,'27 mm')}{span(225,390,43,59,'33 mm')}
    {[97.5,307.5].map(x=><g key={x}>
      {axis(x,53,x,159)}
    </g>)}
    {[37.5,157.5,232.5,382.5].map(x=><g key={x}>
      {(x<90||x===232.5?[72.5,103.5,134.5]:[88,119,150]).map(y=><g key={y}>{circle(x,y,7.5,wash)}{path(`M${x-5} ${y+5}l10 -10M${x-1} ${y+7}l8 -8M${x-7} ${y+1}l8 -8`,1,gray)}</g>)}
    </g>)}
    {path('M46 74L149 87 M46 105L149 118 M46 136L149 149 M241 74L374 87 M241 105L374 118 M241 136L374 149',1,gray,'none','4 5')}
    {label(97.5,187,'A')}{label(307.5,187,'B')}
    {path('M157 158L172 182H181',1,gray)}{label(186,187,'Ø3 mm',ink,'start')}
  </>)
} satisfies PairDrawings
