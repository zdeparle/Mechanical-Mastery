import {drawing,label,path,rect,circle,arrow,ink,paper,red,gray,wash,type PairDrawings} from '../Ink'

// Feet at 116 and 246. One metre measures 260 drawing units.
function stand(high:boolean){
  const eye=high?53:172.6,hook=high?142:181
  return <>
    {path('M55 209H362 M116 217V249 M246 217V249 M116 243H246 M268 209H365',1,gray)}
    {path('M124 240L116 243L124 246Z M238 240L246 243L238 246Z',1,gray,gray)}
    {label(181,237,'0.50 m')}
    {path('M104 208H128L121 201H111Z M234 208H258L251 201H241Z',1.4,ink,wash)}
    {rect(111,55,10,146)}
    {rect(241,55,10,146)}
    {rect(105,50,152,12,wash,ink,2)}
    {rect(122,112,118,12)}
    {path('M116 208v-6 M246 208v-6 M181 82V111',1,gray,'none','5 4')}
    {circle(181,118,4,paper)}
    {arrow(181,118,181,169)}
    {label(192,150,'720 N',red,'start')}
    {circle(hook,50,5)}
    {arrow(hook,45,hook,9)}
    {label(hook+12,29,high?'150 N':'120 N',red,'start')}
    {high&&<>
      {path('M142 67V94 M142 88H181 M150 85L142 88L150 91Z M173 85L181 88L173 91Z',1,gray)}
      {path('M159 88L138 74H88',1,gray)}
      {label(80,79,'0.15 m',ink,'end')}
    </>}
    {path('M251 '+eye+'H266',3)}
    {circle(266,eye,5)}
    {arrow(271,eye,332,eye)}
    {label(302,eye-11,high?'tow':'180 N',red)}
    {path('M339 '+eye+'H365 M357 '+eye+'V209 M354 '+(eye+8)+'l3 -8 3 8Z M354 201l3 8 3 -8Z',1,gray)}
    <g transform={'translate(379 '+(high?131:176)+') rotate(-90)'}>
      {label(0,5,high?'0.60 m':'0.14 m')}
    </g>
    {label(282,232,'front',gray,'start')}
  </>
}

export default {
  a:drawing('Tow eye near the floor','Both feet are on the floor, 0.50 m apart. The 120 N lift and 720 N weight are centered. The 180 N tow pulls right at 0.14 m.',256,stand(false)),
  b:drawing('Offset lift and raised tow eye','In this trial the 150 N lift is 0.15 m left of center. The 720 N weight is centered. The tow pulls to the right at 0.60 m above the floor.',256,stand(true))
} satisfies PairDrawings
