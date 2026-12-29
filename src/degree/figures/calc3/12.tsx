import {drawing,label,path,circle,axis,arrow,paper,ink,gray,wash,red,inside,type Figures} from '../Ink'

export default {
  'example-2':drawing('The parametrized ellipse',
    'The ellipse has semiaxes a along x and b along y, with an illustrative aspect ratio. The parameter starts at (a, 0) and increases counterclockwise. The path closes in one turn.',260,<>
    {axis(25,122,388,122)}{axis(202,19,202,219)}
    <ellipse cx="202" cy="122" rx="139" ry="77" fill="none" stroke={inside} strokeWidth="2.15"/>
    {path('M258.4 46.75L247.39 49.22L256.79 55.72',1.8,inside)}
    {circle(341,122,4,red,red)}
    {label(335,100,'t = 0',red,'start')}{label(351,148,'a')}
    {label(183,33,'b')}{label(398,127,'x',gray)}{label(220,26,'y',gray)}
    {label(202,244,'a, b > 0  ·  NTS',gray)}
  </>),
  'problem-2':drawing('A clockwise boundary',
    'Rectangle from x = 0 to 3 and y = 0 to 2. Four arrowheads mark the given clockwise traversal. No field arrows are shown.',266,<>
    {path('M77 220V52H329V220Z',2.1,inside,wash)}
    {arrow(77,165,77,121,inside,true)}
    {arrow(172,52,222,52,inside,true)}
    {arrow(329,110,329,154,inside,true)}
    {arrow(243,220,195,220,inside,true)}
    {axis(42,220,382,220)}{axis(77,248,77,15)}
    {label(55,57,'2')}{label(329,245,'3')}{label(58,243,'O')}
    {label(394,226,'x',gray)}{label(57,26,'y',gray)}
  </>),
  assignment:drawing('The accessible region around a mask',
    'An elliptical outer boundary with semiaxes 3 m and 2 m surrounds a centered circular exclusion of radius 0.50 m. The shaded area is accessible. Which way to traverse each curve is left open.',285,<>
    <ellipse cx="203" cy="135" rx="156" ry="104" fill={wash} stroke={ink} strokeWidth="1.9"/>
    {circle(203,135,26,paper,inside,1.8)}
    {axis(29,135,388,135)}{axis(203,8,203,255)}
    {label(401,141,'x',gray)}{label(221,24,'y',gray)}
    {label(185,24,'2')}{label(373,160,'3')}
    {path('M221.385 153.385L298 230H365',1.3,inside)}
    {label(339,254,'r = 0.50 m',inside)}
    {label(203,276,'Coordinates in m',gray)}
  </>)
} satisfies Figures
