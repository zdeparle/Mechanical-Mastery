import {drawing,arrow,label,path,rect,green,red,wash,type PairDrawings} from '../../Ink'

export default {
  b:drawing("Ports for repeated withdrawal and refill",
    "The initial tank holds 20 L at 0.60 mol/L. Each cycle withdraws 5 L of solution, then uses pure water to return to the initial level.",214,<>
    {rect(134,87,152,88,wash,wash)}
    {path('M134 46V175H286V46 M134 87H286',2)}
    {path('M362 40H247',2,green)}{arrow(247,40,247,72,green,true)}
    {label(288,28,'pure water refill',green)}
    {arrow(134,143,29,143,red,true)}{label(80,104,'withdraw',red)}{label(80,133,'5 L',red)}
    {label(210,116,'20 L')}{label(210,143,'0.60 mol/L')}
    {label(210,204,'before the first draw')}
  </>)
} satisfies PairDrawings
