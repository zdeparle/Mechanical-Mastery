import {drawing,arrow,circle,label,path,rect,gray,ink,red,wash,type PairDrawings} from '../../Ink'

export default {
  b:drawing("Hinge and load point in space",
    "A hinge follows the x axis. A point off that axis carries the force in the direction of positive x, positive y and negative z.",240,<>
    {path('M60 160H327L358 115H91Z',1.6,ink,wash)}
    {rect(92,153,44,14,wash,ink,5)}{rect(184,153,44,14,wash,ink,5)}
    {arrow(60,160,381,160,ink,true,1.4)}{arrow(60,160,60,43,ink,true,1.4)}{arrow(60,160,122.5,70,ink,true,1.4)}
    {label(393,166,'x')}{label(60,33,'z')}{label(132,61,'y')}{label(153,193,'hinge')}
    {path('M291 124V89H299V124Z',1.3,ink,wash)}{circle(295,89,4,red)}{arrow(295,89,374.875,143.45)}
    {label(242,29,'(0.60, 0.20, 0.10) m')}{path('M257 39L289 82',1,gray)}
    {label(355,222,'(40, 30, −50) N',red,'end')}{path('M327 204L363 141',1,gray)}
  </>)
} satisfies PairDrawings
