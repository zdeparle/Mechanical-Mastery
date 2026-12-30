import {drawing,arrow,circle,hub,label,path,gray,red,wash,type PairDrawings} from '../../Ink'

export default {
  a:drawing("Belt on a fixed drum",
    "A belt contacts a fixed drum over 120°. Tensions of 90 N and 180 N act along the ends. The direction of possible slip is unmarked.",221,<>
    {circle(210,99,65,wash)}{hub(210,99,20)}
    {path('M153.708 66.5L210 99L266.292 66.5',1,gray,'none','4 4')}
    {path('M130.614 106.5L153.708 66.5A65 65 0 0 1 266.292 66.5L289.386 106.5',3.3)}
    {path('M176.225 79.5A39 39 0 0 1 243.775 79.5',1.3,gray)}
    {label(210,54,'120°')}{arrow(130.614,106.5,104.614,151.533)}{arrow(289.386,106.5,341.386,196.567)}
    {label(91,124,'90 N',red,'end')}{label(387,149,'180 N',red)}
  </>)
} satisfies PairDrawings
