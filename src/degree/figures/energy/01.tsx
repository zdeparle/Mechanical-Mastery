import {drawing,arrow,circle,label,path,rect,gray,ink,inside,paper,red,wash,type Figures} from '../Ink'
function record(data:number[][],rating:number,range:number,finish:number){
  const x=(h:number)=>56+h*334/finish,y=(kW:number)=>185-kW*135/range
  return <>
    {path('M56 29V185H404',1.4,gray)}
    {label(34,22,'kW',gray)}
    {data.map(([start,end,power])=><g key={start}>
      {rect(x(start),y(power),x(end)-x(start),185-y(power),wash,gray)}
      {path(`M${x(start)} ${y(power)}H${x(end)}`,2.3,ink)}
      {label((x(start)+x(end))/2,y(power)+(power<rating&&y(power)-y(rating)<26?24:-9),String(power))}
      {label(x(start),209,String(start))}
    </g>)}
    {path(`M50 ${y(rating)}H402`,1.6,inside,'none','6 4')}
    {label(42,y(rating)+5,String(rating),inside,'end')}
    {label(42,190,'0',gray,'end')}{label(390,209,String(finish))}
    {label(223,235,'Hours in the listed order',gray,'middle',14)}
    {path('M312 21H340',1.65,inside,'none','6 4')}
    {label(373,26,'Limit',inside)}
  </>
}

export default {
  'example-1':drawing("Generator terminals and export meter",
    "Fuel enters at 1,200 kW. The 420 kW generator output feeds a common bus. A cooling circuit and a fuel handler draw 18 and 2 kW on the plant side of the export meter for six hours.",247,<>
    {path('M93 28H312V230H93Z',1.2,gray,'none','6 5')}
    {circle(143,91,32,wash)}{label(143,97,'G')}
    {arrow(16,91,111,91)}{label(53,51,'Fuel',red)}{label(53,77,'1200 kW',red)}
    {arrow(175,91,223,91,ink,true,1.7)}
    {label(209,69,'420 kW')}
    {path('M223 91H330 M268 91V140H166 M166 140V163 M268 140V163',1.8)}
    {circle(268,91,3,ink,ink)}{circle(268,140,3,ink,ink)}
    {circle(345,91,15,paper,inside)}
    {label(345,96,'M',inside)}{arrow(360,91,404,91,ink,true,1.7)}
    {label(359,58,'Export',inside)}{label(358,135,'6 h',gray)}
    {rect(115,163,102,53)}{rect(228,163,80,53)}
    {label(166,184,'Cooling')}{label(166,205,'18 kW',inside)}
    {label(268,184,'Handler',ink,'middle',15)}{label(268,205,'2 kW',inside)}
  </>),
  'example-2':drawing("Demand above and below a 60 kW rating",
    "In the listed order the loads are 90 kW for two hours, 30 kW for five and 65 kW for three. The dashed line marks the 60 kW limit of the base unit. The backup contribution remains unmarked.",250,<>
    {record([[0,2,90],[2,7,30],[7,10,65]],60,90,10)}
  </>),
  'problem-3':drawing("Three blocks on one nine-hour record",
    "A 40 kW source limit crosses the record. The 60 kW demand ends after two hours, the 47 kW demand after six hours, and the 35 kW demand after nine hours. Each block uses its actual duration.",250,<>
    {record([[0,2,60],[2,6,47],[6,9,35]],40,60,9)}
  </>),
} satisfies Figures
