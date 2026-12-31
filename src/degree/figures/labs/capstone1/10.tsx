import {drawing,ink,gray,paper,wash,red,path,rect,circle,label,arrow,span} from '../../Ink'

export default drawing("Two patches under a moving head",
  "The scanner traverses a stationary drawing in 22 °C air. A dark and a pale patch each see a short exposure once per pass. The interval d is measured from one visit to the next at the same patch.",268,<>
    {rect(37,54,346,110,paper)}
    {rect(44,61,332,96,paper,gray)}
    {path('M45 138 H375 M288 138 V156 M328 138 V156 M288 147 H375',.85,gray)}
    {path('M63 97 H325',1,gray,'none','7 5')}
    {rect(79,80,34,34,ink)}
    {rect(285,80,34,34,paper)}
    {label(96,131,'dark',ink)}
    {label(302,131,'pale',ink)}
    {rect(184,44,35,130,wash,ink,2)}
    {path('M190 49 V166 M213 49 V166',1,gray)}
    {rect(175,75,53,46,paper,ink,3)}
    {circle(201.5,98,16,wash)}
    {circle(201.5,98,10,paper,gray,1)}
    {path('M201.5 90 V106',2.3,red)}
    {label(201,27,'head',ink,'middle',17)}
    {label(31,30,'22 °C',gray,'start')}
    {arrow(255,28,351,28,ink,true,1.75)}
    {path('M39 237 H381 M102 237 V210 H111 V237 M305 237 V210 H314 V237',1.55,red)}
    {span(102,305,204,215,'d')}
    {label(210,258,'one patch',ink,'middle',16)}
  </>)
