import {drawing,ink,paper,wash,gray,path,rect,circle,label,axis,arrow} from '../../Ink'

export default drawing('Rotor and steering axes',
  'The spin axis x runs along the horizontal shaft. The steering axis z is vertical and intersects it at right angles. The cross in a circle identifies positive y into the page. Neither rotational sense has been chosen.',233,<>
    {path('M133 49 H92 V156 H300 V49 H261',15,ink)}
    {path('M133 49 H92 V156 H300 V49 H261',11,paper)}
    {rect(188,156,16,44,wash)}
    {rect(70,83,250,16,wash)}
    {rect(78,75,28,32,paper,ink,4)}{rect(286,75,28,32,paper,ink,4)}
    {rect(174,37,44,103,wash,ink,7)}
    {path('M181 41 V136 M211 41 V136',1,gray)}
    {axis(44,91,362,91)}{axis(196,11,196,217)}
    {arrow(319,91,357,91,ink,true,1.5)}{arrow(196,46,196,11,ink,true,1.5)}
    {circle(196,91,10,paper,ink)}
    {path('M189 84 L203 98 M189 98 L203 84',1.5)}
    {label(370,97,'x',ink,'middle',18)}
    {label(214,22,'z',ink,'middle',18)}
    {label(248,121,'+y in',ink,'middle',16)}
    {label(270,29,'rotor',ink,'middle',17)}
    {path('M246 32 L218 48',1.2,gray)}
    {label(135,131,'spin x',gray,'middle',16)}
    {label(220,204,'steering z',gray,'start',16)}
  </>)
