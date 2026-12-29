import {drawing,label,path,rect,arrow,gray,wash,motion,inside,type Figures} from '../Ink'

export default {
  assignment:drawing('Dilution between two equilibria',
    'The left vessel has reached the first equilibrium at 1.00 L. Pure solvent is added. At right the same vessel holds 2.00 L immediately after mixing, before appreciable reaction. The temperature is fixed. No individual concentrations are marked.',268,<>
    {[103,316].map((x,i)=><g key={x} transform={'translate('+x+' 0)'}>
      {rect(-58,190-59*(i+1),116,59*(i+1),wash,'none')}
      {path('M-58 46V190H58V46',2)}
      {path('M-57 '+(190-59*(i+1))+'H57',1.8,inside)}
      {label(0,168,i?'2.00 L':'1.00 L')}
    </g>)}
    {label(103,27,'Equilibrated')}
    {label(316,27,'Just mixed')}
    {arrow(173,116,247,116,motion)}
    {label(210,83,'Pure',motion)}{label(210,104,'solvent',motion)}
    {label(103,219,'A ⇌ B + C')}{label(316,219,'A ⇌ B + C')}
    {label(210,251,'Same temperature',gray)}
  </>)
} satisfies Figures
