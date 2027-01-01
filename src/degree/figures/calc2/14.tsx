import {rect,drawing,axis,green,motion,ink,wash,gray,red,circle,label,path,type Figures} from '../Ink'
import {guide,tx,axes,rise} from '../Plane'

export const model={edition:'228ef7a38d9c', ...drawing('Time weighting across a symmetric window',
  'The triangular weight vanishes at times −h and +h and peaks at time zero. Both flanks are straight. The horizontal coordinate is time. The vertical coordinate is the weight applied to the force trace.',211,<>
  {path('M54 154L210 36L366 154Z',1.4,ink,wash)}
  {axes(210,154,10,397,24,171)}
  {path('M54 154L210 36L366 154',2.5,red)}
  {label(120,30,'weight',red)}
  {tx(54,154,'−h')}{tx(210,154,'0')}{tx(366,154,'+h')}{label(399,178,'t')}
  {circle(210,36,3,ink)}
</>)}

export default {
  assignment:drawing('Two stages in the speed estimate',
    'The true and reported input both belong to the same interval from −0.10 to +0.10. The magnified local interval illustrates their separation, bounded by 0.00010. The polynomial receives the reported input.',209,<>
    {label(210,28,'allowable inputs')}
    {path('M57 55H362',2)}{circle(57,55,4,ink)}{circle(362,55,4,ink)}
    {tx(57,55,'−0.10')}{tx(210,55,'0')}{tx(362,55,'+0.10')}
    {rect(253,44,11,22,wash,ink)}
    {guide('M253 66L66 115M264 66L355 115')}
    {path('M66 115H355',1.4,gray)}
    {path('M103 106V124M326 106V124M103 115H326',2.5,red)}
    {label(103,145,'true')}{label(326,145,'reported')}
    {label(210,181,'separation ≤ 0.00010',red)}{label(210,201,'enlarged example',gray)}
  </>),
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
