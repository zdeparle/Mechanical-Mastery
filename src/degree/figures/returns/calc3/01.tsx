import {drawing,arrow,circle,label,ink,red,type PairDrawings} from '../../Ink'

export default {
  a:drawing("Positive sensor axis in space",
    "The positive load cell direction goes from A to B. A separate arrow gives the applied force in the same oblique x, y, z view.",256,<>
    {arrow(80,220,187,220,ink,true,1.3)}{arrow(80,220,114,186,ink,true,1.3)}{arrow(80,220,80,145,ink,true,1.3)}
    {label(195,243,'x')}{label(130,183,'y')}{label(60,150,'z')}
    {circle(190,90,4,ink)}{arrow(190,90,280,40,ink,true,2.2)}
    {label(204,118,'A (2, 1, 4)')}{label(307,28,'B (4, 0, 6)')}
    {arrow(358,202,239,154.4)}{label(311,234,'(−8, 5, 3) N',red)}
  </>),
  b:drawing("Directions of the two channels",
    "One sensor reads along x. The second lies along (0.8, 0.6) in the same plane. Arrows represent the channel directions only.",206,<>
    {arrow(62,167,62,19,ink,true,1.4)}{label(41,28,'y')}
    {arrow(62,167,262,167,red,true)}{arrow(62,167,222,47,red,true)}
    {circle(62,167,3,ink)}
    {label(280,172,'x, +6 mm',ink,'start')}{label(232,37,'(0.8, 0.6)',ink,'start')}{label(245,67,'+2.4 mm',ink,'start')}
  </>)
} satisfies PairDrawings
