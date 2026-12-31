import {drawing,ink,paper,wash,red,inside,path,rect,circle,label,arrow} from '../../Ink'

export default drawing('Two loads on a common bus',
  'A sinusoidal source feeds two parallel load branches and a proposed capacitor across the same terminals. Each reference arrow enters a branch. The diagram contains no phase angle or current magnitude.',222,<>
    {path('M53 87 V40 H353 V109 M53 145 V185 H353 V123 M157 40 V90 M157 144 V185 M252 40 V90 M252 144 V185',1.9)}
    {circle(53,116,29,paper,ink,1.8)}
    {path('M34 116 Q43 91 53 116 T72 116',1.8)}
    {label(44,69,'+',ink,'end',18)}{label(44,172,'−',ink,'end',18)}
    {[157,252].map((x,i)=><g key={x}>
      {circle(x,40,3.4,ink)}{circle(x,185,3.4,ink)}
      {rect(x-33,90,66,54,wash,ink,3)}
      {label(x,110,'load',ink,'middle',17)}{label(x,136,i?'B':'A',ink,'middle',18)}
      {arrow(x,53,x,80,red)}
    </g>)}
    {path('M332 109 H374 M332 123 H374',2.5)}
    {arrow(353,53,353,80,red)}
    {label(383,121,'C',inside,'middle',18)}
    {label(176,26,'24 V RMS',ink,'middle',17)}
    {label(62,209,'50 Hz',ink,'middle',17)}
    {label(337,208,'capacitor',inside,'middle',17)}
  </>)
