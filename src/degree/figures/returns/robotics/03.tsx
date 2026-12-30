import {drawing,arrow,circle,label,path,rect,gray,ink,motion,wash,type PairDrawings} from '../../Ink'

export default {
  b:drawing("Base measurements on a rotating plate",
    "A marker at (0.32, 0.18) m has a measured velocity of (+0.20, −0.10) m/s. The plate turns counterclockwise at 2.5 rad/s. The curved arrow at left specifies the angular rate alone.",235,<>
    {arrow(50,196,369,196,ink,false,1.35)}{arrow(50,196,50,23,ink,false,1.35)}
    {label(33,30,'Y')}{label(388,201,'X')}
    {rect(150,57,84,106,wash,ink,13)}{circle(210,106,5,ink)}
    {label(204,40,'(0.32, 0.18) m')}
    {path('M210 52V97 M319 101V153',1.2,gray)}
    {arrow(216,109,344,173,motion)}
    {label(328,89,'(+0.20, −0.10) m/s',motion)}
    {path('M109 78A20 20 0 1 0 109 106',1.8,motion,'none','5 4')}
    {path('M110 105L99 110L105 116Z',1,motion,motion)}
    {label(100,141,'2.5 rad/s',motion)}
  </>)
} satisfies PairDrawings
