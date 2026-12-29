import {drawing,label,path,circle,ink,gray,red,inside,type Figures} from '../Ink'

export default {
  'example-2':drawing('The fan and its drive',
    'Over the stated fit range of 0 to 150 rad/s the motor delivers torque 6 minus 0.04 times speed. Fan demand is 0.0004 times speed squared. Their magnitudes are plotted together, without indicating the solution speed.',274,<>
    {path('M65 21V211H387')}
    {path('M65 31H365V211M65 91H365M65 151H365M165 31V211M265 31V211',1,gray,'none','3 5')}
    {path('M65 91L365 211',2.3,inside)}
    {path('M65 211Q215 211 365 31',2.4,red,'none','8 4')}
    {label(133,99,'Drive',inside)}{label(292,66,'Fan',red)}
    {[0,3,6,9].map(v=><g key={v}>{label(45,216-v*20,String(v),gray,'end')}</g>)}
    {[0,50,100,150].map(v=><g key={v}>{label(65+2*v,233,String(v))}</g>)}
    {label(158,21,'Torque (N·m)')}{label(214,261,'Speed (rad/s)')}
  </>),
  'example-3':drawing('A shallow force residual',
    'The current point has residual +0.30 N. The local line decreases by 0.02 N per millimeter as the extension grows. Its continuation toward zero is deliberately left blank. The x axis is displacement relative to the current point.',263,<>
    {path('M82 183H385M85 20V195',1.4)}
    {path('M85 63L170 103',2.5,inside)}
    {circle(85,63,4,inside,inside)}
    {path('M170 183V103H85',1,gray,'none','4 4')}
    {label(70,68,'0.30',ink,'end')}{label(69,188,'0',ink,'end')}
    {label(146,29,'Error (N)')}
    {label(213,112,'−0.02 N/mm',inside,'start')}
    {label(85,214,'Now')}{label(170,214,'5')}{label(261,243,'Correction (mm)')}
  </>)
} satisfies Figures
