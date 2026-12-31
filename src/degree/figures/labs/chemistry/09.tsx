import {drawing,ink,gray,wash,red,path,circle,label} from '../../Ink'

export default drawing("The optical signal at the start",
  "Two identical cells have the same filled volume. The second starts with half the tracer concentration of the first. The dot counts illustrate that ratio. Both signals include the same 20 mV blank.",236,<>
    {[112,307].map((x,i)=><g key={i} transform={'translate('+x+' 0)'}>
      {label(0,23,'run '+(i+1),ink,'middle',18)}
      {path('M-51 42 V143 Q-51 154 -40 154 H40 Q51 154 51 143 V42',2.1)}
      {path('M-46 73 V142 Q-46 149 -39 149 H39 Q46 149 46 142 V73 Z',1.1,gray,wash)}
      {path('M-56 42 H-46 V73 M56 42 H46 V73 M-39 81 V139',.95,gray)}
      {[[13,88],[-22,101],[30,112],[-2,131],[-14,85],[1,108],[23,135],[-28,128]].slice(0,i?4:8).map(([u,v],j)=>
        <g key={j}>{circle(u,v,4.5,red,red,1)}</g>)}
      {label(0,179,i?'half strength':'reference',red,'middle',17)}
    </g>)}
    {path('M38 197 H382',.95,gray)}
    {label(210,222,'tracer signal + 20 mV blank',ink,'middle',17)}
  </>)
