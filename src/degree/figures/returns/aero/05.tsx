import {drawing,arrow,label,path,gray,ink,inside,red,wash,type PairDrawings} from '../../Ink'

export default {
  b:drawing("Flow and sign convention for a section",
    "The stream points right at 12 m/s. The measured lift per unit span is 18 N/m upward. The separate curved arrow is a sign key. Counterclockwise circulation is positive.",223,<>
    {path('M134 140C124 118 220 119 283 140C230 142 148 156 134 140Z',1.7,ink,wash)}
    {arrow(19,135,114,135,ink,false,1.8)}
    {label(65,118,'12 m/s')}
    {arrow(183,123,183,39,red)}
    {label(195,58,'18 N/m',red,'start')}
    {path('M310 44V182',1,gray,'none','5 4')}
    {path('M390 79A30 30 0 1 0 390 121',1.8,inside)}
    {path('M395 115L383 120L390 128Z',1,inside,inside)}
    {label(364,163,'Positive Γ',inside)}
    {label(200,201,'Density 1.25 kg/m³',gray)}
  </>)
} satisfies PairDrawings
