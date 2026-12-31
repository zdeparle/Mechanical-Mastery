import {drawing,arrow,label,path,rect,gray,ink,inside,wash} from '../Ink'

export default drawing("Mobile base viewed from above",
  "The base faces right. The upper wheel is on its left and the lower wheel is the replacement on its right. Both readings refer to the controller’s reported travel. The track is measured between wheel centers.",239,<>
  {rect(103,65,95,105)}
  {path('M145 33V65 M156 33V65 M145 170V201 M156 170V201',1.5,gray)}
  {rect(103,20,95,26,wash,ink,5)}{rect(103,188,95,26,wash,ink,5)}
  {path('M118 22V44 M182 22V44 M118 190V212 M182 190V212',1.2,gray)}
  {path('M96 33H51 M96 201H51 M59 33V201',1,gray)}
  {path('M59 33L56 42H62Z M59 201L56 192H62Z',1,gray,gray)}
  <g transform="translate(47 117) rotate(-90)">{label(0,0,'0.40 m')}</g>
  {arrow(116,118,185,118,ink,true,1.5)}
  {label(151,101,'Forward')}
  {label(221,27,'Left',ink,'start')}{label(221,50,'Reported 2.00 m',inside,'start')}
  {label(221,164,'Right replacement',ink,'start')}
  {label(221,189,'Reported 2.00 m',inside,'start')}
  {label(221,214,'1% farther per count',ink,'start')}
</>)
