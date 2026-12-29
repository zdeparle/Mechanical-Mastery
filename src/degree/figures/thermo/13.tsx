import {drawing, ink, wash, red, gray, green, path, rect, circle, label, arrow, type Figures} from '../Ink'

export default {
  'example-1': drawing("Enthalpies around a Rankine cycle",
    "Clockwise from pump inlet 1, the specific enthalpies in kJ/kg are 190, 198, 3300 and 2250. The boiler follows the pump. The turbine exhaust reaches the condenser before returning to 1.", 253, <>
    {path('M90 205V59H330V205Z',1.8)}
    {arrow(90,191,90,157,green,true)}
    {arrow(107,59,147,59,green,true)}
    {arrow(330,73,330,103,green,true)}
    {arrow(314,205,273,205,green,true)}
    {rect(150,40,120,38,wash,ink,5)}{label(210,65,'Boiler')}
    {rect(271,109,118,43,wash,ink,5)}{label(330,136,'Turbine')}
    {rect(150,186,120,38,wash,ink,5)}{label(210,211,'Condenser')}
    {rect(31,109,118,43,wash,ink,5)}{label(90,136,'Pump')}
    {[[90,205],[90,59],[330,59],[330,205]].map(([x,y],i)=><g key={i}>
     {circle(x,y,4,red,red)}
     {label(x,y+(y===205?28:-17),['h₁ = 190','h₂ = 198','h₃ = 3300','h₄ = 2250'][i],red)}
    </g>)}
    {label(210,136,'kJ/kg',gray)}
  </>),
  'example-3': drawing("Enthalpies around a cooling cycle",
    "Clockwise from compressor inlet 1, specific enthalpies in kJ/kg are 410, 450, 250 and 250. Heat enters the evaporator from the cooled space at 12 kW. The expansion valve lies after the condenser.", 296, <>
    {path('M90 205V59H330V205Z',1.8)}
    {arrow(90,191,90,157,green,true)}
    {arrow(107,59,147,59,green,true)}
    {arrow(330,73,330,103,green,true)}
    {arrow(314,205,273,205,green,true)}
    {rect(150,40,120,38,wash,ink,5)}{label(210,65,'Condenser')}
    {rect(271,109,118,43,wash,ink,5)}{label(330,136,'Valve')}
    {rect(150,186,120,38,wash,ink,5)}{label(210,211,'Evaporator')}
    {rect(31,109,118,43,wash,ink,5)}{label(90,136,'Compressor')}
    {[[90,205],[90,59],[330,59],[330,205]].map(([x,y],i)=><g key={i}>
     {circle(x,y,4,red,red)}
     {label(x,y+(y===205?28:-17),['h₁ = 410','h₂ = 450','h₃ = 250','h₄ = 250'][i],red)}
    </g>)}
    {label(210,136,'kJ/kg',gray)}
    {arrow(210,270,210,224,red)}
    {label(226,262,'12 kW',red,'start')}
  </>),
} satisfies Figures
