import {drawing,arrow,axis,label,path,gray,ink,red,type PairDrawings} from '../../Ink'

export default {
  a:drawing("Equal forces at a common origin",
    "Two 10 N arrows start at the same point. One is 60° above the positive x direction and the other is 60° below it.",246,<>
    {arrow(125,123,362,123,ink,true,1.3)}{label(383,129,'+x')}
    {arrow(125,123,184,20.809)}{arrow(125,123,184,225.191)}
    {path('M154 72.771A58 58 0 0 1 183 123A58 58 0 0 1 154 173.229',1.2,gray)}
    {label(209,86,'+60°')}{label(209,166,'−60°')}{label(211,32,'10 N',red,'start')}{label(211,223,'10 N',red,'start')}
  </>),
  b:drawing("Sensor direction and applied force",
    "The sensor axis runs from the origin toward (−8, 6). The force points toward (9, 2) in newtons. No projected component is drawn.",199,<>
    {axis(25,149,396,149)}{axis(191,25,191,180)}
    {arrow(191,149,47,41,ink,true)}{arrow(191,149,353,113)}
    {label(88,28,'axis (−8, 6)')}{label(325,98,'(9, 2) N',red)}
    {label(390,173,'x')}{label(209,34,'y')}{label(160,174,'(0, 0)')}
  </>)
} satisfies PairDrawings
