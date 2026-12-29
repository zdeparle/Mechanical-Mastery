import {drawing,label,path,rect,circle,span,arrow,hatch,paper,ink,gray,wash,motion,inside,type Figures} from '../Ink'

export default {
  'example-3':drawing('Two profiles on one interval',
    'The spatial weight increases linearly from 1 to 2 across the unit interval. The data f increase linearly from 0 to 1. Axes show actual input values. No fitted constant is included.',255,<>
    {path('M73 23V201H383')}
    {path('M73 120H355M73 39H355V201',1,gray,'none','3 5')}
    {path('M73 120L355 39',2.2,inside)}
    {path('M73 201L355 120',2,ink,'none','7 4')}
    {label(49,44,'2')}{label(49,125,'1')}{label(49,206,'0')}
    {label(73,228,'0')}{label(355,228,'1')}{label(388,205,'x')}
    {label(162,68,'w = 1 + x',inside)}{label(237,187,'f = x')}
  </>),
  assignment:drawing('A fixed end and a frictionless collar',
    'Two strings of length 1.2 m carry the same 90 N tension. Both have a fixed left end. The upper right end is fixed, whereas the lower right end can move vertically on a frictionless guide. Only the straight reference positions are shown.',289,<>
    {span(57,342,46,77,'1.2 m')}
    {hatch(43,72,14,55)}{hatch(342,72,14,55)}
    {path('M57 99H342',2.4)}
    {circle(57,99,4)}{circle(342,99,4)}
    {label(199,86,'Both fixed')}
    {hatch(43,183,14,55)}
    {rect(338,156,8,107,paper,ink,3)}{rect(326,199,32,23,wash,inside,5)}
    {path('M57 210H342',2.4)}
    {circle(57,210,4)}{circle(342,210,4,paper,inside)}
    {arrow(380,203,380,164,motion)}{arrow(380,217,380,256,motion)}
    {label(199,196,'Sliding end')}
    {label(177,263,'Tension 90 N',gray)}
  </>)
} satisfies Figures
