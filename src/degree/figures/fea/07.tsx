import {drawing,arrow,axis,coil,label,path,rect,span,gray,inside,paper,red,wash,type Figures} from '../Ink'

export default {
  'example-2':drawing("Upper-right quarter of a loaded plate",
    "The full plate is 100 mm high. Uniform outward traction of 12 MPa acts at each end. Horizontal and vertical centerlines bound the quarter shaded in the upper right. Thickness remains 4 mm.",242,<>
    {rect(97,48,226,150,paper)}
    {rect(210,48,113,75,wash,inside)}
    {axis(85,123,335,123)}{axis(210,30,210,215)}
    {[63,93,123,153,183].map(y=><g key={y}>
     {arrow(97,y,44,y,red,false,1.6)}{arrow(323,y,376,y,red,false,1.6)}
    </g>)}
    {label(63,32,'12 MPa',red)}{label(352,32,'12 MPa',red)}
    {label(266,90,'Modeled',inside)}
    {path('M40 48H90 M40 198H90 M40 48V198 M37 56L40 48L43 56 M37 190L40 198L43 190',1,gray)}
    <g transform="translate(25 123) rotate(-90)">{label(0,0,'100 mm')}</g>
    {label(210,228,'Thickness 4 mm')}
  </>),
  'example-3':drawing("Spring spanning the z faces",
    "A block extends 100 mm in z between two transverse faces of area 400 mm². A spring connects those same faces and permits relative motion in the other directions. It resists tension and compression.",226,<>
    {rect(78,103,264,61)}
    {rect(69,84,9,97,paper)}{rect(342,84,9,97,paper)}
    {path('M73 85V50H107 M347 85V50H313',2)}
    {coil(107,50,313,9)}
    {label(210,23,'600,000 N/mm')}
    {label(210,139,'Area of z face 400 mm²')}
    {arrow(366,133,406,133,gray,true,1.3)}{label(387,118,'+z',gray)}
    {span(78,342,211,182,'100 mm')}
    {label(210,87,'Only the z restraint shown',gray,'middle',14)}
  </>),
} satisfies Figures
