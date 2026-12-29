import {drawing,arrow,circle,label,path,rect,gray,ink,inside,wash,type Figures} from '../Ink'

export default {
  'example-3':drawing("A request and reply on different clocks",
    "The receiver sends at 10.000 ms and receives at 10.550 ms on its clock. The sensor receives at 9.850 ms and replies at 10.000 ms on its clock. Downward order is schematic. The arrows do not give either transit time.",261,<>
    {label(95,23,'Receiver')}{label(322,23,'Sensor')}
    {path('M105 35V206 M316 35V206',1.5,gray)}
    {arrow(105,59,316,101,inside,true,1.7)}{arrow(316,145,105,187,inside,true,1.7)}
    {[59,187,101,145].map((y,i)=><g key={i}>
     {circle(i<2?105:316,y,3,ink,ink)}
     {label(i<2?91:330,y+5,['10.000','10.550','9.850','10.000'][i],ink,i<2?'end':'start')}
    </g>)}
    {label(211,63,'Request',inside)}
    {label(211,189,'Reply',inside)}
    {label(210,225,'Local clock readings, ms',gray,'middle',15)}
    {label(210,247,'Event order only',gray,'middle',14)}
  </>),
  'problem-2':drawing("A sensor time and a controller time",
    "The sensor records acquisition on its own clock at 201.0 ms. The controller clock is 0.7 ms ahead at any common instant. The consumption event is on the controller clock at 204.0 ms. The gap between events is schematic.",196,<>
    {path('M134 47H398 M134 122H398',1.4,gray)}
    {label(122,52,'Sensor',ink,'end')}
    {label(122,127,'Controller',ink,'end')}
    {path('M185 43V128',1,gray,'none','4 4')}
    {circle(185,47,4.2,inside,inside)}{circle(342,122,4.2,inside,inside)}
    {label(185,30,'201.0 ms',inside)}{label(342,150,'204.0 ms',inside)}
    {label(230,70,'Acquire',gray)}{label(342,107,'Use',gray)}
    {label(208,182,'Controller ahead by 0.7 ms · NTS',gray,'middle',15)}
  </>),
  'assignment':drawing("From the capture to the actuator",
    "The recorded instants in microseconds are 1000 at acquisition, 1130 and 1530 for the two ends of transmission, 1800 at control-task receipt and 2050 at actuation. Endpoint offset uncertainty is ±40 microseconds, listed separately.",231,<>
    {path('M18 110H403',1.5)}
    {rect(76.2,97,136,26,wash,inside)}
    {label(144.2,115,'On wire',inside,'middle',15)}
    {[1000,1130,1530,1800,2050].map((t,i)=>{
     const x=32+.34*(t-1000),up=i===0||i===2||i===4
     return <g key={i}>
      {path(`M${x} 110V${up?67:150}`,1,gray)}
      {circle(x,110,3,ink,ink)}
      {label(x,up?59:168,String(t))}
      {label(i===0?45:i===4?368:x,up?34:189,['Acquire','Start','End','Task','Actuate'][i],gray,'middle',15)}
     </g>
    })}
    {label(210,218,'Time in μs · endpoint offset ±40 μs',gray,'middle',15)}
  </>),
} satisfies Figures
