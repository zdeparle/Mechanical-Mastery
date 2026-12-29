import {drawing,label,path,rect,circle,span,hatch,paper,ink,gray,wash,inside,type Figures} from '../Ink'

export default {
  'example-1':drawing('A gauge reads across the wall',
    'One side of the gauge sees the gas in a 5.00 L chamber at 300 K. The other sees the ambient pressure of 98 kPa. The instrument reads a difference of +35 kPa. The chamber absolute pressure is not marked.',256,<>
    {rect(38,74,145,131,wash,ink,10)}
    {label(110,120,'Chamber')}{label(110,148,'5.00 L')}{label(110,176,'300 K')}
    {path('M183 139H224M318 139H383',2)}
    {circle(271,139,47,paper)}
    {path('M235 139A36 36 0 0 1 307 139',1.6,gray)}
    {path('M271 139L287 114',2,inside)}
    {circle(271,139,3,inside,inside)}
    {label(271,165,'+35',inside)}{label(270,74,'kPa gauge',inside)}
    {label(363,197,'Ambient')}{label(363,222,'98 kPa')}
    {path('M383 134V144M363 147V177',1.15,gray)}
  </>),
  'example-2':drawing('Which gas does the percentage describe?',
    'On a partial-pressure scale the wet total is 100 kPa. A small end interval represents the 4.0 kPa water contribution. The 21.0 mol% oxygen specification applies to the remaining dry gas. No oxygen interval is drawn.',227,<>
    {rect(35,99,336,42,wash)}
    {hatch(371,99,14,42,5)}
    {span(35,385,52,88,'100 kPa absolute')}
    {label(200,126,'Dry gas')}
    {path('M378 148V163H341',1.15,inside)}
    {label(324,187,'Water 4.0 kPa',inside)}
    {path('M151 145V164H81',1.1)}
    {label(137,187,'21.0 mol% O₂')}{label(137,210,'on a dry basis',gray)}
  </>)
} satisfies Figures
