import {drawing,arrow,hatch,label,path,rect,gray,ink,inside,paper,red,wash,type Figures} from '../Ink'

export default {
  'example-2':drawing("The surface where heat crosses",
    "The electric heater receives 12 kW of work. Heat leaves through one surface at 400 K. The three other walls are insulated. The environmental reference is 300 K.",215,<>
    {rect(139,44,144,115,paper)}
    {hatch(130,35,162,10)}{hatch(130,159,162,10)}
    {hatch(130,45,10,114)}
    {path('M141 102H161L168 89L181 115L194 89L207 115L220 89L233 115L240 102H262',1.9)}
    {path('M283 45V159',4,red)}
    {arrow(14,102,138,102,ink,true)}
    {label(72,66,'Electric')}{label(72,87,'12 kW')}
    {[75,102,129].map(y=><g key={y}>{arrow(289,y,397,y)}</g>)}
    {label(349,61,'12 kW total',red,'middle',15)}{label(349,160,'Heat',red)}
    {label(284,24,'400 K',red)}
    {label(209,199,'Environment 300 K',gray)}
  </>),
  'assignment':drawing("Insulated liquid exchanger",
    "A hot liquid cools from 460 to 380 K as a second liquid warms from 300 to 360 K. Separate inlet and outlet ports identify the two streams. Internal routing is unspecified. No work crosses the outer boundary.",236,<>
    {rect(136,42,148,148,wash)}
    {path('M127 33H293V199H127Z',1,gray,'none','5 4')}
    {label(210,22,'Insulated')}
    {[81,151].map((y,i)=><g key={y}>
      {arrow(18,y,136,y,i?inside:red,true)}
      {arrow(284,y,402,y,i?inside:red,true)}
      {label(73,y-14,i?'300 K':'460 K',i?inside:red)}
      {label(345,y-14,i?'360 K':'380 K',i?inside:red)}
      {label(210,y+5,i?'4 kW/K':'3 kW/K',i?inside:red)}
    </g>)}
    {path('M157 116H263',1.3,gray,'none','3 4')}
    {label(210,224,'Inlet and outlet states only',gray,'middle',14)}
  </>),
} satisfies Figures
