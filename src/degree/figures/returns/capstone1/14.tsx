import {drawing,arrow,axis,circle,label,path,gray,ink,wash,type PairDrawings} from '../../Ink'

export default {
  b:drawing("Yaw axis on a revised scan head",
    "This plan view shows the 210 mm transverse distance in Y from the vertical yaw axis to the optical point. The yaw bound is 80 μrad in either direction.",230,<>
    {path('M153 20H244V157H275V207H121V157H153Z',1.7,ink,wash)}
    {axis(198,10,198,219)}
    {circle(198,48,16)}{path('M188 48H208 M198 38V58',1.2)}
    {circle(198,182,12)}{circle(198,182,3,ink)}
    {path('M147 48H76V182H115 M73 56L76 48L79 56 M73 174L76 182L79 174 M219 48H259 M216 182H288',1.2,gray)}
    <g transform="translate(59 115) rotate(-90)">{label(0,0,'210 mm')}</g>
    {label(265,54,'Optical point',ink,'start')}{label(295,188,'Yaw axis',ink,'start')}
    {arrow(321,142,381,142,ink,false,1.4)}{arrow(321,142,321,84,ink,false,1.4)}
    {label(398,148,'X')}{label(304,91,'Y')}
  </>)
} satisfies PairDrawings
