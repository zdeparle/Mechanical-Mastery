import {drawing, ink, paper, wash, red, gray, path, rect, circle, label, axis, span, hub, type Figures} from '../Ink'

export default {
  'problem-3': drawing("Two symmetric mass settings",
    "Two identical rotors are shown at the same scale. In the first setting the two equal point masses lie at opposite ends of a diameter at radius R. In the second each mass lies at radius R/2, again opposite its partner.", 198, <>
    {circle(103,105,75,paper,gray,1)}{circle(317,105,75,paper,gray,1)}
    {path('M28 105H178 M242 105H392',3.5)}
    {axis(103,18,103,190)}{axis(317,18,317,190)}{hub(103,105,10)}{hub(317,105,10)}
    {circle(28,105,8,red,red)}{circle(178,105,8,red,red)}
    {circle(279.5,105,8,red,red)}{circle(354.5,105,8,red,red)}
    {span(103,178,72,92,'R')}{span(317,354.5,72,92,'R/2')}
    {label(103,153,'First',gray)}{label(317,153,'Second',gray)}
  </>),
  'assignment': drawing("A circular cut and two trim sites",
    "The disk has radius 0.20 m. A hole of radius 0.050 m has center 0.120 m to the right of the original spin axis O. Two possible trim sites are at −0.150 and +0.150 m on a light support across the disk.", 284, <>
    {circle(183,130,108,wash)}{circle(247.8,130,27,paper,red,1.9)}
    {rect(95,126,176,8,paper,gray,3)}
    {axis(183,11,183,245)}{axis(16,130,400,130)}
    {path('M247.8 91V167',1,gray,'none','5 4')}
    {circle(183,130,5)}{circle(247.8,130,2.6,red,red)}
    {circle(102,130,5.5,paper,ink,2)}{circle(264,130,5.5,paper,ink,2)}
    {label(166,151,'O')}
    {path('M102 137L62 172H16 M264 137L308 172H399',1,gray)}
    {label(47,194,'−0.150 m')}{label(354,194,'+0.150 m')}
    {path('M183 130L118.2 43.6 M122 54L118.2 43.6L127 50',1.1)}
    {label(180,73,'0.20 m')}
    {path('M247.8 130L264 108.4L309 70H400',1.2,red)}
    {path('M255 114L264 108.4L261 119Z',1,red,red)}
    {label(352,58,'0.050 m',red)}
    {span(183,247.8,267,241,'0.120 m')}
    {path('M247.8 164V240',1,gray)}
  </>),
} satisfies Figures
