import {drawing,label,path,rect,circle,arrow,paper,ink,gray,wash,red,inside,type Figures} from '../Ink'

export default {
  'example-1':drawing('Three pads, three paired readings',
    'The upward pad loads are x, y and z. Three traces indicate which two pads contribute to each reading. The first pairs x with y, the second pairs y with z and the third spans x and z only. Spacing is arbitrary.',265,<>
    {[80,210,340].map((x,i)=><g key={x}>
      {rect(x-28,90,56,16,wash,ink)}
      {arrow(x,90,x,41,red)}
      {label(x,26,['x','y','z'][i],red)}
      {path('M'+x+' 111V224',1,gray,'none','4 5')}
    </g>)}
    {path('M80 133H210M210 170H340M80 218H199M221 218H340',1.4,inside)}
    {path('M199 218Q210 199 221 218',1.4,inside)}
    {[[80,133],[210,133],[210,170],[340,170],[80,218],[340,218]].map(([x,y])=><g key={x+','+y}>{circle(x,y,3,inside,inside)}</g>)}
    {label(145,128,'120 N')}{label(275,165,'90 N')}{label(210,244,'110 N')}
  </>),
  assignment:drawing('One network consistent with the balances',
    'An illustrative inlet of 14 L/min splits into positive branch directions x and y. At the upper junction x supplies an outlet of 5 L/min and branch z. This branch feeds the lower junction, which discharges 9 L/min. Arrows define positive directions.',259,<>
    {path('M76 122L243 45H372M76 122L243 199H372M243 45V199',4,ink)}
    {path('M76 122L243 45H372M76 122L243 199H372M243 45V199',1.5,paper)}
    {arrow(18,122,74,122,inside,true)}
    {arrow(126,98.946,178,74.97,inside,true)}
    {arrow(126,145.054,178,169.03,inside,true)}
    {arrow(243,85,243,147,inside,true)}
    {arrow(311,45,390,45,inside,true)}
    {arrow(311,199,390,199,inside,true)}
    {circle(76,122,5)}{circle(243,45,5)}{circle(243,199,5)}
    {label(42,99,'14')}{label(348,27,'5')}{label(348,225,'9')}
    {label(152,66,'x',inside)}{label(149,183,'y',inside)}{label(267,122,'z',inside)}
    {label(205,244,'Flow in L/min',gray)}
  </>)
} satisfies Figures
