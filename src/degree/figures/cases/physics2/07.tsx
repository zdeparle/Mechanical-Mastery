import {drawing,arrow,circle,label,path,rect,ink,inside,paper,red,wash,type Drawing} from '../../Ink'
const terminals=(x:number,top:number,bottom:number)=><>
 {circle(x,top,3,ink)}
 {circle(x,bottom,3,ink)}
</>
function capacitor(x:number,top:number,bottom:number,value:string){
 const y=top+37
 return <>
   {path(`M${x} ${top} V${y} M${x-18} ${y} h36 M${x-18} ${y+8} h36 M${x} ${y+8} V${bottom}`,1.7)}
   {terminals(x,top,bottom)}
   {top===60?label(x,51,value,inside,'middle',15):label(x+26,y+10,value,inside,'start',15)}
 </>
}
function resistor(x:number,top:number,bottom:number,value:string){
 return <>
   {path(`M${x} ${top} v20 l-8 4 l16 6 l-16 6 l16 6 l-16 6 l16 6 l-8 4 V${bottom}`,1.7)}
   {terminals(x,top,bottom)}
   {top===60?label(x,51,value,inside,'middle',15):label(x+17,136,value,inside,'start',15)}
 </>
}
const ground=(x:number,y:number)=><>
 {circle(x,y,3,ink)}
 {path(`M${x} ${y} v23 m-13 0 h26 m-21 6 h16 m-11 6 h6`,1.8)}
</>
export default {
  main:drawing("Cup with grounded shield",
    "The cup node receives two powder packets. A 120 pF capacitance and 160 MΩ resistor connect that node to the grounded shield. The monitor observes the voltage across the same nodes with negligible loading.",238,<>
    {label(26,25,'−360 pC',red,'start')}
    {label(26,48,'+144 pC',red,'start')}
    {arrow(60,54,60,78,red)}
    {label(327,49,'Sample at 14.40 ms')}
    {path('M35 78 V88 H85 V78 M60 88 H351 V116 M60 179 H351 V150',1.8)}
    {label(59,115,'Cup')}
    {capacitor(140,88,179,'120 pF')}
    {resistor(239,88,179,'160 MΩ')}
    {circle(351,133,17,paper,ink,1.8)}
    {label(351,139,'V')}
    {ground(190,179)}
    {label(217,219,'Shield',ink,'start')}
  </>),
  transfer:drawing("Recorder on the cup terminals",
    "The recorder adds an 80 MΩ input resistance and a 30 pF capacitance. Each is connected between cup and grounded shield alongside the original 120 pF and 160 MΩ paths.",231,<>
    {rect(218,38,187,154,wash,inside,4)}
    {label(121,24,'Sampler')}
    {label(311,24,'Recorder',inside)}
    {path('M26 60 H364 M26 169 H364',1.8)}
    {label(17,49,'Cup',ink,'start')}
    {capacitor(84,60,169,'120 pF')}
    {resistor(169,60,169,'160 MΩ')}
    {resistor(263,60,169,'80 MΩ')}
    {capacitor(361,60,169,'30 pF')}
    {ground(127,169)}
    {label(152,215,'Shield',ink,'start')}
  </>)
} satisfies {main?:Drawing,transfer?:Drawing}
