import {drawing,circle,label,path,span,gray,ink,type PairDrawings} from '../../Ink'

export default {
  a:drawing("Front projection of a rising edge",
    "The front projection has a printed length of 28 mm and rises to the right. Its inclination is illustrative. No spatial length is marked.",171,<>
    {path('M146 135L346 45',4)}
    {path('M143 129L127 95 M343 39L327 5 M131 102L331 12',1,gray)}
    {circle(146,135,4,ink)}{circle(346,45,4,ink)}
    {label(71,29,'front 2:1')}{label(171,43,'28 mm')}{path('M201 47L215 64',1,gray)}
  </>),
  b:drawing("Front and top link projections",
    "The full-scale front view spans 16 by 12 mm. The printed half-scale top view spans 8 by 10.5 mm. The span dimensions belong to the sheet.",243,<>
    {label(99,24,'front, full')}{label(312,24,'top, half')}
    {path('M27 168L171 60 M254 168L326 73.5',3)}
    {circle(27,168,5)}{circle(171,60,5)}{circle(254,168,5)}{circle(326,73.5,5)}
    {span(27,171,215,179,'16 mm')}{span(254,326,215,179,'8 mm')}
    {path('M183 60H230 M39 168H230 M223 60V168 M336 73.5H405 M264 168H405 M397 73.5V168',1,gray)}
    {label(212,126,'12 mm',ink,'end')}{label(388,139,'10.5 mm',ink,'end')}
  </>)
} satisfies PairDrawings
