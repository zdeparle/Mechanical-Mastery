import {drawing,label,path,rect,span,arrow,hatch,ink,gray,wash,red,inside,paper,type Figures} from '../Ink'

export default {
  'problem-2':drawing('Depth from the treated face',
    'A boundary at x = 0 holds the surface concentration fixed. Depth increases into the material to the right. The desired depth corresponds to η = 0.75 after 6400 s. Its position in this section is schematic.',200,<>
    {rect(103,51,286,85,wash,gray)}
    {path('M103 43V147',3,inside)}
    {path('M384 51H401V136H384Z',1,paper,paper)}
    {path('M389 51L381 73L395 90L383 108L389 136',1.5,gray)}
    {path('M244 41V148',1.5,ink,'none','4 4')}
    {label(103,25,'Treated face',inside)}{label(244,25,'η = 0.75')}
    {arrow(43,75,95,75,gray,true)}{arrow(43,94,95,94,gray,true)}{arrow(43,113,95,113,gray,true)}
    {label(103,169,'0')}{label(244,169,'x')}
    {arrow(116,164,230,164,ink,true)}
    {label(322,99,'6400 s')}
  </>),
  'example-1':drawing('Two fixed boundary concentrations',
    'In a section normal to the wall the positive x-axis points right. The left face at x = 0 has concentration 80 mol/m³. The right face at x = 2.0 mm has concentration 20 mol/m³. No flux arrow is shown.',231,<>
    {hatch(142,56,132,122,11)}
    {path('M142 56V178M274 56V178',3,inside)}
    {span(142,274,39,53,'2.0 mm')}
    {label(74,113,'80',inside)}{label(74,137,'mol/m³')}
    {label(343,113,'20',inside)}{label(343,137,'mol/m³')}
    {arrow(142,201,370,201,gray,true,1.35)}
    {path('M142 185V208',1,gray)}{label(129,206,'0')}{label(387,206,'x',gray)}
  </>),
  assignment:drawing('The target and the sealed back face',
    'One side of the plate sees a maintained 1.00% mass concentration. A dashed line marks the target at 0.500 mm from that face. The impermeable back is 0.700 mm from the exposed face. Only the initial bulk concentration is shown.',261,<>
    {rect(91,78,266,118,wash)}
    {hatch(357,78,12,118)}
    {path('M91 78V196',3,red)}
    {path('M281 78V196',2,inside,'none','6 4')}
    {span(91,281,56,72,'0.500 mm')}{span(91,357,239,202,'0.700 mm')}
    {label(47,143,'1.00%',red)}
    {label(185,123,'Initially')}
    {label(185,148,'0.20%')}
    {label(316,141,'Target',inside,'middle',15)}
    {label(350,30,'Sealed',ink)}
    {path('M363 44V71',1,ink)}
  </>)
} satisfies Figures
