import {drawing,arrow,circle,label,ink,red,type PairDrawings} from '../../Ink'

export default {
  b:drawing("Three instrument observations",
    "The plotted pairs are (1, 5), (2, 6) and (3, 9). These are the only observations. Neither a fitted line nor a residual is included.",225,<>
    {arrow(52,187,382,187,ink,true,1.3)}{arrow(52,187,52,14,ink,true,1.3)}
    {label(393,194,'x')}{label(32,24,'y')}{label(38,208,'0')}
    {circle(136,102,5,red,red)}{circle(220,85,5,red,red)}{circle(304,34,5,red,red)}
    {label(122,83,'(1, 5)')}{label(231,111,'(2, 6)')}{label(319,40,'(3, 9)',ink,'start')}
  </>)
} satisfies PairDrawings
