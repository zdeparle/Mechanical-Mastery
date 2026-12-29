import {drawing,green,ink,gray,red,circle,arrow,span,label,path,type Figures} from '../Ink'
import {trace,guide,tx,ty,axes} from '../Plane'

const decay=(u:number)=>[67+143*u,204-61.2*(.8**u)] as const
const second=(u:number)=>[210+143*u,204-61.2*(1.8*.8**u)] as const
export default {
  'example-4':drawing('Heating and cooling in one cycle',
    'The first two instantaneous heat pulses each add 6 K. An exponential cooling segment separates them. Dashed guides show the retained temperature at the end of the first gap. Temperatures are relative to the room.',254,<>
      {axes(42,204,14,396)}
      {label(55,23,'Excess temperature (K)',ink,'start')}
      {ty(42,142.8,'6')}
      {path('M67 204V142.8 M210 155.04V93.84',2.65,red)}
      {path(trace(decay,0,1),2.3,green)}
      {path(trace(second,0,1),2.3,green)}
      {guide('M67 142.8V54 M210 92V54 M210 155.04V204 M353 115.87V204')}
      {span(67,210,55,64,'Gap T')}
      {label(104,181,'+6 K',red)}{label(240,134,'+6 K',red)}
      {label(306,85,'Cooling',green)}
      {tx(67,204,'0')}{tx(210,204,'T')}{tx(353,204,'2T')}
      {label(210,244,'Time (s)')}
    </>),
  assignment:drawing('The first three moves of the stage',
    'For q = 0.40 the stage moves 6 mm to the right, then left and then right again. Arrows show the first three signed moves on one scale. Rows separate moves in time.',228,<>
      {label(105,22,'Position (mm)',ink,'start')}
      {axes(105,52,36,398)}
      {[0,2,4,6].map(n=><g key={n}>{tx(105+43*n,52,String(n))}</g>)}
      {guide('M105 82V103 M363 82V153 M259.8 154V199')}
      {label(12,108,'Move 1',gray,'start')}{arrow(105,103,363,103,green)}
      {label(12,158,'Move 2',gray,'start')}{arrow(363,153,259.8,153,red)}
      {label(12,208,'Move 3',gray,'start')}{arrow(259.8,203,301.08,203,green)}
      {circle(105,103,3.6,ink)}
    </>)
} satisfies Figures
