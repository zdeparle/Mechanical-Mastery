import {drawing,hatch,label,path,rect,gray,ink,inside,red,wash,type Figures} from '../Ink'

export default {
  'example-1':drawing("Capacity and load over outdoor temperature",
    "Between −10 and 10 °C the solid heating load slopes down while the dashed capacity rises. A vertical guide locates the −5 °C test. Neither the intersection nor the gap has been dimensioned.",263,<>
    {path('M53 16V203H398',1.3,gray)}
    {[0,4,8,12].map(v=><g key={v}>
      {path(`M49 ${203-13*v}H385`,.9,gray,'none','3 5')}
      {label(34,208-13*v,String(v),gray,'end')}
    </g>)}
    {[-10,-5,0,5,10].map((v,i)=><g key={i}>
     {path(`M${53+82*i} 203v6`,1,gray)}
     {label(53+82*i,230,String(v).replace('-','−'),v===-5?red:ink)}
    </g>)}
    {path('M135 21V203',1.2,red,'none','4 4')}
    {path('M53 34L381 164',2.15,ink)}
    {path('M53 125L381 73',2.15,inside,'none','7 4')}
    {label(96,35,'Load')}{label(329,60,'Capacity',inside)}
    {label(30,26,'kW',gray)}
    {label(219,253,'Outdoor temperature, °C',gray,'middle',15)}
  </>),
  'assignment':drawing("Thermal load and heat pump rating by bin",
    "For the three weather bins, delivered heat demand is 5, 10 and 15 kW. Heat pump capacities are 10, 8 and 6 kW. Durations label equally spaced categories. Bar widths carry no time information.",254,<>
    {path('M31 195H400',1.3,gray)}
    {[5,10,15].map((required,i)=>{
     const capacity=[10,8,6][i],x=91+124*i
     return <g key={i}>
       {rect(x-40,195-9*required,36,9*required,wash)}
       {hatch(x+3,195-9*capacity,36,9*capacity)}
       {label(x-22,186-9*required,String(required))}
       {label(x+21,186-9*capacity,String(capacity),inside)}
       {label(x,219,[1000,400,100][i]+' h')}
     </g>
    })}
    {rect(38,11,23,15,wash)}{label(73,24,'Load',ink,'start')}
    {hatch(176,11,23,15)}{label(211,24,'Capacity',inside,'start')}
    {label(370,24,'kW',gray)}{label(221,245,'Bin duration',gray,'middle',15)}
  </>),
} satisfies Figures
