import {drawing,arrow,circle,label,path,rect,ink,inside} from '../Ink'

export default drawing("Bus during braking",
  "The drive delivers power on the left. A second load draws power on the right. The capacitor is connected across both bus rails with an initial voltage of 24 V.",209,<>
  {path('M67 90V51H353V90 M67 134V168H353V134 M210 51V98 M210 107V168',1.8)}
  {path('M188 98H232 M188 107H232',2.25)}
  {rect(15,90,104,44)}{rect(293,90,120,44)}
  {label(67,118,'Drive')}{label(353,118,'Second load')}
  {arrow(79,51,177,51,inside,true)}{arrow(239,51,337,51,inside,true)}
  {label(129,33,'75 W',inside)}{label(287,33,'16 W',inside)}
  {circle(210,51,3,ink)}{circle(210,168,3,ink)}
  {label(220,85,'0.10 F',ink,'start')}
  {label(210,196,'Initially 24 V')}
</>)
