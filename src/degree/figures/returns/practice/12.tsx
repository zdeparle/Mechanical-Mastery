import {drawing,arrow,circle,label,path,rect,ink,wash,type PairDrawings} from '../../Ink'

export default {
  b:drawing("Work before the common test",
    "Three independent branches start at the same event and take 24, 21 and 17 days in the original plan. The final test takes five days and has all three branches as predecessors. Box widths have no time scale.",227,<>
    {label(54,25,'Start')}{circle(54,115,4,ink)}
    {path('M54 111V44 M54 119V186 M224 44H268V186H224 M224 115H268',1.5)}
    {[44,115,186].map((y,i)=><g key={y}>
     {arrow(54,y,110,y,ink,false,1.45)}
     {rect(111,y-22,113,44,wash,ink,4)}
     {label(167.5,y+6,['24 days','21 days','17 days'][i])}
    </g>)}
    {circle(268,115,4,ink)}{arrow(272,115,295,115,ink,false,1.45)}
    {rect(296,81,113,68,wash,ink,4)}
    {label(352,108,'Test')}{label(352,134,'Five days')}
  </>)
} satisfies PairDrawings
