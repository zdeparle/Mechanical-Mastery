import {drawing,green,ink,gray,red,circle,arrow,label,path,type Figures} from '../Ink'
import {guide,tx} from '../Plane'

export default {
  'problem-2':drawing('What the two tests establish',
    'A number line places the expansion center at zero. One tested point, −4, converges. Another, 6, diverges. All untested points are unmarked.',156,<>
      {arrow(24,84,394,84,ink,true,1.4)}
      {tx(58,84,'−4')}{tx(178,84,'0')}{tx(358,84,'6')}{label(397,107,'x')}
      {circle(58,84,5,green,green)}{path('M352 78l12 12M352 90l12-12',2.8,red)}
      {guide('M58 73V48 M358 73V48')}
      {label(67,36,'Converges',green)}{label(351,36,'Diverges',red)}
      {label(178,138,'Center',gray)}
    </>)
} satisfies Figures
