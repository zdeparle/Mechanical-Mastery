import {drawing,arrow,axis,circle,label,path,rect,gray,ink,red,wash,type PairDrawings} from '../../Ink'

export default {
  a:drawing("Loads transmitted by a two-bolt plate",
    "Both bolt centers lie on x = 0, at y = +60 and −60 mm. The transmitted loading consists of +600 N to the right through O and a +48 N·m counterclockwise couple.",232,<>
    {rect(105,13,122,206,wash,ink,17)}
    {axis(166,5,166,227)}{axis(92,116,387,116)}
    {[44,188].map(y=><g key={y}>
      {circle(166,y,16)}{circle(166,y,9,wash)}
      {path(`M92 ${y}H188`,1,gray)}
    </g>)}
    {path('M92 44V188 M87 116H100',1,gray)}
    {label(85,49,'+60 mm',ink,'end')}{label(85,121,'0',ink,'end')}{label(85,193,'−60 mm',ink,'end')}
    {circle(166,116,3,ink)}{label(147,140,'O')}
    {arrow(171,116,369,116)}{label(327,102,'+600 N',red)}
    {path('M134 90A42 42 0 1 0 204 98',2,red)}
    {path('M199 90L208 98L200 103Z',1,red,red)}
    {path('M209 96L251 46H265',1,gray)}
    {label(271,51,'+48 N·m',red,'start')}
  </>)
} satisfies PairDrawings
