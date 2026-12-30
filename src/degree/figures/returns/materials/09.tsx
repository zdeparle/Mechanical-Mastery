import {drawing,arrow,label,path,gray,ink,red,wash,type PairDrawings} from '../../Ink'

export default {
  a:drawing("Crack from a free plate edge",
    "A crack of unknown depth a extends from one free edge. The applied remote tension is 125 MPa. Plate and crack proportions are illustrative.",216,<>
    {path('M87 62H337V157H87V113L180 109L87 105Z',1.7,ink,wash)}
    {[124,212,300].map(x=><g key={x}>{arrow(x,62,x,16)}{arrow(x,157,x,203)}</g>)}
    {label(322,39,'125 MPa',red,'start')}
    {label(72,111,'edge',ink,'end')}
    {path('M87 117V147 M180 116V147 M87 141H180',1,gray)}
    {label(133,134,'a')}
  </>)
} satisfies PairDrawings
