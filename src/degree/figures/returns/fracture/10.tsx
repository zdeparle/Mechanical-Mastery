import {drawing,arrow,circle,label,path,gray,ink,type PairDrawings} from '../../Ink'

export default {
  b:drawing("Events in a twelve-unit test",
    "Twelve units enter together. Three fail at 5 h. Three surviving units are removed at 7 h. At 9 h two more fail.",195,<>
    {arrow(27,100,397,100,ink,false,1.5)}
    {[46,221,291,361].map(x=><g key={x}>
     {path(`M${x} 92V108`,1.4)}{circle(x,100,3.5,ink)}
    </g>)}
    {path('M46 87V72 M221 87V72 M291 113V128 M361 87V72',1.1,gray)}
    {label(53,38,'Twelve')}{label(53,62,'start')}
    {label(221,38,'Three fail')}{label(221,62,'5 h')}
    {label(291,150,'7 h')}{label(291,174,'Three removed')}
    {label(361,38,'Two fail')}{label(361,62,'9 h')}
  </>)
} satisfies PairDrawings
