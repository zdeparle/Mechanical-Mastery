import {drawing,ink,gray,paper,wash,red,path,rect,circle,label} from '../../Ink'

function unit(x:number,y:number){
  return <g>
    {rect(x-16,y-16,32,32,wash,ink,2)}
    {label(x,y+6,'X',ink,'middle',18)}
  </g>
}
function water(x:number,y:number){
  return <g>
    {circle(x,y,10,paper,red,1.75)}
    {circle(x,y,3,red,red,1)}
  </g>
}

export default drawing("Formula units before drying",
  "Two counting diagrams each contain one dry X unit. One contains a single bound water unit and the other contains seven. The symbols count formula units without depicting molecular geometry.",238,<>
    {[110,310].map((x,i)=><g key={i}>
      {label(x,25,i?'X·7H₂O':'X·H₂O',ink,'middle',19)}
      {rect(x-78,43,156,126,paper,ink,6)}
      {path('M'+(x-70)+' 53 h140 M'+(x-70)+' 159 h140',.8,gray)}
      {unit(x-30,106)}
      {(i?[[12,76],[42,76],[0,106],[28,106],[56,106],[12,136],[42,136]]:[[28,106]]).map(([dx,y],k)=>
        <g key={k}>{water(x+dx,y)}</g>)}
    </g>)}
    {unit(67,206)}
    {label(96,212,'dry X',ink,'start',17)}
    {water(218,206)}
    {label(240,212,'bound water',red,'start',17)}
  </>)
