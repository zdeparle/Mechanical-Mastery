import {drawing,arrow,axis,circle,label,path,rect,span,gray,ink,motion,wash,type PairDrawings} from '../../Ink'

export default {
  b:drawing("Differential drive in plan view",
    "In plan, forward is up the page. The wheel paths are 0.60 m apart. The midpoint moves forward at +0.24 m/s and the base yaws counterclockwise at +1.10 rad/s.",235,<>
    {rect(131,76,158,94,wash,ink,12)}
    {axis(78,123,340,123)}
    {[102,318].map(x=><g key={x}>
     {rect(x-13,88,26,70,wash,ink,5)}
     {[98,110,122,134,146].map(y=><g key={y}>{path(`M${x-11} ${y}h22`,1.1,gray)}</g>)}
    </g>)}
    {path('M116 120H131V126H116 M289 120H304V126H289',1,ink,wash)}
    {circle(210,123,4,ink)}
    {arrow(210,118,210,36,motion)}
    {label(226,39,'+0.24 m/s',motion,'start')}
    {path('M166 122A44 44 0 0 0 233 160',1.9,motion,'none','6 4')}
    {path('M240 155L233 165L228 157Z',1,motion,motion)}
    {label(35,33,'+1.10 rad/s',motion,'start')}
    {path('M80 41L162 116',1.2,gray)}
    {label(73,129,'Left',ink,'end')}{label(345,129,'Right',ink,'start')}
    {span(102,318,213,166,'0.60 m')}
  </>)
} satisfies PairDrawings
