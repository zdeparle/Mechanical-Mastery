import {drawing, ink, paper, wash, red, gray, path, rect, circle, label, span, hatch, support, type Figures} from '../Ink'

export default {
  'example-1': drawing("A parabolic trial shape",
    "An unloaded uniform beam has a pin at the left and a roller at the right. A dashed baseline spans L. The proposed shape φ = u(1 − u) is shown above it with amplitude exaggerated and u = x/L.", 191, <>
    {support(52,118)}{support(368,118,true)}
    {path('M52 118H368',1.3,gray,'none','7 5')}
    {path('M52 118Q210 -16 368 118',2.4,red)}
    {circle(52,118,4)}{circle(368,118,4)}
    {label(210,30,'Trial φ = u(1 − u)',red)}
    {span(52,368,175,148,'L')}{label(210,101,'u = x/L')}
  </>),
  'example-2': drawing("Two candidate points on a fixed string",
    "The string has fixed ends a distance L apart. The same 20 g sensor is tried at one quarter span or at midspan. The marks indicate alternatives. The string alone has mass 0.80 kg.", 161, <>
    {hatch(27,44,13,60)}{hatch(380,44,13,60)}
    {path('M40 74H380',2)}
    {circle(125,74,5,paper,red,2)}{circle(210,74,5,paper,red,2)}
    {label(125,57,'L/4',red)}{label(210,57,'L/2',red)}
    {label(210,24,'One 20 g sensor',red)}
    {label(307,102,'0.80 kg')}
    {span(40,380,142,103,'L')}
  </>),
  'example-3': drawing("Alternative stiffness layouts",
    "Both 1.00 m beams are simply supported and have the same line mass. In the first, EI is halved in the middle half. In the second, EI is halved in the outer quarters. The altered material is outlined in red.", 225, <>
    {[76,165].map((y,i)=><g key={y}>
     {support(50,y)}{support(370,y,true)}
     {rect(50,y-14,320,14,paper,ink)}
     {(i===0?[130]:[50,290]).map(x=><g key={x}>
       {rect(x,y-14,i===0?160:80,14,wash,red)}
       {label(x+(i===0?80:40),y-27,'EI/2',red)}
     </g>)}
    </g>)}
    {path('M130 82V143 M290 82V143',1,gray,'none','4 4')}
    {label(210,207,'Span 1.00 m')}
  </>),
  'assignment': drawing("One sensor at either of two locations",
    "A cantilever extends 0.80 m from its fixed left end. One 0.120 kg sensor may be placed at half span or at the free end. The candidate locations and undeflected beam are shown.", 172, <>
    {hatch(31,30,16,91)}{rect(47,83,320,12,wash,ink)}
    {[207,367].map(x=><g key={x}>
     {rect(x-11,61,22,22,paper,red,3)}
     {circle(x,72,3,red,red)}
     {path('M'+x+' 83V95',1.1,red)}
    </g>)}
    {path('M207 58V49H367V58',1.1,gray,'none','5 5')}
    {label(286,33,'0.120 kg sensor',red)}
    {label(207,118,'Half span')}{label(367,118,'Tip')}
    {span(47,367,153,123,'0.80 m')}
  </>),
} satisfies Figures
