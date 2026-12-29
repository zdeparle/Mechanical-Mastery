import {drawing,arrow,circle,label,path,gray,inside,motion,paper,red,type Figures} from '../Ink'

export default {
  'example-2':drawing("A phase crossing on the negative real axis",
    "In the loop plane, the given crossing at −0.25 lies on the real axis between the origin and the critical point −1. The two marks are drawn to a common scale.",186,<>
    {arrow(21,89,400,89,gray,true,1.3)}
    {arrow(325,151,325,21,gray,true,1.3)}
    {label(360,32,'Im L',gray)}{label(371,115,'Re L',gray)}
    {path('M79 83L91 95 M79 95L91 83',2.1,red)}
    {circle(265,89,5,inside,inside)}
    {label(85,72,'Critical',red)}{label(85,115,'−1',red)}
    {label(264,71,'Crossing',inside)}{label(264,115,'−0.25',inside)}
    {label(337,113,'0')}
  </>),
  'problem-1':drawing("Loop vector at gain crossover",
    "On a unit circle the loop vector is 138 degrees clockwise from the positive real direction. The negative real point −1 is marked separately.",250,<>
    {circle(175,122,95,paper,gray,1.1)}
    {arrow(23,122,369,122,gray,true,1.3)}
    {arrow(175,229,175,12,gray,true,1.3)}
    {label(215,25,'Im L',gray)}{label(345,147,'Re L',gray)}
    {path('M75 117l10 10 M75 127l10 -10',2.3,red)}
    {label(61,107,'−1',red)}
    {arrow(175,122,104.401,185.567,inside,false,2)}
    {path('M228 122A53 53 0 0 1 135.61 157.46',1.7,motion,'none','5 4')}
    {arrow(142.9,164.12,135.61,157.46,motion,true,1.6)}
    {label(210,192,'−138°',motion)}
    {label(313,79,'|L| = 1',inside)}
  </>),
} satisfies Figures
