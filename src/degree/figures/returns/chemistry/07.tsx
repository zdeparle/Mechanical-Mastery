import {drawing,arrow,hatch,label,path,rect,ink,red,wash,type PairDrawings} from '../../Ink'

export default {
  a:drawing("Heat paths at a piston cell",
    "The moving piston closes the cell. A 52 kJ input enters at the left while 12 kJ leaves for the room. Arrow lengths do not measure energy.",206,<>
    {path('M108 41V180H312V41',4)}
    {rect(110,73,200,105,wash,wash)}
    {hatch(111,58,198,15)}{rect(201,11,18,47)}{label(234,39,'piston',ink,'start')}
    {arrow(22,116,124,116)}{arrow(295,116,375,116)}
    {label(62,99,'52 kJ',red)}{label(364,99,'12 kJ',red)}
    {label(212,113,'0.80 kg')}{label(212,145,'20% liquid')}
  </>)
} satisfies PairDrawings
