import {drawing,circle,label,path,gray,inside,red,type Figures} from '../Ink'
function readings(data:(number|null)[],limit:number,spacing:number,minimum:number,scale:number){
 const x=(i:number)=>68+i*304/(data.length-1),y=(n:number)=>172-scale*(n-minimum)
 return <>
   {path('M43 30V172H399',1.3,gray)}
   {path(`M43 ${y(limit)}H400`,1.55,red,'none','6 4')}
   {label(33,y(limit)+5,String(limit),red,'end')}
   {label(34,177,String(minimum),gray,'end')}
   {label(25,22,'μm',gray)}
   {data.map((n,i)=><g key={i}>
    {n===null?<>{path(`M${x(i)-6} 150l12 12m0 -12l-12 12`,1.5,gray)}
      {label(x(i),135,'Gap',gray)}
    </>:<>
      {path(`M${x(i)} 172V${y(n)}`,1.3,inside)}
      {circle(x(i),y(n),4,inside,inside)}
      {label(x(i),y(n)-13,String(n),inside)}
    </>}
    {label(x(i),195,String(i*spacing))}
   </g>)}
   {label(219,220,'Sample time, ms',gray,'middle',15)}
 </>
}

export default {
  'example-2':drawing("A missing observation in a residual record",
    "Readings at one millisecond intervals are 18, 26 and 28 micrometres, a gap, then 32, 30 and 31. The dashed threshold is 25 micrometres. The gap has no numerical value and no event has been classified.",236,<>
    {readings([18,26,28,null,32,30,31],25,1,15,7.5)}
  </>),
  'problem-3':drawing("Samples on and above a strict threshold",
    "Six samples spaced every two milliseconds have values 20, 21, 20, 22, 24 and 23 micrometres. A dashed reference is at 20. Each point is a measurement, and no latch state is shown.",236,<>
    {readings([20,21,20,22,24,23],20,2,18,21)}
  </>),
} satisfies Figures
