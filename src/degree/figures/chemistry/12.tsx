import {drawing,label,rect,arrow,ink,gray,wash,red,type Figures} from '../Ink'

export default {
  'example-1':drawing('One transfer between two reservoirs',
    'An enclosing boundary contains a reservoir at 400 K and one at 300 K. Energy of 1200 J flows from the first to the second. Both reservoir temperatures are fixed. No other transfer is shown.',184,<>
    <rect x="19" y="24" width="382" height="119" rx="11" stroke={gray} fill="none" strokeDasharray="6 4" strokeWidth="1.4"/>
    {rect(38,45,92,76,wash,ink,4)}{rect(290,45,92,76,wash,ink,4)}
    {label(84,88,'400 K')}{label(336,88,'300 K')}
    {arrow(131,83,289,83,red)}
    {label(210,67,'1200 J',red)}
    {label(210,169,'Combined boundary',gray)}
  </>)
} satisfies Figures
