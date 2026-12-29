import {drawing,label,path,rect,circle,span,axis,arrow,ink,gray,wash,motion,inside,type Figures} from '../Ink'

export default {
  'example-1':drawing('Two gauge readings on one coupon',
    'The original gauge marks are 100 mm apart on a strip 20 mm wide. Tension acts along the gauge length. The recorded length change is +0.0700 mm and the width change is −0.00420 mm. The outline is undeformed.',241,<>
    {rect(53,91,316,56,wash,ink,2)}
    {path('M71 87V151M351 87V151',2,inside)}
    {axis(53,119,369,119)}
    {arrow(52,119,17,119)}{arrow(370,119,405,119)}
    {span(71,351,51,83,'100 mm')}
    {path('M265 91V147M261 100L265 91L269 100M261 138L265 147L269 138',1,gray)}
    {label(254,124,'20 mm',ink,'end')}
    {label(212,186,'Length  +0.0700 mm',inside)}
    {label(212,214,'Width  −0.00420 mm',inside)}
  </>),
  'example-2':drawing('The displacement at each corner',
    'An initially square patch has sides parallel to x and y. The two top corners shift right and the two right corners shift down. Horizontal movement at the top is twice the downward movement at the right. The displacements are enlarged by a factor of 100.',292,<>
    {path('M102 55H282V235H102Z',1.5,gray,'none','6 4')}
    {path('M102 235L138 55L318 73L282 253Z',1.8,ink,'none')}
    {arrow(102,55,138,55,motion)}{arrow(282,55,318,55,motion)}
    {arrow(318,55,318,73,motion)}{arrow(282,235,282,253,motion)}
    {circle(102,235,3,ink)}
    {arrow(102,235,102,27,gray,true,1.2)}
    {arrow(102,235,364,235,gray,true,1.2)}
    {label(379,240,'x',gray)}{label(86,30,'y',gray)}
    {label(130,30,'u',motion)}{label(337,73,'v',motion)}
    {label(204,152,'Original',gray)}
    {path('M216 135L236 111V56',1,gray)}
    {label(207,281,'Displacements ×100',motion)}
  </>)
} satisfies Figures
