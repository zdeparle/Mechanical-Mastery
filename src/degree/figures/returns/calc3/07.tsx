import {drawing,arrow,circle,label,gray,ink,paper,type PairDrawings} from '../../Ink'

export default {
  a:drawing("Radial limits on a circular heater",
    "The disk is heated uniformly. Concentric circles mark radii R and R/2. The arrows indicate radii only, with no power values assigned.",222,<>
    {circle(158,109,93)}{circle(158,109,46.5,paper,gray)}
    {arrow(158,109,251,109,ink,true,1.25)}{arrow(158,109,158,62.5,ink,true,1.25)}{circle(158,109,3,ink)}
    {label(229,99,'R')}{label(134,106,'R/2')}{label(329,101,'uniform')}{label(329,128,'heat flux')}
  </>)
} satisfies PairDrawings
