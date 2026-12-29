import {drawing,arrow,label,path,rect,gray,ink,inside,red,wash,type Figures} from '../Ink'
function demand(high:number,low:number,limit:number,duration:string){
 const y=(k:number)=>183-k*137/high
 return <>
   {path('M61 20V183H398',1.4,gray)}
   {label(36,23,'kW',gray)}
   {[high,low].map((value,i)=><g key={i}>
    {rect(61+164*i,y(value),164,183-y(value))}
    {label(143+164*i,y(value)-10,String(value))}
    {label(143+164*i,208,duration)}
   </g>)}
   {path(`M53 ${y(limit)}H399`,1.7,inside,'none','5 4')}
   {label(46,y(limit)+5,String(limit),inside,'end')}
   {label(46,188,'0',gray,'end')}
   {path('M54 235H88',1.7,inside,'none','5 4')}
   {label(102,240,'Available heat',inside,'start',15)}
   {rect(276,226,25,16)}{label(314,240,'Demand',ink,'start',15)}
 </>
}

export default {
  'example-1':drawing("Same recovery, different shifts",
    "Two four-hour shifts have heat demands of 160 and 40 kW. A dashed line marks 100 kW of available recovery across both shifts. The energy areas have equal time widths.",255,<>
    {demand(160,40,100,'4 h')}
  </>),
  'example-2':drawing("Matching two outputs across a plant boundary",
    "The plant uses 100 MWh of fuel to deliver 32 MWh of electricity and 41 MWh of useful heat. The comparison uses a generator at 40% and a boiler at 82% to meet the same two demands. Their fuel inputs remain unknown.",274,<>
    {rect(120,34,152,78,wash)}
    {label(196,67,'One plant')}{label(196,90,'Two services',gray,'middle',15)}
    {arrow(17,73,120,73,ink,true,1.6)}{label(68,61,'100',red)}
    {path('M272 73H293V48 M293 73V98',1.6)}
    {arrow(293,48,339,48,ink,true,1.5)}{arrow(293,98,339,98,inside,true,1.5)}
    {label(372,53,'32 E')}{label(372,103,'41 Q',inside)}
    {path('M20 133H400',1,gray,'none','4 5')}
    {[165,217].map((y,i)=><g key={y}>
      {rect(120,y-19,152,38,wash)}
      {label(196,y+5,i?'Boiler 82%':'Generator 40%',ink,'middle',15)}
      {arrow(17,y,120,y,ink,true,1.6)}{label(68,y-10,'?',red)}
      {arrow(272,y,339,y,i?inside:ink,true,1.5)}
      {label(372,y+5,i?'41 Q':'32 E',i?inside:ink)}
    </g>)}
    {label(213,23,'Fuel inputs in MWh',red)}
    {label(210,262,'E electricity, Q heat · MWh',gray,'middle',15)}
  </>),
  'problem-2':drawing("Heat available in each hour",
    "Heat demand is 70 kW for the first hour and 10 kW for the next. Eligible heat is 40 kW throughout. The drawing leaves the division between recovery and backup open.",255,<>
    {demand(70,10,40,'1 h')}
  </>),
} satisfies Figures
