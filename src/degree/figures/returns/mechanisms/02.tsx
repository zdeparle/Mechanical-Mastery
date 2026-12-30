import {drawing,type PairDrawings,ink,wash,gray,path,rect,circle,label,axis,support} from '../../Ink'

export default {
  b:drawing('Rocker pin and coupler line',
    'A rocker extends from the pivot to the pin on a two-force coupler. The distance along the rocker is 120 mm. The pivot is 45 mm below the coupler centerline in this view.',229,<>
      {rect(202,55,182,24,wash,ink,12)}
      {axis(36,67,400,67)}
      <g transform="translate(105 161.5) rotate(-22.0243)">{rect(-12,-12,276,24,wash,ink,12)}</g>
      {axis(105,161.5,338.61,67)}
      {circle(338.61,67,6)}
      {support(105,161.5)}
      {path('M48 67 V161.5 H84 M48 78 H59 V67',1,gray)}
      {path('M45 76 L48 67 L51 76 Z M45 152.5 L48 161.5 L51 152.5 Z',1,ink,ink)}
      {label(48,120,'45 mm',ink,'middle',17)}
      {label(294,33,'coupler',ink,'middle',17)}
      {path('M115 185.5 L122 203.5 L355.6 109 L347.5 89',1.1,gray)}
      {path('M129 197.4 L122 203.5 L131 203 Z M348.6 115 L355.6 109 L346.6 109.4 Z',1,ink,ink)}
      {label(259,183,'120 mm',ink,'middle',18)}
      {label(104,216,'pivot',ink,'middle',16)}
    </>)
} satisfies PairDrawings
