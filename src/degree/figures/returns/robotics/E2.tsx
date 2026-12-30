import {drawing,arrow,circle,label,path,ink,motion,paper,red,wash,type PairDrawings} from '../../Ink'

export default {
  a:drawing("Marker on a rotating arm",
    "The pivot is at the origin. The marker lies 0.20 m to the right and 0.15 m above it. The arm turns clockwise at 3 rad/s. The rightward x and upward y senses are fixed.",236,<>
    {arrow(85,207,370,207,ink,false,1.45)}{arrow(85,207,85,33,ink,false,1.45)}
    {label(386,213,'x')}{label(69,38,'y')}
    {path('M85 207L285 57',16)}{path('M85 207L285 57',12,wash)}
    {circle(85,207,10)}{circle(285,57,9,paper,red,2)}
    {label(285,32,'(0.20, 0.15) m')}
    {path('M54 140A74 74 0 0 1 153 178',2,motion,'none','6 4')}
    {path('M147 173L156 186L156 170Z',1,motion,motion)}
    {label(163,124,'3 rad/s',motion,'end')}
  </>)
} satisfies PairDrawings
