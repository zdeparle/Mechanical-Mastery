import {drawing,arrow,axis,label,path,rect,gray,ink,inside,paper,red,wash,type Figures} from '../Ink'

export default {
  'example-1':drawing("Two machines on one gas-turbine shaft",
    "Air enters the compressor at state 1 and 300 K. The upper path connects the compressor outlet 2 to the 1200 K turbine inlet 3 through a heater. The turbine exhaust leaves at 4. The two machines share a shaft.",260,<>
    {rect(155,41,108,42,wash)}
    {label(209,68,'Heater')}
    {arrow(209,8,209,40,red)}
    {path('M126 122V62H155 M263 62H292V122',1.8)}
    {arrow(126,110,126,74,ink,true,1.4)}
    {arrow(292,74,292,110,ink,true,1.4)}
    {label(105,61,'2')}{label(318,61,'3')}
    {label(355,86,'1200 K',red)}
    {rect(100,145,298,10,wash)}{axis(23,150,407,150)}
    {path('M48 93L141 123V177L48 207Z',1.85,ink,paper)}
    {path('M277 123L370 93V207L277 177Z',1.85,ink,paper)}
    {label(95,155,'C')}{label(323,155,'T')}
    {arrow(10,188,48,188,ink,true)}
    {path('M357 202V229H400',1.7)}{arrow(366,229,400,229,ink,true,1.55)}
    {label(28,172,'1')}{label(72,233,'300 K',inside)}
    {label(386,215,'4')}
    {label(211,132,'Shaft',gray)}
    {label(210,193,'ηc = 0.80',inside)}{label(210,217,'ηt = 0.90',inside)}
  </>),
  'problem-4':drawing("Two inlets to the proposed recuperator",
    "The compressor discharge enters one passage at 710 K. Turbine exhaust enters a second passage at 680 K from the opposite side in this schematic. Both exits and the direction of heat transfer remain open.",198,<>
    {rect(116,36,188,120,paper)}
    {rect(116,92,188,8,wash)}
    {arrow(18,64,392,64,ink,true,1.7)}{arrow(402,128,28,128,inside,true,1.7)}
    {label(61,50,'710 K')}{label(355,114,'680 K',inside)}
    {label(210,23,'Compressor discharge')}{label(210,184,'Turbine exhaust',inside)}
    {label(367,49,'?')}{label(55,117,'?',inside)}
  </>),
} satisfies Figures
