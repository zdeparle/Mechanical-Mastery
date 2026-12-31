import {drawing,ink,paper,wash,inside,path,rect,label,arrow,span} from '../../Ink'

export default drawing('Fixed interface in the barrier',
  'In both sections layers A and B meet 0.20 mm from the left face. Design 1 is 0.60 mm thick and design 2 is 0.50 mm thick. The interface stays fixed as the right face moves inward.',253,<>
    {[0,1].map(i=><g key={i} transform={'translate(86 '+(51+95*i)+')'}>
      {rect(0,0,98,36,wash)}
      {rect(98,0,196-49*i,36,paper)}
      {path('M98 -6 V42',2,inside)}
      {label(49,24,'A',ink,'middle',18)}
      {label(196-24.5*i,24,'B',ink,'middle',18)}
      {label(-40,24,i?'2':'1',ink,'middle',18)}
      {span(0,i?245:294,71,41,i?'0.50 mm':'0.60 mm')}
    </g>)}
    {span(86,184,30,45,'0.20 mm')}
    {label(39,30,'design',ink,'middle',16)}
    {arrow(240,33,347,33,ink,true,1.65)}
    {label(367,40,'x',ink,'middle',18)}
  </>)
