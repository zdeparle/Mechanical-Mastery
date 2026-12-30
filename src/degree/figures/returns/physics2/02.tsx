import {drawing,circle,label,path,rect,gray,ink,red,wash,type PairDrawings} from '../../Ink'

export default {
  a:drawing("Charge suspended in a cavity",
    "A point charge of +3 nC is suspended inside a closed cavity. The shaded conductor initially has +7 nC in total. No surface charges are shown.",201,<>
    {rect(41,19,338,154,wash,ink,25)}{circle(140,96,61)}
    {circle(132,78,5,red,red)}{label(142,113,'+3 nC',red)}
    {label(285,78,'conductor')}{label(285,106,'+7 nC net')}
    {path('M103 145L79 180H67',1,gray)}{label(61,186,'cavity',ink,'end')}
  </>),
  b:drawing("Separate cavities in one conductor",
    "The first cavity contains +4 nC and the second −4 nC. Neither point charge touches the neutral conductor, shown in section.",212,<>
    {rect(26,12,368,183,wash,ink,24)}
    {circle(126,88,57)}{circle(294,88,57)}
    {circle(111,79,5,red,red)}{circle(318,70,5,red,red)}
    {label(126,115,'+4 nC',red)}{label(294,115,'−4 nC',red)}
    {label(126,61,'first')}{label(294,61,'second')}{label(210,180,'neutral conductor')}
  </>)
} satisfies PairDrawings
