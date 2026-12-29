import {drawing,label,path,rect,span,axis,hatch,paper,ink,gray,wash,red,inside,type Figures} from '../Ink'

export default {
  'example-1':drawing('One bar under the same bending moment',
    'Two end views to the same scale show a 40 by 10 mm rectangle. On the left its horizontal width is 40 mm. On the right its depth is 40 mm. The horizontal centroidal axes are marked in both views.',254,<>
    {rect(36,108,160,40,wash,ink)}
    {rect(288,48,40,160,wash,ink)}
    {axis(18,128,214,128)}{axis(247,128,363,128)}
    {span(36,196,89,101,'40 mm')}
    {path('M33 108H16M33 148H16M24 108V148M20 116L24 108L28 116M20 140L24 148L28 140M284 48H244M284 208H244M254 48V208M250 56L254 48L258 56M250 200L254 208L258 200',1,gray)}
    <g transform="translate(254 177) rotate(-90)">{label(0,5,'40 mm')}</g>
    {label(116,180,'Depth 10 mm')}
    {label(310,240,'Width 10 mm')}
    {label(165,29,'+30 N·m in each test',red)}
  </>),
  'example-2':drawing('A channel with its opening below',
    'The two channel legs point downward. Its horizontal centroidal axis is 15 mm from the top of the web and 35 mm above the tips. Widths and wall thicknesses are illustrative.',282,<>
    {path('M48 42H316.14V222H301.24V60H62.9V222H48Z',1.8,ink,wash)}
    {axis(27,96,335,96)}{axis(182.07,18,182.07,104)}{axis(182.07,133,182.07,162)}{axis(182.07,197,182.07,231)}
    {path('M325 42H390M340 96H390M325 222H390M384 42V222M380 50L384 42L388 50M380 88L384 96L388 88M380 104L384 96L388 104M380 214L384 222L388 214',1,gray)}
    <g transform="translate(384 69) rotate(-90)">{label(0,5,'15')}</g>
    <g transform="translate(384 159) rotate(-90)">{label(0,5,'35 mm')}</g>
    {label(178,126,'Centroidal axis')}
    {label(179,185,'I = 180000 mm⁴')}
    {label(208,261,'Wall thickness illustrative',gray,'middle',15)}
  </>),
  'example-3':drawing('Opposite faces of the instrumented beam',
    'End view of a rectangular beam 30 mm wide and 20 mm deep. Two longitudinal gauges lie on opposite faces. The upper reading is −400 microstrain and the lower is +200 microstrain. Gauge thickness is enlarged.',260,<>
    {rect(77,65,183,122,wash,ink)}
    {axis(50,126,302,126)}
    {rect(134,59,69,6,paper,inside)}
    {rect(134,187,69,6,paper,inside)}
    {path('M166 59V43H215M166 193V210H215',1.2,inside)}
    {label(232,48,'−400 με',inside,'start')}{label(232,215,'+200 με',inside,'start')}
    {path('M269 65H363M269 187H363M355 65V187M351 74L355 65L359 74M351 178L355 187L359 178',1,gray)}
    <g transform="translate(355 126) rotate(-90)">{label(0,5,'20 mm')}</g>
    {span(77,260,245,223,'30 mm')}
  </>),
  'problem-2':drawing('Two bonded layers',
    'An end view shows a full-width bond between layers of equal thickness, six millimeters each. The upper material has three times the modulus of the lower. The reference for height is the lower face.',224,<>
    {hatch(70,33,222,69,11)}
    {rect(70,102,222,69,wash,ink)}
    {path('M70 102H292',2.5,inside)}
    {label(181,73,'3E')}{label(181,144,'E')}
    {path('M296 33H373M296 102H373M296 171H373M309 33V171M305 41L309 33L313 41M305 94L309 102L313 94M305 110L309 102L313 110M305 163L309 171L313 163',1,gray)}
    {label(352,73,'6 mm')}{label(352,144,'6 mm')}
    {axis(42,171,377,171)}{label(180,204,'Measure from here',gray)}
  </>)
} satisfies Figures
