import {drawing,arrow,label,path,rect,gray,ink,red,wash,type PairDrawings} from '../../Ink'

export default {
  b:drawing("Exhaust through two recovery sections",
    "Exhaust at 480 °C passes through the superheater before reaching the boiling section. The superheater takes 880 kW. The water boils at 260 °C and the specified minimum approach is 20 K.",217,<>
    {rect(65,71,135,76,wash,ink,5)}{rect(232,71,121,76,wash,ink,5)}
    {arrow(16,109,64,109,ink,false,1.6)}
    {arrow(201,109,231,109,ink,false,1.6)}{arrow(354,109,405,109,ink,false,1.6)}
    {label(46,54,'480 °C')}
    {label(132,115,'Superheater')}{label(292,104,'Boiling')}{label(292,130,'section')}
    {arrow(132,148,132,186,red)}
    {label(132,208,'880 kW',red)}
    {label(292,41,'Water 260 °C')}{path('M292 50V68',1,gray)}
    {label(295,176,'Min. approach')}{label(295,201,'20 K')}
  </>)
} satisfies PairDrawings
