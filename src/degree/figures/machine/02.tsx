import {drawing,arrow,axis,hatch,label,path,rect,span,gray,ink,paper,red,wash,type Figures} from '../Ink'

export default {
  'example-3':drawing("A couple on a two-pad base",
    "A 1000 N weight acts downward within the marked range 0.190 ± 0.010 m right of the left pad. A clockwise couple M also acts. The pads 0.300 m apart bear on a shared fixed floor.",241,<>
    {rect(31,123,358,32,wash,ink,3)}
    {hatch(24,170,372,12)}
    {[60,360].map(x=><g key={x}>{rect(x-9,155,18,15,paper)}{axis(x,112,x,185)}</g>)}
    {rect(240,123,20,32,paper,gray)}
    {path('M240 85V121 M260 85V121',1,gray,'none','4 3')}
    {span(60,250,37,115,'0.190 ± 0.010 m')}
    {arrow(250,60,250,121)}{label(267,77,'1000 N',red,'start')}
    {path('M106 109A28 28 0 1 1 150 108',2,red)}
    {arrow(156,100,149,109)}{label(128,97,'M',red)}
    {span(60,360,217,185,'0.300 m')}
  </>),
} satisfies Figures
