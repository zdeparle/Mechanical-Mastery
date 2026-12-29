import {drawing,arrow,label,path,rect,gray,ink,inside,red,wash,type Figures} from '../Ink'
function train(hot:string,boil:string,pinch:string,stack:string,dh:string,feed:string,steam:string){
 return <>
   {label(210,22,'Exhaust gas',gray)}
   {rect(86,70,145,107,wash)}
   {rect(244,70,90,107,wash)}
   {arrow(14,91,404,91,ink,true,1.8)}
   {arrow(404,154,14,154,inside,true,1.8)}
   {label(158,116,'Superheat')}
   {label(158,138,'and boiling')}
   {label(288,127,'Preheat',ink,'middle',15)}
   {label(49,60,hot)}{label(355,60,stack)}
   {label(233,48,pinch,red)}
   {path('M237 54V174',1.4,red,'none','4 4')}
   {label(158,202,dh,gray,'middle',15)}
   {label(45,177,steam,inside)}
   {label(369,177,feed,inside)}
   {label(236,226,boil,inside)}
   {path('M237 178V209',1,inside)}
   {label(210,253,'Water and steam',inside)}
 </>
}

export default {
  'example-1':drawing("Two power exports from one fuel stream",
    "Fuel enters only the gas unit. Gas power leaves the top of the first block. The recovery unit passes a fraction of the remaining energy to a steam cycle with its own net power output. Residual losses leave below.",240,<>
    {arrow(10,111,75,111,ink,true,1.6)}
    {label(39,93,'Fuel')}
    {[119,238,357].map((x,i)=><g key={x}>
     {rect(x-44,81,88,60)}
     {label(x,105,['Gas','Recovery','Steam'][i],ink,'middle',15)}
     {label(x,128,['36%','75%','30%'][i],inside)}
     {i<2&&arrow(x+44,111,x+75,111,ink,true,1.5)}
    </g>)}
    {[119,357].map(x=><g key={x}>
     {arrow(x,81,x,39,inside,true,1.6)}
     {label(x,25,'Net power',inside)}
    </g>)}
    {[238,357].map(x=><g key={x}>{arrow(x,141,x,184,gray,true,1.6)}</g>)}
    {label(298,210,'Unrecovered heat',gray)}
  </>),
  'example-2':drawing("Stack and evaporation constraints",
    "Gas passes from 600 °C through the steam section and then preheats the water. The boiling boundary is at 250 °C with a minimum gas approach of 20 K. The stack must stay at or above 140 °C. Heat exchanger sizes are schematic.",268,<>
    {train('600 °C','Boiling at 250 °C','≥ 20 K','≥ 140 °C','2000 kJ/kg','Water','Steam')}
  </>),
  'assignment':drawing("Heat recovery at three stations",
    "Gas enters at 550 °C opposite the 480 °C steam outlet. The boiling section begins at 230 °C. The minimum gas gap there is 20 K. Feedwater enters at 90 °C and the final gas temperature must be at least 150 °C. Equipment lengths are schematic.",292,<>
    {train('550 °C','Boiling at 230 °C','≥ 20 K','≥ 150 °C','2100 kJ/kg','90 °C','480 °C')}
    {label(210,280,'Hot end gap required ≥ 25 K',red,'middle',15)}
  </>),
} satisfies Figures
