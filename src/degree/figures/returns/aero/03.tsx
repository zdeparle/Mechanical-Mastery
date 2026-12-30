import {drawing,arrow,label,path,rect,gray,ink,wash,type PairDrawings} from '../../Ink'

export default {
  a:drawing("Two pressure panels on a chord",
    "The chord starts at the leading edge on the left. Its equal front and rear panels have lower-minus-upper pressure coefficients of +1.00 and −0.20, respectively.",208,<>
    {rect(47,75,326,54,wash,ink)}
    {path('M210 75V129',1.6)}
    {label(128,108,'+1.00')}{label(292,108,'−0.20')}
    {label(210,29,'Lower minus upper')}
    {label(210,53,'pressure coefficient')}
    {path('M47 137V158H71 M210 137V158H228',1.3,gray)}
    {label(77,164,'Leading edge',ink,'start')}{label(234,164,'Midchord',ink,'start')}
    {arrow(48,188,373,188,ink,false,1.3)}{label(390,194,'x')}
  </>)
} satisfies PairDrawings
