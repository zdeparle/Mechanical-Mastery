import {drawing,label,path,circle,axis,arrow,paper,ink,gray,wash,motion,inside,type Figures} from '../Ink'

export default {
  'example-1':drawing('Changes at two sleeve surfaces',
    'End view of the sleeve before the change. The outer radius is 10 mm and the bore radius is 6 mm. An arrow outside the sleeve points radially outward for +0.03 mm. Inside the bore an arrow points inward for −0.02 mm. Changes are exaggerated.',301,<>
    {circle(151,143,110,wash)}{circle(151,143,66,paper)}
    {axis(20,143,268,143)}{axis(151,17,151,263)}
    {path('M151 143L73.218 65.218M151 143L104.331 189.669',1.3)}
    {circle(151,143,3,ink)}
    {label(121,79,'10')}{label(114,163,'6')}
    {arrow(246.263,88,299.957,57,motion)}
    {arrow(217,143,172,143,motion)}
    {label(321,40,'+0.03 mm',motion)}
    {path('M192 150V175H286',1.2,motion)}
    {label(299,181,'−0.02 mm',motion,'start')}
    {label(151,283,'Radii in mm',gray)}
  </>),
  'problem-4':drawing('Motion through a changing field',
    'The probe velocity points up and left, (−0.4, 0.3) m/s. The pressure gradient points down and right, (30, −10) Pa/m. Arrows use different scales. At a fixed location pressure rises by 12 Pa per second.',258,<>
    {axis(22,120,389,120)}{axis(195,17,195,198)}
    {arrow(195,120,75,30,motion)}
    {arrow(195,120,354,173,inside,true)}
    {circle(195,120,3,ink,ink)}
    {label(84,95,'Velocity',motion)}
    {label(283,191,'Gradient',inside)}
    {label(402,124,'x',gray)}{label(212,26,'y',gray)}
    {label(210,227,'Fixed probe  +12 Pa/s')}
    {label(210,248,'Separate arrow scales',gray,'middle',14)}
  </>)
} satisfies Figures
