import {drawing,label,path,circle,arrow,axis,rect,gray,red,wash,motion,ink,type PairDrawings} from '../Ink'

// A generic angular position. No time is assigned to the pictured point.
function plan(x:number,y:number,r:number){
  const px=x-.5*r,py=y-Math.sqrt(3)*.5*r
  return <>
    {circle(x,y,r,wash)}
    {path('M'+x+' '+y+'H'+(x+r+8)+' M'+x+' '+y+'L'+px+' '+py,1.25)}
    {path('M'+(x+r)+' '+(y-6)+'v12',3)}
    {path('M'+(x+25)+' '+y+'a25 25 0 0 0 -37.5 -21.6506351',1.5,red)}
    {circle(x,y,2.6,ink)}
    {circle(px,py,5,red)}
    {label(x+21,y-31,'θ',red)}
  </>
}

export default {
  a:drawing('The drum seen from above','A level view shows the probe on the rim, a radius of 0.240 m and the angle from the fixed mark. The position is illustrative.',214,<>
    {plan(153,106,92)}
    {path('M107 26.326L90 19H70 M251 106H272 M153 106L199 185.674',1,gray)}
    {path('M190.5 179L199 185.674L197.7 175Z',1,ink,ink)}
    {label(63,25,'probe',red,'end')}
    {label(280,112,'fixed mark',ink,'start')}
    {label(101,159,'0.240 m',ink,'start')}
  </>),
  b:drawing('A scan at changing height','The plan shows the radius and angular coordinate. A separate side view marks the probe’s downward motion at 0.400 m/s. Neither view marks a particular time.',223,<>
    {plan(94,97,76)}
    {label(93,141,'0.240 m')}
    {path('M172 97H187V173L161 194H143',1,gray)}
    {label(135,199,'fixed mark',ink,'end')}
    {rect(210,31,152,128,wash)}
    {axis(286,17,286,171)}
    {path('M210 40H362 M210 150H362',1,gray)}
    {circle(248,66,5,red)}
    {arrow(248,75,248,132,motion,true)}
    {label(370,71,'probe',red,'start')}
    {path('M253 66H363',1,gray)}
    {label(248,199,'0.400 m/s',motion)}
  </>)
} satisfies PairDrawings
