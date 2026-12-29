import {drawing,label,path,circle,axis,arrow,paper,ink,gray,wash,motion,inside,type Figures} from '../Ink'

export default {
  'example-1':drawing('Reference for the pendulum angle',
    'A pivot connects the same arm in two alternative vertical positions. The solid arm hangs down at θ = 0. The broken arm points up at θ = π. Positive angles are measured counterclockwise from the downward vertical.',306,<>
    {axis(178,11,178,295)}
    {path('M178 152V38',2.4,gray,'none','8 5')}
    {path('M178 152V266',3.6)}
    {circle(178,266,13,wash)}
    {circle(178,38,13,paper,gray)}
    {circle(178,152,7)}{circle(178,152,2,ink)}
    {label(153,44,'θ = π',gray,'end')}{label(153,271,'θ = 0',ink,'end')}
    {path('M178 224A72 72 0 0 0 247.55 170.63',1.85,motion,'none','6 4')}
    {arrow(247.55,170.63,250,152,motion)}
    {label(272,182,'+θ',motion,'start')}
    {label(150,157,'Pivot',ink,'end')}
  </>),
  'example-2':drawing('Release level with the pivot',
    'The pendulum starts pointing right, an angle of π/2 from downward vertical. The initial angular rate is +1 in scaled units, so the bob is moving upward. The upright orientation is shown as a reference only.',300,<>
    {axis(153,15,153,281)}
    {circle(153,35,11,paper,gray)}
    {path('M153 35V148',1.15,gray,'none','6 5')}
    {path('M153 148H266',3.4)}
    {circle(153,148,7)}{circle(266,148,11,wash)}
    {path('M153 211A63 63 0 0 0 216 148',1.2,inside)}
    {label(218,204,'π/2',inside)}
    {arrow(266,131,266,67,motion)}
    {label(282,91,'v = +1',motion,'start')}
    {label(127,41,'Upright',gray,'end')}
    {label(130,153,'Pivot',ink,'end')}
    {label(131,265,'θ = 0',gray,'end')}
  </>),
  'problem-3':drawing('Motion toward the vertical',
    'The mass lies to the right of the downward vertical by π/3. The angular rate v is −2 in the scaled coordinates. Its tangent arrow points down and left. This describes one instant only.',251,<>
    {axis(123,31,123,223)}
    {path('M123 43L245.976 114',3.4)}
    {circle(123,43,7)}{circle(245.976,114,11,wash)}
    {path('M123 124A81 81 0 0 0 193.148 83.5',1.25,inside)}
    {label(169,142,'π/3',inside)}
    {arrow(237.976,127.856,201.976,190.21,motion)}
    {label(253,177,'v = −2',motion,'start')}
    {label(106,210,'θ = 0',gray,'end')}{label(100,47,'Pivot',ink,'end')}
  </>)
} satisfies Figures
