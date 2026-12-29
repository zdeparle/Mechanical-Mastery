import {drawing,arrow,axis,circle,hub,label,path,rect,span,gray,ink,inside,motion,paper,wash,type Figures} from '../Ink'

export default {
  'example-1':drawing("Requested velocity at a bent arm",
    "The first link extends 0.40 m rightward. The second extends 0.30 m upward. At the tip a dashed velocity vector points up and right with components 0.06 and 0.08 m/s. Joint rates are unknown.",279,<>
    {path('M77 208H225V97',15)}{path('M77 208H225V97',11,wash)}
    {hub(77,208,13)}{hub(225,208,11)}
    {circle(225,97,5,paper)}
    {path('M202 208V185H225',1.25,gray)}
    {arrow(225,97,279,25,motion)}
    {path('M225 97H279V25',1.15,motion,'none','4 4')}
    {label(265,119,'+0.06',motion)}{label(292,66,'+0.08',motion,'start')}
    {label(321,147,'Velocity in m/s',gray,'middle',15)}
    {label(181,151,'0.30 m')}
    {span(77,225,265,225,'0.40 m')}
    {arrow(46,164,97,164,gray,true,1.25)}{arrow(46,164,46,113,gray,true,1.25)}
    {label(109,169,'x',gray)}{label(46,103,'y',gray)}
  </>),
  'example-3':drawing("A vertical request at full extension",
    "The shoulder and elbow lie on a horizontal line, with collinear links of 0.400 and 0.300 m. At the rightmost tip a dashed arrow indicates an upward velocity request of 0.140 m/s. No motion solution is shown.",224,<>
    {rect(33,114,192,18,wash,ink,9)}
    {rect(213,114,144,18,wash,ink,9)}
    {axis(20,123,391,123)}
    {hub(42,123,13)}{hub(222,123,11)}{circle(357,123,5)}
    {label(44,96,'Base')}{label(222,96,'Elbow')}
    {arrow(357,117,357,20,motion)}
    {label(339,52,'0.140 m/s',motion,'end')}
    {label(382,146,'+x',gray)}
    {span(42,222,184,143,'0.400 m')}{span(222,357,184,143,'0.300 m')}
  </>),
  'assignment':drawing("Four elbow settings at a fixed shoulder",
    "Four superposed poses share the same 0.40 m horizontal first link. The 0.30 m second link rises at 90, 30, 10 or 5 degrees. The requested velocity is horizontal and points right at every tip.",254,<>
    {path('M40 179H208',13)}{path('M40 179H208',9,wash)}
    {axis(23,179,388,179)}
    {[90,30,10,5].map(a=>{
     const t=a*Math.PI/180,x=208+126*Math.cos(t),y=179-126*Math.sin(t)
     return <g key={a}>
      {path(`M208 179L${x} ${y}`,2.5,inside)}
      {circle(x,y,3,paper,inside)}
     </g>
    })}
    {hub(40,179,11)}{hub(208,179,9)}
    {label(208,36,'90°',inside)}{label(319,102,'30°',inside)}
    {path('M334 156L353 134H361 M336 168L354 198H362',1,inside)}
    {label(382,140,'10°',inside)}{label(382,204,'5°',inside)}
    {arrow(48,81,143,81,motion)}
    {label(99,66,'0.060 m/s',motion)}
    {label(99,105,'At every tip',gray,'middle',14)}
    {span(40,208,223,195,'0.40 m')}
    {label(312,227,'b = 0.30 m')}
  </>),
} satisfies Figures
