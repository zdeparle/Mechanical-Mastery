import {drawing,ink,paper,wash,gray,path,rect,circle,label} from '../../Ink'

export default drawing('Wiring for a cell reading',
  'In the positive connection the process electrode leads to the positive terminal of the open-circuit meter. The reference electrode leads to the negative terminal. A junction links the two solutions.',229,<>
    {[25,242].map((x,i)=><g key={x}>
      {path('M'+x+' 128 h153 v54 h-153 Z',1,gray,wash)}
      {path('M'+x+' 105 v77 h153 v-77',1.8)}
      {rect(x+(i===0?47:84),85,22,80,paper)}
      {label(x+76.5,210,i===0?'process':'reference',ink,'middle',17)}
    </g>)}
    {path('M142 151 V110 Q142 98 154 98 H266 Q278 98 278 110 V151',15,ink)}
    {path('M142 151 V110 Q142 98 154 98 H266 Q278 98 278 110 V151',12,paper)}
    {label(210,87,'junction',ink,'middle',16)}
    {path('M83 85 V35 H182 M337 85 V35 H238',1.75)}
    {circle(210,35,28)}
    {label(210,42,'V',ink,'middle',19)}
    {label(164,25,'+',ink,'middle',20)}
    {label(256,25,'−',ink,'middle',20)}
  </>)
