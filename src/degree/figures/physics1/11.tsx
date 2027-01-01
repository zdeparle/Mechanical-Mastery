import {guide} from '../Plane'
import {paper,green,rect,drawing,label,path,circle,span,axis,arrow,ink,gray,wash,red,motion,type Figures} from '../Ink'

export const model={edition:'450f90f69a5d', ...drawing('Center distances at the two turning points',
  'A satellite follows an ellipse with the spherical body centered on the right focus O. The nearest distance p and farthest distance q are measured from O along opposite directions, including the radius of the body.',220,<>
  <ellipse cx="210" cy="110" rx="146" ry="91.25" stroke={ink} strokeWidth="1.9" fill="none"/>
  {circle(210+Math.sqrt(146**2-91.25**2),110,12,wash,ink)}
  {circle(323.971,110,2.6,ink)}{axis(18,110,402,110)}
  {arrow(323.971,110,64,110,red,false,1.5)}{arrow(323.971,110,356,110,green,false,1.5)}
  {circle(64,110,4,paper,ink)}{circle(356,110,4,paper,ink)}
  {label(209,98,'q',red)}{label(337,93,'p',green)}{label(324,143,'O')}
</>)}

export default {
  assignment:drawing('Tangential speed at the initial position',
    'The probe is 2400 km from the moon’s center and starts tangent to a circle there. The moon has radius 1500 km. The dashed circle shows the minimum permitted altitude 120 km above the surface. The subsequent orbit is left open.',240,<>
    {circle(146,112,90,wash,ink,1.8)}
    {path('M48.8 112A97.2 97.2 0 1 0 243.2 112A97.2 97.2 0 1 0 48.8 112',1.6,red,'none','5 4')}
    {circle(146,112,3.3,ink)}{arrow(146,112,82.36,48.36,ink,false,1.5)}
    {label(156,69,'1500 km')}{path('M146 112H290',1.5)}
    {rect(279,101,11,11,paper,gray)}
    {circle(290,112,4,ink)}{arrow(290,106,290,31,motion)}{label(305,58,'speed',motion,'start')}
    {span(146,290,224,134,'2400 km')}{guide('M146 114V134M290 115V134')}
    {path('M226 167L278 179H294',1.2,red)}{label(300,184,'120 km',red,'start')}
  </>),
  'example-3':drawing('Equal masses in circular motion',
    'Two equal masses, each M, lie at opposite ends of a diameter. Their separation is d. Opposing tangent arrows give one possible orientation of motion about their common center.',322,<>
    {circle(210,149,115,'none',gray,1)}
    {axis(78,149,341,149)}{axis(210,118,210,169)}
    {circle(210,149,3,ink)}{label(210,193,'Center')}
    {circle(95,149,15,wash)}{circle(325,149,15,wash)}
    {label(57,154,'M')}{label(362,154,'M')}
    {arrow(95,131,95,56,motion)}{arrow(325,166,325,241,motion)}
    {path('M95 173V255',1,gray)}
    {span(95,325,302,254,'d')}
  </>),
  'example-4':drawing('Two speed readings at the same point',
    'The probe is 3200 km from the center of a planet of radius 1800 km. Its outward velocity component is 600 m/s along the radius. A second component of 1000 m/s points perpendicular to the radius. The orbit has not been drawn.',316,<>
    {circle(136,167,99,wash)}
    {axis(19,167,401,167)}
    {circle(136,167,3,ink)}
    {path('M136 167L66 97M70 108L66 97L77 101',1.25,gray)}
    {label(99,63,'1800 km')}
    {circle(312,167,6,red,red)}
    {arrow(319,167,384,167,motion)}
    {arrow(312,160,312,47,motion)}
    {path('M325 166V154H313',1.2,gray)}
    {label(352,193,'600 m/s',motion)}
    {label(312,29,'1000 m/s',motion)}
    {label(297,201,'Probe',ink,'end')}
    {path('M312 215V279M136 177V279',1,gray)}
    {span(136,312,300,279,'3200 km')}
  </>),
  'problem-4':drawing('Orbits around the same body',
    'The center of the gravitating body is the focus F. A circle of radius r is compared with an ellipse with near and far distances 2r and 6r from that same focus. The two paths use the same length scale.',349,<>
    <ellipse cx={210} cy={155} rx={157} ry={157*Math.sqrt(.75)} stroke={ink} strokeWidth={1.9} fill="none"/>
    {circle(131.5,155,39.25,'none',motion,2)}
    {axis(30,155,388,155)}
    {circle(131.5,155,5,wash)}
    {label(119,177,'F')}
    {path('M131.5 149V116M128 124L131.5 116L135 124',1,gray)}
    {label(145,141,'r',motion)}
    {path('M53 160V311M131.5 210V311M367 160V311',1,gray,'none','4 4')}
    {span(53,131.5,330,308,'2r')}{span(131.5,367,330,308,'6r')}
  </>)
} satisfies Figures
