import {drawing,arrow,axis,label,path,rect,gray,ink,inside,paper,wash,type PairDrawings} from '../Ink'

export default {
  a:drawing("Louver calibration",
    "The air approaches along positive x. The two exit centerlines are inclined by +60° and −60° to that direction and each carries an equal share of the incoming mass flow.",254,<>
    {label(77,85,'0.450 kg/s',inside)}{label(77,111,'24.0 m/s',inside)}
    {arrow(18,127,124,127,inside,true,2)}
    {path('M151 127Q172 108 187 78L194 82Q178 110 161 127Q178 144 194 172L187 176Q172 146 151 127Z',1.5,ink,wash)}
    {axis(168,127,392,127)}
    {label(389,114,'+x')}
    {arrow(140,127,198,127-58*Math.sqrt(3),inside,true)}
    {arrow(140,127,198,127+58*Math.sqrt(3),inside,true)}
    {label(220,33,'16.0 m/s',inside,'start')}{label(220,234,'16.0 m/s',inside,'start')}
    {path('M190 40.397A100 100 0 0 1 190 213.603',1.2,gray)}
    {label(282,86,'+60°')}{label(282,178,'−60°')}
  </>),
  b:drawing("Two wake strips in the tunnel",
    "The inlet speed refers to the upstream flow at the left. At a separate downstream section, the marked width spans two equal strips. The quoted speed there is the mean across the pair.",243,<>
    {label(78,68,'Upstream')}{label(78,97,'22.0 m/s',inside)}
    {arrow(23,117,134,117,inside,true)}
    {arrow(34,178,104,178,gray,true,1.4)}{label(127,183,'+x')}
    {label(247,25,'Wake strips')}
    {rect(188,43,118,144,paper)}
    {path('M188 115H306',1.7,inside)}
    {path('M311 43H377 M311 187H377 M366 43V187',1.1,gray)}
    {path('M366 43L363 52H369Z M366 187L363 178H369Z',1,gray,gray)}
    <g transform="translate(356 115) rotate(-90)">{label(0,0,'0.0800 m')}</g>
    {label(247,218,'Mean 18.0 m/s',inside)}
  </>)
} satisfies PairDrawings
