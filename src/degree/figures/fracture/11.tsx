import {drawing,hatch,label,path,rect,gray,ink,inside,wash,type Figures} from '../Ink'

export default {
  'example-2':drawing("A fresh unit and a survivor",
    "Two intervals last 1000 hours each. The first starts with a new unit. The second starts only after the unit has reached age 1000 hours. The known history before that point is hatched.",185,<>
    {label(54,52,'New',ink)}
    {label(54,102,'Survivor',ink,'middle',15)}
    {rect(111,30,137,31,wash,inside)}
    {hatch(111,80,137,31)}
    {rect(248,80,137,31,wash,inside)}
    {label(179,51,'At risk',inside)}{label(316,101,'At risk',inside)}
    {label(179,101,'Survived',gray)}
    {path('M111 126H385 M248 66V76',1,gray)}
    {[0,1000,2000].map((x,i)=><g key={i}>{label(111+i*137,149,String(x))}</g>)}
    {label(244,176,'Age, h',gray,'middle',15)}
  </>),
} satisfies Figures
