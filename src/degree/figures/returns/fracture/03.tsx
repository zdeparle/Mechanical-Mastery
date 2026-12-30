import {drawing,arrow,label,path,rect,gray,ink,red,wash,type PairDrawings} from '../../Ink'

export default {
  b:drawing("Central crack in a wide sheet",
    "A central through crack crosses the view from tip to tip at right angles to the 100 MPa remote tension. The dimension a runs from the middle to one tip. The drawing is schematic.",248,<>
    {rect(73,61,274,130,wash,ink)}
    {[102,156,210,264,318].map(x=><g key={x}>
     {arrow(x,61,x,18,red,false,1.6)}{arrow(x,191,x,234,red,false,1.6)}
    </g>)}
    {label(343,36,'100 MPa',red,'start')}
    {path('M143 115Q210 112 277 115Q210 118 143 115Z',1.1,ink,ink)}
    {path('M210 121V162 M277 120V162 M210 153H277 M217 150L210 153L217 156 M270 150L277 153L270 156',1,gray)}
    {label(244,145,'a')}{label(210,92,'Through crack')}
  </>)
} satisfies PairDrawings
