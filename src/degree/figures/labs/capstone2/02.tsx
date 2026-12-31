import {drawing,axis,circle,hatch,label,path,rect,span,gray,ink,inside,paper,wash} from '../../Ink'

export default drawing("The nominal optical gap",
  "An unloaded section through the head shows a 30.000 mm mount measured up from the sheet. The cassette projects 26.000 mm down from that same upper reference. A 4.000 mm air gap remains at the center. The parts show no measured deviations.",254,<>
    {hatch(41,215,336,15,9)}
    {rect(61,65,32,150,wash)}
    {rect(61,40,238,25,wash)}
    {rect(162,65,106,116,paper,inside)}
    {path('M184 181 V195 H246 V181',1.8,inside,paper)}
    {path('M198 188 Q215 181 232 188 Q215 195 198 188Z',1.3,inside,wash)}
    {axis(215,30,215,107)}{axis(215,145,215,196)}
    <g transform="translate(0 280) rotate(-90)">
      {span(65,215,32,57,'30.000 mm')}
    </g>
    <g transform="translate(420 0) rotate(90)">
      {span(65,195,105,118,'26.000 mm')}
    </g>
    {path('M256 195 H304 M301 65 H304',1,gray)}
    {label(124,26,'mount',ink,'middle',17)}
    {label(215,132,'cassette',inside,'middle',16)}
    {path('M215 205 H390',1.2,inside)}
    {circle(215,205,2.5,inside,inside)}
    {label(357,197,'4.000 mm',inside,'middle',15)}
    {label(211,248,'sheet',ink)}
  </>)
