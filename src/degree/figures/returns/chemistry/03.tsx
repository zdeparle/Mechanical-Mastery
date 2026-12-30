import {drawing,arrow,axis,circle,label,path,gray,ink,red,type PairDrawings} from '../../Ink'

export default {
  a:drawing("Three coplanar dipole vectors",
    "Two arrows of length 2D point 60° above and below positive x. The arrow of length 2.6D points toward negative x. Lengths share a scale.",243,<>
    {axis(195,121,385,121)}{label(395,126,'+x')}
    {arrow(195,121,253,20.541)}{arrow(195,121,253,221.459)}{arrow(195,121,44.2,121)}
    {path('M223 72.503A56 56 0 0 1 251 121A56 56 0 0 1 223 169.497',1,gray)}
    {label(286,86,'+60°')}{label(286,169,'−60°')}{label(117,110,'2.6D',red)}{label(276,32,'2D',red)}{label(276,216,'2D',red)}
  </>),
  b:drawing("Square arrangement before the change",
    "Equal arrows start at the center and point toward the four corners. The view is of the original planar arrangement before any change.",201,<>
    {path('M128 20H288V180H128Z',1,gray,'none','4 5')}
    {arrow(208,100,128,20)}{arrow(208,100,128,180)}{arrow(208,100,288,20)}{arrow(208,100,288,180)}
    {circle(208,100,4,ink)}
    {path('M213 100H305 M294 20L318 39',1,gray)}
    {label(315,106,'center',ink,'start')}{label(325,49,'corners',ink,'start')}{label(67,88,'equal')}{label(67,112,'dipoles')}
  </>)
} satisfies PairDrawings
