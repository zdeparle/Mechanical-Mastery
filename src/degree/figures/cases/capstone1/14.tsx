import {arrow,axis,circle,drawing,gray,hatch,ink,label,paper,path,red,span,wash,type Drawing} from '../../Ink'

export default {
  transfer:drawing('Read-point datum at the cable attachment',
    'Detail of the revised tip, with the rest of the beam off the left edge. The load acts through the attachment at the tip. A rigid extension places the read point a distance h to its right. That distance must be at least 75 mm. The proposed drawing gives h as 78 ± 3 mm.',222,<>
    {path('M25 86H116V122H25L31 113L20 104L31 95Z',1.6,ink,wash)}
    {path('M102 76H132V96H326V112H132V132H102Z',1.6,ink,paper)}
    {hatch(103,78,8,52)}
    {axis(19,104,377,104)}
    {axis(117,36,117,182)}
    {axis(326,53,326,182)}
    {circle(117,104,3,red)}
    {arrow(117,18,117,98)}{label(130,34,'Up to 12 N',red,'start')}
    {label(66,67,'Beam',gray)}
    {label(230,86,'Rigid arm')}
    {circle(326,104,5,ink)}
    {path('M332 96L365 65V55',1,gray)}{label(363,45,'Read point')}
    {span(117,326,171,133,'Proposed h = 78 ± 3 mm')}
    {label(222,208,'Minimum reach 75 mm',gray)}
  </>),
} satisfies {main?:Drawing,transfer?:Drawing}
