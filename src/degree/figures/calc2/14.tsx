import {drawing,axis,green,motion,ink,wash,gray,red,circle,label,path,type Figures} from '../Ink'
import {rise} from '../Plane'

export default {
  'problem-4':drawing('Travel normal to the reference line',
    'A 1.0 m rigid arm pivots at the left. The full line shows the upper trial angle and the broken line the lower limit. The vertical projection of the tip is measured from horizontal.',259,<>
      {axis(25,136,393,136)}
      {path('M58 136L325.49 53.25',5)}
      {path('M58 136L325.49 218.75',2,gray,'none','6 5')}
      {circle(58,136,12,wash)}{circle(58,136,4,ink)}
      {path('M338 136A280 280 0 0 0 325.49 53.25 M338 136A280 280 0 0 1 325.49 218.75',1.35,motion,'none','5 4')}
      {path('M162 136A104 104 0 0 0 157.35 105.27',1.45,red)}
      {label(190,124,'θ',red)}
      {path('M168 64l12 34',1,gray)}{label(158,54,'1.0 m')}
      {circle(325.49,53.25,4,green,green)}
      {label(323,31,'+0.30 rad',green)}{label(323,241,'−0.30 rad',gray)}
      {rise(368,53.25,136,342,'y')}{label(58,180,'Pivot')}
    </>)
} satisfies Figures
