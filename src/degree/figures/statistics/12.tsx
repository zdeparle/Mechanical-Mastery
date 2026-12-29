import {drawing, ink, paper, red, gray, path, circle, label, type Figures} from '../Ink'

export default {
  'assignment': drawing("Training cuts and independent checks",
    "Two independent training cuts occupy each corner of the coded speed and coolant design. At speed x = 0, one reserved observation lies on each coolant level. Small horizontal offsets separate repeats at identical settings. Only the locations are drawn.", 251, <>
    {label(34,53,'z',gray)}
    {label(43,77,'+1')}{label(43,155,'−1')}
    {path('M99 72H354V150H99Z M226.5 72V150',1.1,gray,'none','5 4')}
    {[72,150].map(y=><g key={y}>
     {[99,354].map(x=><g key={x}>
      {circle(x-7,y,4.3,ink,ink)}{circle(x+7,y,4.3,ink,ink)}
     </g>)}
     {circle(226.5,y,5,paper,red,2)}
    </g>)}
    {label(99,178,'−1')}{label(354,178,'+1')}
    {label(226,178,'0',red)}
    {label(226,202,'1200 rpm',red)}
    {label(226,237,'Coded speed x',gray)}
    {label(101,27,'Training')}
    {label(300,27,'Held out',red)}
    {circle(49,22,4,ink,ink)}
    {circle(247,22,5,paper,red,2)}
  </>),
} satisfies Figures
