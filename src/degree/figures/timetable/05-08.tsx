import {drawing,ink,paper,wash,gray,inside,path,circle,label,axis,arrow} from '../Ink'

export default drawing('Shear around a cylindrical surface',
  'End view of a cylindrical contact at 50 mm radius. The arrows indicate uniform shear of 100 Pa along the circumference. The film acts over 0.020 m² of lateral area.',246,<>
    {circle(151,117,84,wash)}
    {circle(151,117,76,paper)}
    {axis(46,117,255,117)}
    {axis(151,14,151,219)}
    {circle(151,117,3,ink)}
    {arrow(151,117,227,117,ink,false,1.3)}
    {label(187,103,'50 mm')}
    {arrow(151,41,209,41,inside)}
    {arrow(227,117,227,175,inside)}
    {arrow(151,193,93,193,inside)}
    {arrow(75,117,75,59,inside)}
    {path('M219 73 L260 47 H281',1.2,gray)}
    {label(290,52,'Oil film',ink,'start')}
    {label(310,101,'100 Pa',inside)}
    {label(326,164,'0.020 m²',ink)}
    {label(326,189,'Lateral area')}
    {label(151,233,'End view')}
  </>)
