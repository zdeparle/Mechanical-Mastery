import {drawing,arrow,axis,circle,label,path,rect,gray,ink,inside,motion,paper,wash} from '../../Ink'

export default drawing("A scheduled line at a chart mark",
  "A transverse line on the moving head lies over a fixed fiducial on the chart at its scheduled X coordinate. The arrow identifies increasing X. This is a reference view, without any shift of the image or timing information.",220,<>
    {rect(32,50,356,151,wash,ink,2)}
    {path('M41 71 V59 H55 M365 59 H379 V71 M41 180 V192 H55 M365 192 H379 V180',1.2,gray)}
    {rect(190,28,24,185,paper,inside)}
    {axis(202,14,202,215)}
    {path('M202 102 V158 M174 130 H230',2.1,ink)}
    {circle(202,130,15,'none',ink,1.9)}
    {circle(202,130,3,ink)}
    {path('M216 120 L261 98 H366',1.3,gray)}
    {label(310,89,'fiducial',ink,'middle',17)}
    {label(107,29,'line head',inside,'middle',17)}
    {path('M159 25 L190 39',1.2,inside)}
    {arrow(62,88,149,88,motion,true)}
    {label(106,79,'+X',motion,'middle',17)}
    {label(103,169,'chart',ink,'middle',17)}
    {path('M202 183 L250 172 H366',1.25,inside)}
    {label(310,163,'scheduled X',inside,'middle',16)}
  </>)
