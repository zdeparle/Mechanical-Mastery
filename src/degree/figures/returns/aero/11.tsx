import {drawing,arrow,label,path,gray,ink,paper,wash,type PairDrawings} from '../../Ink'

export default {
  a:drawing("Two pressure ports with one reference",
    "The total-pressure port faces the flow. The static port is on the side of the probe. Their indications are +3.0 kPa and −2.0 kPa, both relative to the same atmosphere at 97.0 kPa.",235,<>
    {path('M127 95Q127 76 155 76H388V148H155Q127 148 127 129Z',1.8,ink,wash)}
    {path('M125 105H388V119H125',1.5,ink,paper)}
    {path('M263 75V87H388 M277 75V87',1.5)}
    {path('M263 76H277',3,wash)}
    {arrow(25,112,104,112,ink,false,1.7)}
    {path('M270 71V55 M127 118L96 165H68',1.1,gray)}
    {label(270,22,'Static')}{label(270,45,'−2.0 kPa')}
    {label(24,188,'Total +3.0 kPa',ink,'start')}{label(390,215,'Atmosphere 97.0 kPa',ink,'end')}
  </>)
} satisfies PairDrawings
