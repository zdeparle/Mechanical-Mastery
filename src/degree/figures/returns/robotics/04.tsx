import {drawing,arrow,circle,label,path,span,gray,ink,wash,type PairDrawings} from '../../Ink'

export default {
  a:drawing("Tool offset at home",
    "At home the shoulder, elbow and wrist lie on base X and tool X points right. The prescribed turns are +30° at the shoulder and +60° relative at the elbow. From the wrist the probe is 18 mm along tool X and 7 mm along tool Y.",227,<>
    {path('M40 125H228',14)}{path('M40 125H228',10,wash)}
    {circle(40,125,10)}{circle(138,125,10)}{circle(228,125,7)}
    {path('M40 111V91 M138 111V91',1.2,gray)}
    {label(44,82,'+30°')}{label(138,82,'+60°')}
    {label(50,165,'Shoulder')}{label(138,165,'Elbow')}{label(228,165,'Wrist')}
    {arrow(236,125,386,125,ink,false,1.4)}{arrow(228,117,228,23,ink,false,1.4)}
    {label(385,148,'X')}{label(208,32,'Y')}
    {path('M240 120L336 83',2.8)}
    {circle(336,83,5,ink)}
    {path('M336 91V125 M326 83H331 M336 83H361V125 M358 90L361 83L364 90 M358 118L361 125L364 118',1.1,gray)}
    {label(386,108,'7 mm')}
    {span(228,336,55,77,'18 mm')}
    {label(210,210,'Tool axes at home',gray)}
  </>)
} satisfies PairDrawings
