import {drawing,arrow,axis,circle,hub,label,path,span,gray,ink,inside,motion,wash,type Figures} from '../Ink'

export default {
  'example-1':drawing("Start pose of a fixed-elbow transfer",
    "A link of length 0.30 m starts on the positive x-axis. A second link turns 90° left from it and extends 0.40 m. The shoulder is to rotate 45° counterclockwise. The final tool point is left unspecified.",263,<>
    {path('M111 188H231V28',13)}{path('M111 188H231V28',9,wash)}
    {hub(111,188,12)}{hub(231,188,10)}{circle(231,28,6)}
    {path('M211 188V168H231',1.2)}
    {axis(77,188,360,188)}
    {path('M162 188A51 51 0 0 0 147.06 151.94',1.8,motion,'none','5 4')}
    {arrow(154,160,147.06,151.94,motion)}
    {label(149,130,'+45°',motion)}
    {label(196,156,'90°')}
    {label(272,108,'0.40 m')}
    {span(111,231,237,206,'0.30 m')}
    {label(354,210,'+x',gray)}
  </>),
  'assignment':drawing("Transfer arc and fixed post",
    "The tool target moves from −30° to +30° relative to the ray through (0.40,0.30) m. A separate disk denotes the 0.040 m post centered at (0.112,0.384) m. The drawn arm workspace contains no assumed elbow branch.",288,<>
    {arrow(62,246,394,246,gray,true,1.3)}{arrow(62,246,62,14,gray,true,1.3)}
    {label(393,266,'x',gray)}{label(43,23,'y',gray)}
    {hub(62,246,11)}
    {path('M62 246L280.421 219.685 M62 246L148.42 43.684 M62 246L238 114',1.05,gray,'none','5 4')}
    {circle(111.28,77.04,17.6,wash,ink)}
    {circle(111.28,77.04,2.5,ink,ink)}
    {path('M94 77H32V108',1,gray)}
    {label(34,126,'Post')}
    {path('M280.42 219.685A220 220 0 0 0 148.42 43.684',2.5,motion)}
    {arrow(159,48.5,148.42,43.684,motion)}
    {circle(238,114,4.5,inside,inside)}
    {label(171,30,'+30°',motion)}
    {label(314,224,'−30°',motion)}
    {label(325,109,'(0.40, 0.30)',inside)}
    {label(330,130,'θ = 0',inside)}
    {label(184,276,'Target path · m',gray,'middle',14)}
  </>),
} satisfies Figures
