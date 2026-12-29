import {drawing,arrow,hatch,label,path,rect,gray,ink,inside,motion,paper,type Figures} from '../Ink'

export default {
  'example-1':drawing("A near-wall velocity profile",
    "The velocity increases from zero at the wall to 15 m/s at 3 mm. Horizontal arrows show u at several heights, scaled to the parabola specified in the problem. The derivative is left unmarked.",238,<>
    {hatch(35,190,354,16)}
    {path('M105 32V190 M105 190Q305 121 305 52V24',1.7)}
    {[.2,.4,.6,.8,1].map(v=><g key={v}>
     {arrow(105,190-138*v,105+200*(2*v-v*v),190-138*v,motion,true,1.5)}
    </g>)}
    {path('M99 52H60 M65 52V190 M62 60L65 52L68 60 M62 182L65 190L68 182',1,gray)}
    {label(36,126,'3 mm')}
    {label(203,35,'15 m/s',motion)}
    {label(319,56,'η = 1',ink,'start')}{label(319,181,'η = 0',ink,'start')}
    {label(213,228,'Wall',gray)}
  </>),
  'assignment':drawing("Where transition could occur",
    "One face is 1 m long and 0.50 m wide. A dense hatch marks the measured front 0.20 m. The dashed interval 0.30 to 0.70 m is the range of possible transition locations.",256,<>
    {rect(68,47,308,154,paper)}
    {hatch(68,47,61.6,154,8)}
    {[160.4,283.6].map(x=><g key={x}>{path(`M${x} 37V203`,1.5,inside,'none','5 4')}</g>)}
    {path('M160.4 35V25H283.6V35',1.5,inside)}
    {label(222,83,'Transition',inside)}
    {label(222,105,'range',inside)}
    {arrow(13,131,61,131,motion,true)}{label(37,116,'Air',motion)}
    {label(99,140,'0.004',gray,'middle',15)}
    <g transform="translate(400 124) rotate(-90)">{label(0,0,'Width 0.50 m')}</g>
    {path('M129.6 202V227',1,gray)}
    {[68,129.6,160.4,283.6,376].map((x,i)=><g key={i}>
      {label(x,i===1?246:222,['0','0.20','0.30','0.70','1 m'][i])}
    </g>)}
  </>),
} satisfies Figures
