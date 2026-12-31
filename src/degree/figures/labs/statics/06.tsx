import {drawing,ink,wash,red,rect,label,arrow,span,support} from '../../Ink'

export default drawing('Pin and roller span',
  'A pin supports the left end of a 1.00 m strip and a roller the right end. Position starts at the pin and increases rightward. A single downward arrow defines positive load intensity q.',201,<>
    {rect(47,91,326,15,wash)}
    {support(47,106)}{support(373,106,true)}
    {label(47,159,'pin',ink,'middle',17)}
    {label(373,159,'roller',ink,'middle',17)}
    {label(210,123,'strip',ink,'middle',17)}
    {span(47,373,67,86,'1.00 m')}
    {arrow(47,29,145,29,ink,true,1.6)}
    {label(163,34,'x',ink,'middle',18)}
    {arrow(263,16,263,48,red)}
    {label(293,38,'+q',red,'middle',18)}
    {label(210,183,'positive load downward',ink,'middle',16)}
  </>)
