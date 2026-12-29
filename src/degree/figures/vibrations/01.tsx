import {drawing, ink, paper, wash, red, gray, green, motion, path, rect, circle, label, axis, arrow, hatch, support, coil, type Figures} from '../Ink'

export default {
  'example-1': drawing("A preloaded nonlinear spring",
    "A 4 kg mass on a vertical spring carries a constant additional preload. The upward restoring force is R(y). Downward displacement at equilibrium is 0.050 m from the unloaded position.", 233, <>
    {hatch(101,194,199,13)}
    <g transform="translate(200 112) rotate(90)">{coil(0,0,82,5,12)}</g>
    {rect(148,74,104,38,wash,ink,4)}{label(200,99,'4 kg')}
    {path('M105 25H263 M88 74H144',1,gray,'none','6 4')}
    {arrow(171,14,171,74,red)}{arrow(226,14,226,74,red)}
    {label(153,54,'mg',red,'end')}{label(244,52,'Preload',red,'start')}
    {arrow(248,182,248,119,green,true)}{label(267,156,'R(y)',green,'start')}
    {path('M116 25H91M116 74H91M96 25V74',1,gray)}
    {path('M96 25l-3 9h6ZM96 74l-3 -9h6Z',1,gray,gray)}
    {label(87,54.5,'0.050 m',ink,'end',15)}
    {label(365,206,'NTS',gray)}
  </>),
  'example-2': drawing("A horizontal rocker with two stations",
    "Plan view at equilibrium. The spring point travels 0.15θ m and the 2 kg point mass travels 0.30θ m for small rotation θ. The spring has stiffness 2400 N/m and is initially unloaded. The bare rocker inertia is 0.18 kg·m².", 231, <>
    {hatch(176,16,68,12)}
    <g transform="translate(210 28) rotate(90)">{coil(0,0,99,6,10)}</g>
    {support(68,127)}
    {path('M68 127L352 127',18,ink)}{path('M68 127L352 127',15,wash)}
    {circle(68,127,5,paper,ink,1.9)}{circle(210,127,5,paper,ink,1.9)}
    {circle(352,127,15,ink,ink)}
    {label(235,79,'2400 N/m',ink,'start')}
    {arrow(237,118,237,91,motion)}
    {arrow(377,118,377,64,motion)}
    {label(352,47,'2 kg')}
    {path('M114 119A47 47 0 0 0 93 87',1.55,motion,'none','5 4')}{arrow(94,88,83,83,motion)}
    {label(70,71,'θ',motion)}
    {label(209,163,'0.15 θ m',motion)}{label(353,163,'0.30 θ m',motion)}
    {label(210,205,'Bare inertia 0.18 kg·m²')}
  </>),
  'example-3': drawing("Inspection head above the pivot",
    "The 0.500 kg head sits 0.160 m above a horizontal pivot. An additional 0.150 kg would ride at the same point. The upright arm leaves the 1.00 N·m/rad torsion spring relaxed. Gravity points downward.", 229, <>
    {axis(173,18,173,204)}
    {support(173,173)}
    {path('M173 173L173 45',13,ink)}{path('M173 173L173 45',10,paper)}
    {circle(173,45,14,wash,ink)}
    {circle(173,45,3.5,ink,ink)}
    {path('M173 151V161A12 12 0 1 0 185 173A18 18 0 1 0 150 189L142 193',1.9,red)}
    {circle(173,173,5,paper,ink,1.9)}{hatch(134,193,78,10)}
    {path('M151 45H115M151 173H115M120 45V173',1,gray)}
    {path('M120 45l-3 9h6ZM120 173l-3 -9h6Z',1,gray,gray)}
    {label(111,114,'0.160 m',ink,'end',15)}
    {label(201,41,'0.500 kg head',ink,'start')}
    {label(201,66,'+0.150 kg option',gray,'start')}
    {label(211,180,'1.00 N·m/rad',red,'start')}
    {arrow(359,88,359,145,ink)}{label(342,111,'g')}
    {label(369,208,'NTS',gray)}
  </>),
} satisfies Figures
