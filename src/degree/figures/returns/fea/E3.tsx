import {drawing,arrow,axis,circle,coil,label,path,gray,ink,motion,red,type PairDrawings} from '../../Ink'

export default {
  a:drawing("Two moving spring ends",
    "The spring is drawn in its unloaded state. The left end moves 0.12 mm to the right and the right end moves 0.17 mm to the right, both relative to the same stationary frame. The spring stiffness is 800 N/mm.",187,<>
    {axis(25,109,393,109)}{coil(71,109,259,8,15)}
    {[71,259].map(x=><g key={x}>
     {circle(x,109,5,ink)}
     {path(`M${x} 53V99`,1,gray,'none','4 4')}
    </g>)}
    {arrow(71,53,155,53,motion)}{arrow(259,53,378,53,motion)}
    {label(113,35,'0.12 mm',motion)}{label(318,35,'0.17 mm',motion)}
    {label(165,157,'800 N/mm')}
  </>),
  b:drawing("Loads at the ends of a free spring",
    "A spring floats between two unsupported end nodes. The applied forces are 30 N to the left at the left end and 20 N to the right at the right end. No other loading is present.",164,<>
    {axis(12,84,407,84)}
    {coil(118,84,315,8,15)}
    {circle(118,84,5,ink)}{circle(315,84,5,ink)}
    {arrow(112,84,22,84)}{arrow(321,84,381,84)}
    {label(66,64,'30 N',red)}{label(352,64,'20 N',red)}
    {label(216,137,'Free spring')}
  </>)
} satisfies PairDrawings
