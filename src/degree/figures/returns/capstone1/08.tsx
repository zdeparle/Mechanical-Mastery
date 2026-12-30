import {drawing,arrow,axis,circle,label,path,rect,gray,ink,motion,paper,wash,type PairDrawings} from '../../Ink'

export default {
  a:drawing("Two probe stations on the carriage",
    "The carriage is shown from above at its reference position. Both probes measure along X at equal and opposite transverse offsets +b and −b from the center.",222,<>
    {rect(156,21,183,180,wash,ink,9)}
    {axis(137,111,373,111)}{axis(246,10,246,212)}
    {[52,170].map(y=><g key={y}>
      {rect(36,y-13,69,26,paper,ink,3)}
      {path(`M105 ${y-5}H138V${y+5}H105Z`,1.5,ink,wash)}
      {path(`M138 ${y}H156`,2)}
      {axis(164,y,372,y)}
      {circle(156,y,3,ink)}
    </g>)}
    {circle(246,111,4,ink)}{label(257,100,'Center',ink,'start')}
    {path('M364 52V170 M359 52H369 M359 111H369 M359 170H369',1,gray)}
    {label(380,58,'+b',ink,'start')}{label(380,176,'−b',ink,'start')}
    {arrow(38,111,106,111,ink,false,1.4)}{label(122,117,'X')}
  </>),
  b:drawing("Scale reference and optical center",
    "In plan, +X runs right and +Y up. The optical center is 160 mm above the scale reference. The scale reports +9 μm in X and the carriage yaws +50 μrad counterclockwise.",240,<>
    {rect(118,21,73,198,wash,ink,10)}
    {axis(154,9,154,229)}
    {circle(154,51,17,paper)}{circle(154,51,6,wash)}
    {path('M176 51H229 M116 51H69V187H115 M66 59L69 51L72 59 M66 179L69 187L72 179',1,gray)}
    <g transform="translate(50 119) rotate(-90)">{label(0,0,'160 mm')}</g>
    {circle(154,187,4,ink)}
    {arrow(160,187,283,187,motion)}
    {label(291,193,'+9 μm',motion,'start')}
    {label(236,56,'Optical center',ink,'start')}{label(266,220,'Scale reference')}
    {path('M197 188A43 43 0 0 0 155 144',2,motion,'none','6 4')}
    {path('M164 140L154 144L164 148Z',1,motion,motion)}
    {label(213,144,'+50 μrad',motion,'start')}
    {arrow(337,122,390,122,ink,false,1.3)}{arrow(337,122,337,79,ink,false,1.3)}
    {label(397,128,'X',ink,'start')}{label(320,88,'Y')}
  </>)
} satisfies PairDrawings
