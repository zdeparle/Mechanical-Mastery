import {drawing,arrow,circle,label,path,ink,red,type PairDrawings} from '../../Ink'

export default {
  b:drawing("Fixed force and two normal conventions",
    "The plane and oblique force F stay fixed. The two panels show opposite choices for the positive normal, in a side view.",200,<>
    {[106,314].map(x=><g key={x}>
      {path(`M${x-83} 105h166`,2)}
      {arrow(x,105,x+62,45)}{label(x+72,40,'F',red)}
      {circle(x,105,3,ink)}{label(x-51,132,'plane')}
    </g>)}
    {arrow(106,105,106,31,ink,true,1.7)}{label(87,36,'n')}
    {arrow(314,105,314,179,ink,true,1.7)}{label(335,179,'n')}
  </>)
} satisfies PairDrawings
