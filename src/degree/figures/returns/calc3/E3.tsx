import {drawing,arrow,circle,label,path,gray,ink,red,type PairDrawings} from '../../Ink'

export default {
  b:drawing("Original plate and removed piece",
    "Only the two given centers are shown. The intact plate has mass 8 kg with center at 5 cm. A piece of mass 2 kg is centered at 8 cm.",170,<>
    {arrow(40,104,389,104,ink,true,1.4)}
    {path('M45 95V112 M215 95V112 M317 95V112',1.5)}
    {label(45,136,'0')}{label(215,136,'5 cm')}{label(317,136,'8 cm')}
    {circle(215,104,5,ink)}{circle(317,104,5,red,red)}
    {label(188,37,'8 kg plate')}{label(323,69,'2 kg piece',red)}
    {path('M215 49V86 M317 77V86',1,gray)}{label(386,130,'x')}
  </>)
} satisfies PairDrawings
