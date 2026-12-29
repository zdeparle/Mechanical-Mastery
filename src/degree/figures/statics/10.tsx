import {drawing,label,path,rect,span,arrow,support,ink,gray,wash,red,type Figures} from '../Ink'

const lineLoad=<>
  {rect(39,118,342,14,wash,ink,2)}
  {path('M45 74H375',1.6,red)}
  {Array.from({length:15},(_,i)=><g key={i}>{arrow(56+22*i,74,56+22*i,117,red,false,1.4)}</g>)}
</>

export default {
  'example-1':drawing('Concentrated load above a loaded span',
    'A five-meter simply supported beam carries 2.00 kN per meter throughout. A second downward load of 10.0 kN acts three meters from the left support.',250,<>
    {lineLoad}
    {support(45,125)}{support(375,125,true)}
    {arrow(243,20,243,117,red,false,2.6)}
    {label(260,33,'10.0 kN',red,'start')}
    {label(108,57,'2.00 kN/m',red)}
    {span(45,243,192,166,'3.00 m')}{span(45,375,234,167,'5.00 m')}
    {path('M243 138V166',1,gray)}
  </>),
  'example-3':drawing('Equal end overhangs',
    'A six-meter uniform bar under a 4.00 kN per meter downward load rests on an inset pin and roller. Each support lies a variable distance a from the adjacent end. Their pictured spacing is schematic.',245,<>
    {lineLoad}
    {support(110,125)}{support(310,125,true)}
    {label(210,55,'4.00 kN/m',red)}
    {span(45,110,190,165,'a')}{span(310,375,190,165,'a')}
    {path('M45 138V165M375 138V165',1,gray)}
    {span(45,375,229,201,'6.00 m')}
    {label(210,188,'Trial spacing',gray,'middle',15)}
  </>)
} satisfies Figures
