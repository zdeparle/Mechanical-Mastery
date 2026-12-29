import {drawing,label,path,rect,circle,span,arrow,hatch,paper,gray,wash,red,inside,type Figures} from '../Ink'

export default {
  'example-2':drawing('Two phases spanning the same length',
    'A common-strain idealization of aligned fiber and matrix between two end plates. The two parallel bands represent 60 percent and 40 percent of area at a common depth. The total tensile force is 4320 N. The drawing is an equivalent model.',247,<>
    {rect(76,62,262,72,wash)}
    {rect(76,134,262,48,paper)}
    {path('M76 71H338M76 125H338',2,inside)}
    {hatch(61,47,15,150)}{hatch(338,47,15,150)}
    {arrow(61,122,12,122,red)}
    {arrow(353,122,402,122,red)}
    {label(207,103,'Fiber 70 GPa',inside)}
    {label(207,164,'Matrix 3 GPa')}
    {label(349,35,'4320 N',red)}
    {label(207,227,'Equivalent parallel bands',gray)}
  </>),
  'example-3':drawing('Loading normal to each layer',
    'The tensile load runs left to right through a repeated sequence of two layers with equal cross-sectional area. The 70 GPa layer occupies 60 percent of each repeat length. The 3 GPa layer occupies 40 percent.',242,<>
    {[62,212].map(x=><g key={x}>
      {rect(x,81,90,93,wash)}
      {rect(x+90,81,60,93,paper)}
      {label(x+45,134,'70',inside)}
      {label(x+120,134,'3')}
    </g>)}
    {span(62,152,54,76,'60%')}{span(152,212,54,76,'40%')}
    {arrow(62,127.5,12,127.5,red)}
    {arrow(362,127.5,407,127.5,red)}
    {span(212,362,217,181,'One repeat')}
    {label(114,205,'E in GPa',gray)}
  </>),
  'problem-4':drawing('Loading across the reinforcement',
    'Plan of an aligned composite around a bolt hole. The fibers run horizontally. A load arrow at the bolt points upward across the fibers. The bolt is shown at contact. No pressure distribution or failure direction is assumed.',244,<>
    {rect(48,57,324,133,wash)}
    {[72,87,102,117,132,147,162,177].map(y=><g key={y}>{path('M49 '+y+'H371',1.4,inside)}</g>)}
    {circle(210,123.5,48,paper)}
    {circle(210,113.5,38,wash)}
    {arrow(210,113.5,210,14,red)}
    {label(231,27,'Load',red,'start')}
    {path('M118 177V203H154',1,inside)}
    {label(155,230,'Fiber direction',inside)}
    {path('M230 131L306 206H347',1)}
    {label(345,230,'Bolt')}
  </>)
} satisfies Figures
