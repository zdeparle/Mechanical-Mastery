import {drawing,circle,label,path,ink,red,type PairDrawings} from '../../Ink'

export default {
  b:drawing("Two channels on one sampling capacitor",
    "A selector connects the same sampling capacitor to the high or low channel. The contact is shown in its low-channel position following the switch. The capacitor voltage is the measured signal.",203,<>
    {label(81,59,'High',ink,'end')}{label(81,152,'Low',ink,'end')}
    {path('M91 53H146 M91 146H146 M222 100H307V126 M307 138V171',1.7)}
    {circle(146,53,4)}{circle(146,146,4)}
    {path('M150 144L222 100',2.2,red)}{circle(222,100,4,ink)}
    {label(193,29,'Selector')}{path('M290 126H324 M290 138H324',2)}
    {path('M293 171H321 M298 177H316 M303 183H311',1.7)}
    {label(331,49,'Sampling')}{label(331,73,'capacitor')}
  </>)
} satisfies PairDrawings
