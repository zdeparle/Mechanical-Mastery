import {arrow,circle,drawing,gray,ink,label,motion,paper,path,rect,wash,type Drawing} from '../../Ink'

// An illustrative pose with the correct link-length ratio. Never plot
// the target, overlaid camera frame or solution configuration.
export default {
  main:drawing('Joint references at an arbitrary pose',
    'Angle convention only. This is not the tracking pose. From base X, q₁ turns counterclockwise to the 0.400 m link. At the elbow q₂ turns counterclockwise from the forward continuation of that link to the 0.300 m link. The camera frame is omitted.',258,<>
    {path('M51 219H370',1,gray)}{arrow(370,219,398,219,gray,true,1)}
    {label(392,205,'X',gray)}{label(38,247,'Base')}
    <g transform="translate(51 219) rotate(-21)">
      {rect(0,-7,160,14,wash,ink,4)}
      {path('M161 0H306',1,gray,'none','8 4')}
      {label(86,-19,'0.400 m')}
      <g transform="translate(160 0) rotate(-44)">
        {rect(0,-7,120,14,wash,ink,4)}{label(58,-19,'0.300 m')}
        {circle(120,0,8,paper)}
      </g>
      {circle(160,0,12,paper)}{circle(160,0,3,ink)}
      {path('M226 0A66 66 0 0 0 214.06 -37.86',1.7,motion,'none','5 3')}
      {path('M221 -36L211 -42L212 -31',1.7,motion)}
    </g>
    {circle(51,219,13,paper)}{circle(51,219,4,ink)}
    {path('M137 219A86 86 0 0 0 134.55 198.66',1.7,motion,'none','5 3')}
    {path('M141 205L134 196L131 207',1.7,motion)}
    {label(163,209,'q₁',motion)}
    {label(275,101,'q₂',motion)}
    {label(18,34,'Positive rotation',gray,'start')}
    {label(18,60,'counterclockwise',gray,'start')}
  </>),
} satisfies {main?:Drawing,transfer?:Drawing}
