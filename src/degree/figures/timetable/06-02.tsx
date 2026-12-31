import {drawing,ink,paper,wash,red,gray,inside,path,rect,label,arrow,hatch} from '../Ink'

export default drawing('Heat across a clamped interface',
  'The component touches the lower surface through a thermal interface held by a spring clamp. A steady 15 W passes across the joint. Its initial resistance is 0.20 K/W.',228,<>
    {path('M72 189 H47 V25 H198',10,ink)}
    {path('M72 189 H47 V25 H198',6,paper)}
    {path('M170 31 v8 l-11 5 22 8 -22 8 22 8 -11 4 V80',1.9)}
    {path('M144 80 H196',4)}
    {label(205,59,'Spring clamp',ink,'start')}
    {rect(87,83,166,52,wash,ink,2)}
    {label(170,113,'Component')}
    {hatch(87,135,166,19,5)}
    {rect(65,154,210,35,wash,ink,2)}
    {path('M275 144 H295',1.2,gray)}
    {label(304,130,'Interface',ink,'start')}
    {label(304,153,'0.20 K/W',inside,'start')}
    {arrow(117,117,117,172,red)}
    {label(157,181,'15 W',red)}
    {path('M253 144 H275',1.2,gray)}
    {label(167,216,'Contact assembly')}
  </>)
