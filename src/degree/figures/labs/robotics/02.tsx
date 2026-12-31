import {drawing,arrow,circle,label,path,gray,ink,inside,motion,paper,wash} from '../../Ink'

export default drawing("Base axes and flange axes",
  "Two planar frames are drawn at one common reference point. The base axes are fixed. The flange axes are turned counterclockwise through a positive yaw angle θ. No offset vector is drawn.",248,<>
    {circle(210,160,70,wash,ink,1.8)}
    {circle(210,160,54,paper,gray,1.2)}
    {[11,101,191,281].map(a=><g key={a} transform={'rotate('+a+' 210 160)'}>
      {circle(272,160,4,paper,ink,1.3)}
    </g>)}
    {arrow(210,160,373,160,ink,true,1.6)}
    {arrow(210,160,210,25,ink,true,1.6)}
    {arrow(210,160,346,75,inside,true,2)}
    {arrow(210,160,136,41.6,inside,true,2)}
    {circle(210,160,6,paper,ink,1.5)}
    {circle(210,160,2,ink)}
    {path('M306 160 A96 96 0 0 0 291.4 109.1',1.8,motion,'none','6 4')}
    {path('M293 120 L291.4 109.1 L301 116',1.8,motion)}
    {label(354,139,'yaw +θ',motion,'middle',18)}
    {label(231,30,'y')}
    {label(387,166,'x')}
    {label(122,35,'y′',inside,'end',18)}
    {label(359,71,'x′',inside,'start',18)}
    {label(84,70,'flange axes',inside,'middle',17)}
    {label(337,196,'base axes',ink,'middle',17)}
  </>)
