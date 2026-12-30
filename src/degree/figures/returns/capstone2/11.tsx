import {drawing,arrow,axis,circle,label,path,rect,gray,ink,motion,wash,type PairDrawings} from '../../Ink'

export default {
  a:drawing("Fixture readings at two offsets",
    "Both offsets are measured from the same zero on the fixture. The indicated lateral changes are +5 μm at 20 mm and +17 μm at 100 mm. The arrows identify the positive sense of each reading.",212,<>
    {rect(48,95,320,37,wash,ink,3)}
    {axis(64,74,64,134)}
    {[120,344].map(x=><g key={x}>
     {circle(x,113.5,7)}
     {arrow(x,103,x,x===120?83:35,motion)}
    </g>)}
    {label(120,68,'+5 μm',motion)}{label(344,21,'+17 μm',motion)}
    {path('M64 138V163 M120 138V163 M344 138V163 M64 154H344',1.1,gray)}
    {label(64,186,'0')}{label(120,186,'20 mm')}{label(344,186,'100 mm')}
  </>)
} satisfies PairDrawings
