import {drawing,circle,label,path,span,ink,wash,gray,type PairDrawings} from '../../Ink'

export default {
  b:drawing("Part placement relative to the base",
    "The disk of possible part positions is centered 310 mm from the base. Its radius in this plan is illustrative. The separate link detail gives the two lengths, 320 and 200 mm, without choosing a joint pose.",244,<>
    {circle(69,78,13,wash)}{circle(69,78,5)}
    {circle(287,78,56,wash)}
    {path('M278 78H296 M287 69V87',1.5)}
    {label(69,45,'Base')}
    {path('M294 74L343 32H357',1.2)}{label(363,37,'Disk',ink,'start')}
    {span(69,287,152,96,'310 mm')}
    {path('M16 171H404',1,gray)}
    {path('M30 191H190 M243 191H343',8)}
    {[30,190,243,343].map(x=><g key={x}>{circle(x,191,6)}</g>)}
    {label(110,224,'320 mm')}{label(293,224,'200 mm')}
  </>)
} satisfies PairDrawings
