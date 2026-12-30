import {drawing,type PairDrawings,ink,paper,wash,red,gray,motion,path,rect,circle,label,axis,arrow,hatch} from '../../Ink'

export default {
  b:drawing('Follower at an oblique contact',
    'The follower slides horizontally. Its 45 N spring action and 20 m/s² acceleration point inward, to the left in this view. The outward normal makes a 60° angle above the guide. Only the local cam surface is shown.',251,<>
      {hatch(303,103,89,9)}{hatch(303,129,89,9)}
      {rect(175,112,216,17,wash,ink,4)}
      {circle(175,120.5,22,paper,ink,1.8)}{circle(175,120.5,5)}
      {axis(138,120.5,401,120.5)}
      <g transform="translate(0 -20)">
      {path('M67 103.54 L261 215.55 L246 241.53 L52 129.52 Z',1.5,ink,wash)}
      {path('M73 107 L64 122.59 M93 118.55 L84 134.14 M113 130.1 L104 145.69 M133 141.65 L124 157.24 M153 153.19 L144 168.78 M173 164.74 L164 180.33 M193 176.29 L184 191.88 M213 187.84 L204 203.43 M233 199.38 L224 214.97',1,gray)}
      </g>
      {path('M164 139.55 L222 39.09',1.4,gray,'none','5 4')}
      {arrow(187,99.72,221,40.83)}
      {path('M221 120.5 A46 46 0 0 0 198 80.66',1.2)}
      {label(236,93,'60°',ink,'middle',18)}
      {label(215,25,'normal',red,'middle',17)}
      {arrow(386,77,296,77,red)}
      {label(341,57,'45 N',red,'middle',18)}
      {arrow(141,58,54,58,motion)}
      {label(98,40,'20 m/s²',motion,'middle',17)}
      {label(88,203,'cam',ink,'middle',17)}
      {label(344,167,'0.75 kg',ink,'middle',17)}
    </>)
} satisfies PairDrawings
