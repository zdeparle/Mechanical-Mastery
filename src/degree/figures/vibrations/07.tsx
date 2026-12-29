import {drawing, red, gray, path, label, arrow, type Figures} from '../Ink'

export default {
  'example-2': drawing("Force removed at a quarter period",
    "An initially resting oscillator receives 12 N at time zero. The force is held through a quarter of the undamped natural period T and is then removed. The lower axis extends to T.", 180, <>
    {arrow(27,126,396,126,gray,true,1.5)}{arrow(84,141,84,15,gray,true,1.5)}
    {path('M29 126H84V44H154V126H364',2.4,red)}
    {path('M154 126V137M224 126V137M294 126V137M364 126V137',1.4,gray)}
    {label(68,50,'12 N',red,'end')}
    {label(85,157,'0')}{label(154,157,'T/4')}{label(224,157,'T/2')}{label(364,157,'T')}
    {label(255,62,'Release',red)}
    {path('M210 58H160',1,gray)}
  </>),
  'example-3': drawing("A half-sine pulse of finite duration",
    "At t = 0 the applied force starts at zero. It follows 20 sin(20t) N for a single positive half-wave ending at π/20 s, then remains zero. A separate ideal impulse is not drawn.", 187, <>
    {arrow(54,137,397,137,gray,true,1.4)}{arrow(54,137,54,12,gray,true,1.4)}
    {path(Array.from({length:81},(_,i)=>(i?'L':'M')+(54+3*i)+' '+(137-100*Math.sin(Math.PI*i/80))).join('')+'H383',2.4,red)}
    {path('M54 37H174V137 M294 137V147',1,gray,'none','5 4')}
    {label(42,43,'20',red,'end')}{label(29,22,'N',gray)}
    {label(319,48,'20 sin(20t)',red)}
    {label(54,165,'0')}{label(294,165,'π/20 s')}{label(385,165,'t',gray)}
  </>),
} satisfies Figures
