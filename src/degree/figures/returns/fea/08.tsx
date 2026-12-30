import {drawing,circle,label,path,rect,gray,ink,inside,paper,type PairDrawings} from '../../Ink'

export default {
  b:drawing("Nodes at a bonded interface",
    "Two strips of the same thickness meet on a vertical bond. Each strip is divided into linear triangles. The central node on the bond is free and all nodes on the outer boundary have prescribed displacements. The elastic moduli differ.",225,<>
    {rect(84,44,252,133,paper)}
    {path('M84 44L210 110.5L336 44M84 177L210 110.5L336 177',1.25,gray)}
    {path('M210 44V177',2.2,inside)}
    {[84,210,336].map(x=><g key={x}>
     {circle(x,44,4,ink)}{circle(x,177,4,ink)}
    </g>)}
    {circle(210,110.5,6,paper,inside,2.5)}
    {path('M217 110.5H244 M210 37V28',1.2)}
    {label(249,116,'Free node',ink,'start')}{label(210,22,'Bond',inside)}{label(210,211,'Prescribed boundary')}
  </>)
} satisfies PairDrawings
