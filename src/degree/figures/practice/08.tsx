import {drawing,circle,hatch,label,path,rect,gray,ink,inside,paper,wash,type Figures} from '../Ink'

export default {
  'example-2':drawing("Operating outlay and possible sale at each age",
    "Year-end running costs in USD rise from 2000 to 2800 to 4900. Alternative sale values fall from 7000 to 5800 to 4200. Open squares indicate possible sales at retirement. Filled circles indicate operating costs at the year-ends reached.",254,<>
    {path('M35 32V190H403',1.35,gray)}
    {label(43,20,'USD',gray)}
    {[7000,5800,4200].map((sale,i)=>{
     const x=102+124*i,cost=[2000,2800,4900][i]
     return <g key={i}>
      {path(`M${x} 26V190`,1,gray,'none','3 5')}
      {rect(x-4,186-.021*sale,8,8,paper,ink)}
      {circle(x,190-.021*cost,4.5,inside,inside)}
      {label(x-14,195-.021*sale,String(sale),ink,'end',15)}
      {label(x+13,195-.021*cost,String(cost),inside,'start',15)}
      {label(x,211,'Age '+(i+1))}
     </g>
    })}
    {rect(34,231,8,8,paper,ink)}{label(54,240,'Resale',ink,'start',15)}
    {circle(196,235,4.5,inside,inside)}{label(210,240,'Operation',inside,'start',15)}
  </>),
  'example-3':drawing("Rental starting now or after one or two years",
    "Three rows span the same three-year service contract. The first rents from the start. The second keeps the existing machine for one year and the third keeps it for two. Hatching marks service from the existing machine.",241,<>
    {[0,1,2].map(i=><g key={i}>
     {rect(70,52+47*i,300,33,wash)}
     {i!==0&&hatch(70,52+47*i,i*100,33)}
     {label(33,74+47*i,['Now','Yr 1','Yr 2'][i],ink,'middle',15)}
     {[170,270].map(x=><g key={x}>{path(`M${x} ${52+47*i}v33`,1,gray)}</g>)}
    </g>)}
    {[1,2,3].map(n=><g key={n}>{label(20+n*100,33,'Year '+n,gray)}</g>)}
    {hatch(44,204,23,16)}{label(78,218,'Existing',ink,'start')}
    {rect(238,204,23,16,wash)}{label(270,218,'Rental',ink,'start')}
  </>),
} satisfies Figures
