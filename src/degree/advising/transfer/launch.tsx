import {arrow,axis,circle,drawing,gray,green,hatch,ink,label,path,paper,rect,red,span} from '../../figures/Ink'
import {numerical as ask,text} from '../../instruction'
import type {Application} from './types'

function height(x:number,y:number,b:number,caption:string){
  return <>
    {path('M'+x+' '+y+'V'+b+' M'+(x-8)+' '+y+'h16 M'+(x-8)+' '+b+'h16',1,gray)}
    {arrow(x,y+22,x,y,gray,true,1)}
    {arrow(x,b-22,x,b,gray,true,1)}
    {label(x-8,(y+b)/2+5,caption,ink,'end')}
  </>
}

export default [
  {task:ask(
    'A water jet leaves a nozzle at 10 m/s. Adjust the angle so that droplets reach a horizontal light sheet 1.80 m above the exit at least once. There is no restriction on where they meet the sheet. What is the greatest possible horizontal speed at launch? Use g = 10 m/s² and neglect drag.',
    'Horizontal speed','m/s',8,.01,
    'Allocate part of the available speed to vertical motion. At the limiting setting, how fast is a droplet moving vertically when it reaches the sheet?',
    [
      text('The least upward speed that reaches the sheet puts the apex exactly there.',
        String.raw`v_y^2=2gh=36\ \mathrm{m^2/s^2}`),
      text('The launch speed has fixed magnitude. Use the rest of its square for horizontal motion.',
        String.raw`v_x=\sqrt{10^2-36}=8\ \mathrm{m/s}`)
    ],
    'The rise takes 0.60 s. In that time the droplet moves 4.80 m horizontally, which is allowed here.',
    [[6,'That is the vertical component needed to reach the sheet. The question asks for the horizontal component.'],
     [4,'Perpendicular velocity components combine through their squares.']]
  ),drawing:drawing('Nozzle with adjustable tilt','A droplet leaves at 10 m/s. A light sheet extends across the path 1.80 m above the exit. The launch angle is free.',191,<>
    {axis(24,146,353,146)}
    {path('M24 32H353',2,green,'none','9 5')}
    {label(28,21,'light sheet',green,'start')}
    {height(342,32,146,'1.80 m')}
    {path('M36 162l18 -19 11 10 -18 20Z',1.5,ink,paper)}
    {circle(61,146,5)}
    {arrow(61,146,160,64)}
    {label(172,65,'10 m/s',red,'start')}
    {path('M103 146A42 42 0 0 0 93 119',1,gray)}
    {label(122,130,'θ')}
    {label(91,171,'angle adjustable',ink,'start')}
  </>,376)},
  {task:ask(
    'A lift rises at a constant 2.00 m/s. A test bead is ejected vertically upward from it. At release a fixed optical gate in the lab is 4.90 m above the exit. The sensor registers even a touch at the apex. Find the least upward speed relative to the lift that will trigger the gate. Ignore air resistance. Use g = 9.80 m/s².',
    'Speed relative to lift','m/s',7.8,.01,
    'The gate belongs to the lab. Find the launch requirement in its frame before converting to the lift frame.',
    [
      text('At the minimum, the bead stops rising just as it reaches the fixed gate.',
        String.raw`v_{\rm lab}=\sqrt{2(9.80)(4.90)}=9.80\ \mathrm{m/s}`),
      text('At release the lift already supplies 2.00 m/s of upward speed.',
        String.raw`v_{\rm rel}=v_{\rm lab}-v_{\rm lift}=7.80\ \mathrm{m/s}`)
    ],
    'The bead rises for one second. The lift has then moved up 2.00 m, leaving 2.90 m between the lift and the bead.',
    [[9.8,'That speed is measured from the lab. Account for the moving lift.'],
     [11.8,'The lift and ejection velocities both point up. They add in the lab frame.']]
  ),drawing:drawing('At the instant of release','A lift travels up at 2.00 m/s. The bead starts 4.90 m below a gate fixed to the lab wall.',208,<>
    {hatch(19,12,12,175)}
    {rect(31,24,48,13)}
    {path('M79 31H336',1.8,green,'none','9 5')}
    {label(89,20,'fixed gate',green,'start')}
    {rect(71,160,119,15)}
    {path('M106 160V148H124V160')}
    {axis(115,142,336,142)}
    {circle(115,142,6)}
    {arrow(115,129,115,74)}
    {label(127,69,'relative speed?',red,'start')}
    {height(330,31,142,'4.90 m')}
    {arrow(61,162,61,100,green)}
    {label(58,93,'lift',green)}
    {label(134,197,'2.00 m/s',green)}
  </>,376)},
  {task:ask(
    'An inspection droplet must pass through a point 3.00 m horizontally from the nozzle and 1.60 m above it. The launch angle and speed are adjustable. What is the minimum launch speed? Ignore drag and use g = 10 m/s².',
    'Minimum launch speed','m/s',Math.sqrt(50),.005,
    'Choose the arrival time t as the unknown. Write both initial velocity components in terms of t, then minimize their sum of squares.',
    [
      text('The horizontal displacement fixes one component for each possible arrival time. Gravity sets the other.',
        String.raw`v_x=3/t,\qquad v_y=1.6/t+5t`),
      text('With t in seconds the speed squared is 11.56/t² + 16 + 25t² in SI units. The first and last terms have fixed product, so their sum is least when they are equal.',
        String.raw`t^2=\frac{3.4}{5},\quad v^2_{\min}=2(3.4)(5)+16=50`),
      text('Take the positive root to get 7.071 m/s.')
    ],
    'At arrival the vertical velocity is 1.6/t − 5t, which is negative at this optimum. Requiring the target to be the apex would impose an extra constraint.',
    [[Math.sqrt(32),'That bound accounts only for height. The droplet also has to travel 3.00 m horizontally.'],
     [50,'The minimum of the squared speed still needs a square root.']]
  ),drawing:drawing('A fixed target','The nozzle is at the origin. The target is 3.00 m to the right and 1.60 m above the nozzle exit.',224,<>
    {axis(39,159,354,159)}
    {circle(54,159,6)}
    {label(54,138,'exit')}
    {axis(270,43.8,351,43.8)}
    {path('M270 44V159',1,gray,'none','5 5')}
    {height(343,43.8,159,'1.60 m')}
    {span(54,270,211,168,'3.00 m')}
    {circle(270,43.8,10,paper,green,2)}
    {path('M252 43.8H288 M270 25.8V61.8',1,green)}
    {label(242,49,'target',green,'end')}
    {arrow(137,56,137,102)}
    {label(123,84,'g',red)}
  </>,376)},
  {task:ask(
    'A backlit camera needs a bead to stay at or above a level 1.60 m above its release point for at least 0.400 s continuously. The view is wide enough for any horizontal motion. Find the minimum upward component of the launch velocity. Use g = 10 m/s² and ignore drag.',
    'Initial upward speed','m/s',6,.01,
    'For the limiting flight, put the apex halfway between the two crossings. How far does the bead fall from rest in half the required time?',
    [
      text('The time between the apex and either boundary crossing is 0.200 s. In that interval the bead falls 0.200 m.',
        String.raw`h_{\max}=1.60+\tfrac12(10)(0.200)^2=1.80\ \mathrm m`),
      text('Now use the rise to the apex to recover the launch component.',
        String.raw`v_y=\sqrt{2(10)(1.80)}=6.00\ \mathrm{m/s}`)
    ],
    'Substitution into y = 6t − 5t² gives y = 1.60 m at both 0.400 s and 0.800 s. The bead stays in view between them.',
    [[Math.sqrt(32),'At that speed the bead touches the boundary for just an instant.'],
     [Math.sqrt(48),'The required 0.400 s includes both the rise and the fall above the boundary.']]
  ),drawing:drawing('Exposure window','The camera records the bead at and above a horizontal boundary 1.60 m above release. A continuous 0.400 s is required.',190,<>
    {rect(21,9,331,63)}
    {label(186,35,'in view for ≥ 0.400 s',green)}
    {path('M21 72H352',2,green,'none','10 4')}
    {label(27,61,'lower edge',green,'start',15)}
    {height(335,72,159,'1.60 m')}
    {axis(20,159,345,159)}
    {circle(92,159,6)}
    {arrow(92,145,92,98)}
    {label(111,143,'release',ink,'start')}
  </>,376)}
] satisfies Application[]
