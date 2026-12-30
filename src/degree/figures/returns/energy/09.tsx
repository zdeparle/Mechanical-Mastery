import {drawing,arrow,label,path,rect,ink,paper,wash,type PairDrawings} from '../../Ink'

export default {
  b:drawing("Throttle and separator outlets",
    "An insulated throttle feeds a separator. Vapor leaves the top at 0.04 kg/s and 425 kJ/kg. Liquid leaves the bottom at 0.16 kg/s and 175 kJ/kg. There is one inlet and no work transfer.",222,<>
    {path('M17 110H68 M96 110H160',1.6)}
    {path('M68 94L96 126V94L68 126Z',1.5,ink,wash)}
    {arrow(99,110,159,110,ink,false,1.4)}
    {label(78,83,'Throttle')}
    {rect(160,51,82,118,paper,ink,33)}
    {path('M160 117H242V136Q242 169 209 169H193Q160 169 160 136Z',1.6,ink,wash)}
    {path('M201 51V23 M201 169V198',1.5)}
    {arrow(201,23,256,23,ink,false,1.5)}{arrow(201,198,256,198,ink,false,1.5)}
    {label(266,28,'Vapor',ink,'start')}{label(266,52,'0.04 kg/s',ink,'start')}{label(266,76,'425 kJ/kg',ink,'start')}
    {label(266,155,'175 kJ/kg',ink,'start')}{label(266,179,'0.16 kg/s',ink,'start')}{label(266,203,'Liquid',ink,'start')}
  </>)
} satisfies PairDrawings
