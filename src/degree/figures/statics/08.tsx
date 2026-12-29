import {drawing,label,path,rect,circle,span,axis,arrow,hatch,support,ink,gray,wash,red,type Figures} from '../Ink'

export default {
  'example-1':drawing('Forces on the clamp lever',
    'The lever pivots at O. The hand pushes down 120 mm left of the pin and the workpiece pushes down on the lever 20 mm to the right. The force arrows act on the same body.',217,<>
    {path('M38 91H254L279 85H337V104H286L254 110H38Q26 100 38 91Z',1.75,ink,wash)}
    {support(282,98)}{label(260,133,'O')}
    {rect(38,92,78,17,wash,ink,6)}
    {path('M45 96l5 9M56 96l5 9M67 96l5 9M78 96l5 9M89 96l5 9M100 96l5 9',1,gray)}
    {arrow(42,39,42,90)}{label(47,26,'70 N',red)}
    {arrow(322,39,322,83)}{label(322,26,'Workpiece',red)}
    {span(42,282,169,138,'120 mm')}
    {path('M282 169H322V113M290 166L282 169L290 172M314 166L322 169L314 172',1,gray)}
    {path('M42 116V138M322 169H338',1,gray)}
    {label(346,174,'20 mm',ink,'start',15)}
  </>),
  'example-2':drawing('Pin, strut and shelf',
    'The shelf extends 1.20 meters right from O. An inclined pin-connected member runs from the tip down to the wall 0.90 meter below O. The 500 N load acts downward 0.720 meter from O.',319,<>
    {hatch(73,55,15,234)}
    {path('M99 267L351 78',9,ink)}{path('M99 267L351 78',5,wash)}
    {rect(90,71,270,14,wash,ink,4)}
    {path('M88 65L101 71V85L88 91ZM88 254L101 260V274L88 280Z',1.4,ink,wash)}
    {circle(99,78,6)}{circle(351,78,6)}{circle(99,267,6)}
    {arrow(250.2,23,250.2,70)}{label(266,30,'500 N',red,'start')}
    {label(103,56,'O')}
    {path('M67 78H32M67 267H32M42 78V267M37 88L42 78L47 88M37 257L42 267L47 257',1,gray)}
    <g transform="translate(42 172) rotate(-90)">{label(0,5,'0.90 m')}</g>
    {span(99,250.2,128,91,'0.720 m')}
    {span(99,351,307,278,'1.20 m')}
    {path('M351 90V278',1,gray)}
  </>),
  'example-3':drawing('The knee of a toggle press',
    'A fixed pin and a guided punch share a vertical centerline. Two 100 mm links meet halfway up at a pin offset x to the right. An actuator pushes the knee to the left with 168 N. One illustrative pose is shown.',346,<>
    {axis(139,15,139,302)}
    {hatch(95,17,88,14)}{rect(111,31,56,15)}
    {rect(121,46,36,54,wash,ink,2)}
    {hatch(108,50,13,46)}{hatch(157,50,13,46)}
    {path('M139 78L213 176L139 274',15,ink)}{path('M139 78L213 176L139 274',11,wash)}
    {support(139,274)}{circle(139,78,6)}{circle(213,176,7)}
    {arrow(361,176,222,176)}{label(293,161,'168 N',red)}
    {label(89,78,'Punch',ink,'end')}
    {path('M139 168H213M139 163V173M213 163V168',1,gray)}
    {label(176,157,'x')}
    <g transform="translate(196 110) rotate(52.94)">{label(0,0,'100 mm')}</g>
    <g transform="translate(196 244) rotate(-52.94)">{label(0,0,'100 mm')}</g>
    {label(139,326,'Fixed pin')}{label(380,326,'One pose',gray,'end',15)}
  </>)
} satisfies Figures
