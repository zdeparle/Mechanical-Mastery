import {drawing,ink,wash,inside,path,circle,label,arrow} from '../../Ink'

export default drawing('Two slide readings',
  'Positive travel q₁ runs to the right on the first slide. The second slide crosses it at an oblique angle with positive travel q₂ up and right. The angle and travel lengths are schematic.',198,<>
    {path('M32 146 H388 M32 166 H388',1.5)}
    <g transform="translate(98 156) rotate(-48)">
      {path('M-28 -10 H182 V10 H-28 Z',1.65,ink,wash)}
      {arrow(32,0,166,0,inside,false,1.7)}
    </g>
    {arrow(162,156,354,156,inside,false,1.7)}
    {circle(98,156,17,wash)}
    {circle(98,156,6)}
    {label(274,138,'first slide',ink,'middle',17)}
    {label(326,182,'+q₁',inside,'middle',17)}
    {label(294,43,'second slide',ink,'middle',17)}
    {label(251,72,'+q₂',inside,'middle',17)}
  </>)
