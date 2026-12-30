import {drawing,arrow,circle,label,path,rect,ink,paper,type PairDrawings} from '../../Ink'

export default {
  a:drawing("Two separate heater tests",
    "The same initial resistance is used in both tests. One heater remains on a fixed voltage source. The other uses a fixed current source.",211,<>
    {[57,264].map(x=><g key={x}>
      {path(`M${x} 68V36h105V68 M${x} 120V151h105V120`,1.8)}
      {circle(x,94,26)}{rect(x+94,68,22,52,paper)}
    </g>)}
    {path('M49 82H65 M57 74V90 M49 106H65',1.6)}
    {arrow(264,110,264,78,ink)}
    {label(109,181,'fixed voltage')}{label(316,181,'fixed current')}{label(210,24,'resistance rises 20%')}
  </>)
} satisfies PairDrawings
