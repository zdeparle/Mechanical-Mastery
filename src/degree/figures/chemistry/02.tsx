import {drawing,label,path,circle,span,axis,ink,gray,inside,type Figures} from '../Ink'

export default {
  'example-2':drawing('One period in space',
    'A snapshot of a sinusoidal wave propagating in vacuum. The distance between the two marked crests is 500 nm. Field amplitude is arbitrary.',222,<>
    {axis(24,102,397,102)}
    {path(Array.from({length:141},(_,i)=>(i?'L':'M')+(42+2.4*i).toFixed(2)+' '+(102-48*Math.cos((i-25)*Math.PI/45)).toFixed(3)).join(''),2.1,inside)}
    {circle(102,54,3,inside,inside)}{circle(318,54,3,inside,inside)}
    {span(102,318,34,49,'500 nm')}
    {label(211,202,'Snapshot · amplitude arbitrary',gray)}
  </>),
  assignment:drawing('Integrated detector counts',
    'A plot of integrated count against vacuum wavelength. Two narrow markers at 400 and 600 nm rise from zero to 1800 and 900 counts respectively. They represent peak totals only. Energy levels and populations are not shown.',234,<>
    {path('M79 25V181H387',1.4)}
    {path('M79 46H150M79 113.5H315',1.05,gray,'none','5 4')}
    {path('M150 181V46M315 181V113.5',3.4,inside)}
    {circle(150,46,4,inside,inside)}{circle(315,113.5,4,inside,inside)}
    {label(63,51,'1800',ink,'end')}{label(63,118.5,'900',ink,'end')}{label(63,186,'0',ink,'end')}
    {label(82,18,'Counts')}{label(150,204,'400')}{label(315,204,'600')}
    {label(227,225,'Wavelength (nm)',gray)}
  </>)
} satisfies Figures
