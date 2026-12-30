import {drawing,label,path,ink,red,type PairDrawings} from '../../Ink'

export default {
  a:drawing("One period of applied force",
    "The force rises linearly from −2 N to +10 N over 3 s. It drops back to −2 N for the remaining 2 s. The broken line marks the jump.",231,<>
    {path('M87 14V190 M87 152H380',1.3)}
    {path('M87 176L255 32 M255 176H367',2.6,red)}
    {path('M255 36V172',1.4,red,'none','4 5')}
    {label(76,38,'+10 N',ink,'end')}{label(76,157,'0',ink,'end')}{label(76,182,'−2 N',ink,'end')}
    {label(87,211,'0')}{label(255,211,'3 s')}{label(367,211,'5 s')}
  </>)
} satisfies PairDrawings
