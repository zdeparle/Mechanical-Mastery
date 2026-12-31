import {drawing,ink,paper,wash,gray,inside,path,rect,circle,label,axis} from '../Ink'

export default drawing('Inside the insulated brake rig',
  'The rotor, electrical brake and 2 Ω resistance lie inside the same insulated boundary. During the 4 s interval the current through the resistance is 5 A.',226,<>
    {rect(19,43,382,164,paper,gray,6)}
    {path('M28 52 H392 V198 H28 Z',1.2,gray,'none','6 4')}
    {label(210,27,'Insulated rig')}
    {rect(108,114,52,16,wash)}
    {path('M59 86 H96 C125 86 125 158 96 158 H59 Z',1.7,ink,wash)}
    {path('M59 86 C32 86 32 158 59 158 C86 158 86 86 59 86 Z',1.6,ink,paper)}
    {circle(59,122,7,wash)}
    {axis(33,122,144,122)}
    {label(84,182,'Rotor')}
    {rect(146,88,88,69,wash,ink,3)}
    {label(190,129,'Brake')}
    {path('M234 98 H306 V99 l-10 5 20 8 -20 8 20 8 -20 8 10 5 V146 H234',1.9)}
    {label(344,127,'2 Ω',inside)}
    {label(270,84,'5 A',inside)}
    {label(270,181,'4 s interval')}
  </>)
