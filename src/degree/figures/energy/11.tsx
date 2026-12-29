import {drawing,arrow,label,path,gray,ink,inside,wash,type Figures} from '../Ink'
function drainingCoil(rate:string,drop:string,drain:string){
 return <>
  {path('M18 81H402 M18 143H177L208 162L239 143H402',1.65)}
  {path('M151 46H269V174H151Z',1,gray,'none','6 4')}
  {path('M183 81L195 143L207 81L219 143L231 81L243 143',2,inside)}
  {arrow(22,111,133,111,ink,true,1.7)}
  {arrow(281,111,396,111,ink,true,1.7)}
  {arrow(208,162,208,214,ink,true,1.7)}
  {arrow(210,73,210,20,inside,true,1.7)}
  {label(226,31,'To coolant',inside,'start')}
  {label(80,68,rate)}
  {label(338,68,drop)}
  {label(80,168,'Dry basis',gray)}
  {label(342,167,'Air Δh',gray)}
  {label(211,237,drain)}
 </>
}

export default {
  'example-2':drawing("Dry-air rates at the mixing box",
    "The outdoor branch brings 0.40 kg of dry air per second at 80 kJ/kg and humidity ratio 0.018. Return air contributes 1.20 kg/s at 44 kJ/kg and 0.008. The common outlet is at 100 kPa.",242,<>
    {path('M166 37H239L294 92V134L239 189H166Z',1.6,ink,wash)}
    {arrow(16,69,166,69,ink,true,1.6)}
    {arrow(16,155,166,155,ink,true,1.6)}
    {[69,155].map((y,i)=><g key={i}>
      {label(85,y-31,i?'Return':'Outdoor')}
      {label(85,y-10,i?'1.20 kg/s':'0.40 kg/s',inside,'middle',15)}
      {label(85,y+20,i?'44, 0.008':'80, 0.018',gray)}
      {path(`M166 ${y}H210L252 113H294`,1.4,ink,'none','4 4')}
    </g>)}
    {arrow(294,113,403,113,ink,true,1.6)}
    {label(349,95,'Mixed')}{label(349,140,'100 kPa',inside)}
    {label(210,214,'Each pair gives h in kJ/kg and ω',gray,'middle',14)}
    {label(210,234,'All air rates use a dry basis',gray,'middle',14)}
  </>),
  'example-3':drawing("Heat removal and liquid drainage",
    "Air carries 2 kg/s of dry air through a coil. The air loses 25 kJ/kg dry air. Liquid leaves through a 10 °C drain while heat crosses to coolant. Each path crosses the dashed control boundary.",252,<>
    {drainingCoil('2 kg/s','−25 kJ/kg','Liquid water at 10 °C')}
  </>),
  'problem-4':drawing("A drain with its own enthalpy",
    "The air stream loses 20 kJ per kg of dry air. A liquid stream of 0.006 kg/s exits at 50 kJ per kg of liquid. The boundary also has a separate heat path into the coolant.",252,<>
    {drainingCoil('1.5 kg/s','−20 kJ/kg','Liquid 0.006 kg/s at 50 kJ/kg')}
  </>),
} satisfies Figures
