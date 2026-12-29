import {drawing,label,path,circle,span,axis,hatch,paper,ink,gray,wash,type Figures} from '../Ink'

export default {
  'example-3':drawing('An offset bore through a uniform disk',
    'Plan view looking down the original z-axis through O. The parent disk has radius 100 mm. The 25 mm radius bore lies at x = 50 mm, y = 0. Both outlines share the same scale.',303,<>
    {circle(162,144,120,wash)}
    {circle(222,144,30,paper)}
    {axis(21,144,375,144)}{axis(162,12,162,270)}
    {label(194,20,'y',gray)}{label(389,149,'x',gray)}
    {path('M162 144L77.147 59.147M222 144L243.213 122.787L306 60H366',1.2)}
    {circle(162,144,3,ink,ink)}{circle(222,144,3,ink,ink)}
    {label(146,167,'O')}
    {label(136,70,'100 mm')}
    {label(336,49,'25 mm')}
    {span(162,222,220,158,'50 mm')}
    {label(208,291,'Original axis through O',gray)}
  </>),
  assignment:drawing('Rotor section through the spin axis',
    'The xz section shows the two cut walls and central bore. Radius runs from 50 to 80 mm, with height 240 mm. The x-axis is at the lower end and the z-axis along the bore.',374,<>
    {hatch(106,34,33,264,9)}
    {hatch(249,34,33,264,9)}
    {axis(194,10,194,354)}{axis(62,298,381,298)}
    {label(210,24,'z',gray)}{label(395,303,'x',gray)}
    {path('M291 34H369M355 34V298M352 44L355 34L358 44M352 288L355 298L358 288',1,gray)}
    {label(355,173,'240 mm')}
    {span(139,194,334,304,'50 mm')}
    {span(194,282,357,304,'80 mm')}
    {label(194,103,'Bore',gray,'middle',15)}
  </>)
} satisfies Figures
