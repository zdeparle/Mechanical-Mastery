import {drawing,arrow,label,rect,ink,paper,red,type PairDrawings} from '../../Ink'

export default {
  a:drawing("Displacement across a cube face",
    "An xy face has edges of length a. The vector runs from the lower left corner to the upper right corner, with no component out of the face.",217,<>
    {rect(109,41,129,129,paper)}{arrow(109,170,262,170,ink,true,1.4)}{arrow(109,170,109,12,ink,true,1.4)}
    {arrow(109,170,238,41)}{label(255,48,'(a, a, 0)',red,'start')}{label(271,196,'+x')}{label(89,26,'y')}
    {label(172,196,'a')}{label(88,111,'a')}
  </>)
} satisfies PairDrawings
