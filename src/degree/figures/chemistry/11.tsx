import {drawing,label,path,rect,arrow,gray,wash,motion,inside,type Figures} from '../Ink'

export default {
  assignment:drawing('Two equal volumes before mixing',
    'An aliquot of volume V with M⁺ at 0.600 mmol/L and another of the same volume with X⁻ at 0.400 mmol/L enter a common vessel. Counterions are omitted from the labels. No post-mixing solid is assumed.',253,<>
    {[105,315].map((x,i)=><g key={x} transform={'translate('+x+' 0)'}>
      {rect(-65,27,130,64,wash,'none')}
      {path('M-65 13V91H65V13M-65 27H65',1.6)}
      {label(0,52,i?'X⁻':'M⁺',inside)}
      {label(0,77,i?'0.400':'0.600')}
      {label(-81,64,'V')}
    </g>)}
    {arrow(105,100,169,157,motion)}
    {arrow(315,100,251,157,motion)}
    {path('M132 137V198H288V137',1.8)}
    {label(210,183,'Mix')}
    {label(210,232,'Concentrations in mmol/L',gray)}
  </>)
} satisfies Figures
