import {drawing,arrow,circle,coil,hatch,label,path,rect,span,gray,ink,red,wash,type Figures} from '../Ink'

export default {
  'example-2':drawing("A rigid stop beyond the slider",
    "A spring of 100 N/mm resists a slider moving right. A rigid wall is 0.50 mm from the unloaded face. An 80 N force acts toward the wall. Gap enlarged.",202,<>
    {hatch(21,59,17,83)}{hatch(364,47,18,106)}
    {coil(38,104,165,5)}
    {rect(165,71,91,66,wash,ink,4)}
    {rect(153,144,126,8)}
    {circle(181,140.5,3.5)}{circle(240,140.5,3.5)}
    {span(256,364,37,67,'0.50 mm')}
    {arrow(256,104,340,104)}{label(298,92,'80 N',red)}
    {label(102,79,'100 N/mm')}
    {label(210,109,'u = 0')}
    {label(210,187,'Initial gap enlarged',gray)}
  </>),
  'assignment':drawing("Stop position and reversal sequence",
    "An unloaded slider lies 0.25 mm from a stop. The applied force rises from zero through 30 and 50 to 90 N and returns through 40 to zero. The lower plot indexes the prescribed load steps without a time scale.",294,<>
    {hatch(25,13,14,72)}{hatch(361,14,14,72)}
    {coil(39,54,188)}
    {rect(188,34,58,40,wash,ink,2)}
    {label(116,30,'200 N/mm')}
    {span(246,361,26,40,'0.25 mm')}
    {arrow(246,54,311,54)}{label(326,59,'P',red)}
    {label(211,108,'Unloaded position · gap enlarged',gray,'middle',14)}
    {path('M39 124V245H397',1.2,gray)}
    {label(58,148,'P, N',red,'start')}
    {path('M53 245L119 215L185 195L251 155L317 205L383 245',1.6,red)}
    {[0,30,50,90,40,0].map((p,i)=><g key={i}>
      {circle(53+66*i,245-p,3.5,red,red)}
      {label(53+66*i,232-p,String(p),red)}
    </g>)}
    {label(210,277,'Load step in sequence',gray)}
  </>),
} satisfies Figures
