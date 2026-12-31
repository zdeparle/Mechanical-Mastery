import {drawing,ink,paper,wash,gray,path,rect,label,arrow,hatch} from '../../Ink'

export default drawing('One electrode pair',
  'In the initial position a movable electrode faces a fixed one across a gap h. Positive displacement x points toward the fixed face. One pair represents the array.',216,<>
    {hatch(72,147,235,17,11)}
    {rect(72,132,235,15,paper,ink)}
    {rect(72,49,235,15,wash,ink)}
    {path('M190 18 V49 M172 18 H208',2)}
    {path('M315 64 H363 M315 132 H363 M350 64 V132',1.1,gray)}
    {path('M347 74 L350 64 L353 74 Z M347 122 L350 132 L353 122 Z',1,gray,gray)}
    {label(374,104,'h',ink,'middle',19)}
    {arrow(47,57,47,112,ink,true,1.7)}
    {label(33,41,'+x',ink,'middle',18)}
    {label(266,34,'movable',ink,'middle',17)}
    {label(190,105,'gap',ink,'middle',18)}
    {label(190,196,'fixed electrode',ink,'middle',17)}
  </>)
