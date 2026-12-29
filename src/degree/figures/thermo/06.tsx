import {drawing, ink, wash, red, gray, green, inside, path, rect, label, arrow, coil, type Figures} from '../Ink'

export default {
  'example-3': drawing("A steady separator with heat loss",
    "The left inlet brings 3.0 kg/s at 500 kJ/kg. The upper outlet passes 2.0 kg/s at 400 kJ/kg. A second outlet leaves below it. The separator rejects 30 kW and has no shaft.", 215, <>
    {rect(153,50,108,148,wash,ink,26)}
    {path('M154 126H260',1.3,gray,'none','9 4')}
    {arrow(25,115,153,115,green,true)}{arrow(261,80,391,80,green,true)}{arrow(261,166,391,166,green,true)}
    {arrow(207,50,207,11,red)}{label(225,34,'30 kW',red,'start')}
    {label(86,100,'3.0 kg/s')}{label(86,141,'500 kJ/kg')}
    {label(332,65,'2.0 kg/s')}{label(332,107,'400 kJ/kg')}
    {label(327,151,'Outlet 2')}
  </>),
  'assignment': drawing("Electrical supply and mass ports",
    "A device receives 0.40 kg/s at 160 kJ/kg and 0.60 kg/s at 340 kJ/kg. Its exit carries 0.98 kg/s at 270 kJ/kg. The electrical source supplies 4 kW. Heat leaves at 1 kW over the same 50 s interval.", 246, <>
    {rect(147,56,121,134,wash,ink,6)}
    {arrow(22,82,147,82,green,true)}{arrow(22,158,147,158,green,true)}{arrow(268,124,396,124,green,true)}
    {label(83,69,'0.40 kg/s')}{label(83,109,'160 kJ/kg')}
    {label(83,145,'0.60 kg/s')}{label(83,185,'340 kJ/kg')}
    {label(331,109,'0.98 kg/s')}{label(331,151,'270 kJ/kg')}
    {path('M179 18V72H190M236 18V72H225',1.4)}
    {coil(181,72,234,3,7)}
    {arrow(208,13,208,51,inside)}{label(155,31,'4 kW',inside,'end')}
    {label(253,31,'Electrical',inside,'start')}
    {arrow(208,190,208,228,red)}
    {label(226,222,'1 kW heat',red,'start')}
    {label(208,143,'50 s')}
  </>),
} satisfies Figures
