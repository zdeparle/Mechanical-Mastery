import {drawing,arrow,hatch,label,path,rect,span,ink,paper,type PairDrawings} from '../../Ink'

export default {
  a:drawing("One join between neighboring tiles",
    "A detail from the aligned four-tile mosaic shows two neighboring image windows, each 175 mm wide in X. The band between their adjacent edges belongs to both. Its width is unspecified.",206,<>
    {rect(34,70,202,84,paper)}{rect(185,70,202,84,'none')}
    {hatch(185,70,51,84,10)}
    {span(34,236,36,64,'175 mm')}
    {span(185,387,188,161,'175 mm')}
    {label(108,118,'Tile A')}{label(310,118,'Tile B')}
    {path('M210 115L269 52H280',1.5)}
    {label(286,57,'Overlap',ink,'start')}
    {arrow(42,177,113,177,ink,false,1.4)}{label(131,183,'X')}
  </>)
} satisfies PairDrawings
