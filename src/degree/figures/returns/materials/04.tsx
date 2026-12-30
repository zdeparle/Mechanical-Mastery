import {drawing,arrow,label,path,gray,ink,red,type PairDrawings} from '../../Ink'

export default {
  b:drawing("Tensile axis in two separate views",
    "Each view contains the same tensile axis. One view includes the slip-plane normal and the other includes the slip direction. The views lie in different planes.",225,<>
    {path('M207 14V173',1,gray,'none','4 5')}
    {arrow(44,157,44,36,ink,true,1.7)}{arrow(251,157,251,36,ink,true,1.7)}
    {arrow(44,157,147.923,97,red,true)}{arrow(251,157,335.853,72.147,red,true)}
    {path('M44 114A43 43 0 0 1 81.239 135.5 M251 114A43 43 0 0 1 281.406 126.594',1.3,gray)}
    {label(86,104,'60°')}{label(279,89,'45°')}{label(45,25,'load')}{label(250,25,'load')}
    {label(145,82,'normal',red)}{label(342,44,'slip direction',red)}
    {label(199,200,'separate views')}
  </>)
} satisfies PairDrawings
