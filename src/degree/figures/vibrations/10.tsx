import {drawing, ink, wash, red, gray, path, rect, label, arrow, type Figures} from '../Ink'

export default {
  'example-1': drawing("Two actuator patterns on one pair",
    "The two generalized forces are 3 N each. At the same reference instant, run A has both arrows to the right. Run B reverses the second arrow. Both coordinates use right as positive.", 191, <>
    {[56,141].map((y,i)=><g key={y}>
     {label(34,y+6,i?'B':'A')}
     {rect(94,y-23,48,46,wash,ink,3)}{rect(278,y-23,48,46,wash,ink,3)}
     {label(118,y+6,'1')}{label(302,y+6,'2')}
     {arrow(142,y,201,y,red)}
     {arrow(i?278:326,y,i?219:385,y,red)}
     {label(175,y-15,'3 N',red)}
     {label(i?245:359,y-15,'3 N',red)}
    </g>)}
    {path('M19 97H397',1,gray)}
  </>),
} satisfies Figures
