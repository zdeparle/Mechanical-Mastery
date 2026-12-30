import {drawing,arrow,circle,label,ink,motion,red,type PairDrawings} from '../../Ink'

export default {
  b:drawing("Pressure probes passing the same point",
    "The two horizontal velocities point in opposite directions from the same event. The pressure gradient vector points up and to the left.",208,<>
    {arrow(171,131,335,131,motion,true)}{arrow(171,131,89,131,motion,true)}
    {arrow(171,131,51,41,red,true)}{circle(171,131,4,ink)}
    {label(81,155,'(−1, 0) m/s',motion)}{label(293,155,'(+2, 0) m/s',motion)}
    {label(293,181,'−7 Pa/s')}
    {label(135,33,'gradient (−4, +3) Pa/m',red,'start')}
  </>)
} satisfies PairDrawings
