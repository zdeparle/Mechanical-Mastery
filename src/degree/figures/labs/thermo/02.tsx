import {drawing,ink,gray,paper,red,path,circle,label} from '../../Ink'

export default drawing("Two readings of vapor quality",
  "The left endpoints of both scales are saturated liquid. The right endpoints are saturated vapor at the same pressure. A dashed reference line represents a common vapor mass fraction, without selecting a measured state.",249,<>
    {label(210,24,'fixed pressure',ink,'middle',17)}
    {label(62,59,'liquid',ink,'middle',17)}
    {label(358,59,'vapor',ink,'middle',17)}
    {path('M62 66 V211 M358 66 V211',1,gray,'none','5 4')}
    {[89,173].map(y=><g key={y}>
      {path('M62 '+y+'H358',1.8)}
      {Array.from({length:11},(_,i)=><g key={i}>
        {path('M'+(62+i*29.6)+' '+(y-(i%5?4:8))+'V'+(y+(i%5?4:8)),i%5?1:1.5)}
      </g>)}
    </g>)}
    {label(62,116,'0.001')}{label(358,116,'0.081')}
    {label(62,199,'200')}{label(358,199,'400')}
    {label(164,75,'v (m³/kg)',ink)}
    {label(164,159,'h (kJ/kg)',ink)}
    {path('M266 70 V193',1.7,red,'none','5 4')}
    {[89,173].map(y=><g key={y}>{circle(266,y,4.5,paper,red,2.1)}</g>)}
    {label(210,235,'same vapor fraction x?',red,'middle',17)}
  </>)
