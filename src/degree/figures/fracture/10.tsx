import {drawing,circle,label,path,gray,ink,inside,red,type Figures} from '../Ink'
function histories(records:[number,boolean][],last:number,step:number,horizon?:number){
 const origin=55,width=308
 const x=(v:number)=>origin+width*v/last
 const h=24*records.length+45
 return <>
   {label(30,23,'Unit',gray,'middle',14)}
   {path(`M55 30V${h}H378`,1,gray)}
   {Array.from({length:Math.floor(last/step)},(_,i)=><g key={i}>
     {path(`M${x((i+1)*step)} 30V${h}`,.95,gray,'none','3 5')}
   </g>)}
   {Array.from({length:Math.floor(last/step)+1},(_,i)=><g key={i}>{label(x(i*step),h+21,String(i*step),gray,'middle',14)}</g>)}
   {label(397,h+21,'h',gray)}
   {records.map(([t,f],i)=><g key={i} transform={`translate(0 ${42+24*i})`}>
      {label(27,5,String(i+1),ink,'middle',14)}
      {path(`M55 0H${x(t)}`,1.65)}
      {f?circle(x(t),0,4,red,red):path(`M${x(t)} -7v14`,2.3,inside)}
   </g>)}
   {horizon&&<>
     {path(`M${x(horizon)} 30V${h}`,1.6,inside,'none','6 4')}
     {label(x(horizon),22,horizon+' h',inside)}
   </>}
   {circle(77,h+51,4,red,red)}{label(89,h+56,'Failure',red,'start',15)}
   {path(`M226 ${h+44}v14`,2.3,inside)}{label(239,h+56,'Censored',inside,'start',15)}
 </>
}

export default {
  'example-1':drawing("Five observation windows",
    "Five records start together. Failures at 100, 250 and 400 h end with filled dots. Independent censoring at 200 and 500 h ends with vertical ticks. The axis is time from entry.",236,<>
    {histories([[100,true],[200,false],[250,true],[400,true],[500,false]],500,100)}
  </>),
  'example-3':drawing("A 50-hour question on 60-hour records",
    "Six seals enter at zero. Failures occur at 10 and 30 h and censoring at 20, 40, 60 and 60 h. A separate line marks the 50 h study horizon, preserving both longer records.",256,<>
    {histories([[10,true],[20,false],[30,true],[40,false],[60,false],[60,false]],60,10,50)}
  </>),
  'assignment':drawing("Three records ending at the same time",
    "The eight observation lines begin at zero. Two filled failure dots and one censoring tick align at 300 hours on separate lines. The other failures are at 100 and 600 hours. Other censoring times are 200, 500 and 700 hours.",306,<>
    {histories([[100,true],[200,false],[300,true],[300,true],[300,false],[500,false],[600,true],[700,false]],700,100)}
  </>),
} satisfies Figures
