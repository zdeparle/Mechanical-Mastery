import {drawing,arrow,label,path,gray,ink,inside,type Figures} from '../Ink'

export default {
  'example-2':drawing("A receipt between two obligations",
    "The first and final payments point down. The intermediate receipt points up. Their magnitudes in thousands of USD are 100, 252 and 156.8 at years zero, one and two. The arrows use one money scale.",271,<>
    {path('M25 145H390',1.6)}
    {arrow(77,145,77,189,ink)}
    {arrow(208,145,208,34.12,inside)}
    {arrow(339,145,339,213.992,ink)}
    {label(77,215,'−100')}{label(208,22,'+252',inside)}{label(339,238,'−156.8')}
    {label(77,128,'Year 0',gray)}{label(208,172,'Year 1',gray)}{label(339,128,'Year 2',gray)}
    {label(208,258,'Thousands of USD',gray)}
  </>),
  'example-3':drawing("The closing cost falls after the two receipts",
    "At time zero the repair requires USD 6000. Each of the next two year-ends brings USD 3500. At year 3 a mandatory USD 2000 closure cost points downward. The cash scale is common to all four dates.",253,<>
    {path('M19 107H398',1.6)}
    {[0,1,2,3].map(i=><g key={i}>
     {label(51+105*i,i===1||i===2?131:91,String(i),gray)}
    </g>)}
    {arrow(51,107,51,203,ink)}{arrow(366,107,366,139,ink)}
    {[156,261].map(x=><g key={x}>
     {arrow(x,107,x,51,inside)}
     {label(x,36,'+3500',inside)}
    </g>)}
    {label(51,227,'−6000')}{label(366,164,'−2000')}{label(365,187,'Close',gray)}
    {label(218,225,'USD by year',gray)}
  </>),
} satisfies Figures
