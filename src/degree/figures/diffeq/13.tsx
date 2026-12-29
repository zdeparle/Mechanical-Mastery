import {drawing,label,path,rect,circle,span,hatch,ink,gray,wash,red,inside,type Figures} from '../Ink'

function profile(T:(fraction:number)=>number,base:number,scale:number){
  return path(Array.from({length:151},(_,k)=>(k?'L':'M')+(60+k*2)+' '+(base-scale*T(k/150)).toFixed(3)).join(''),2.5,inside)
}
export default {
  'example-1':drawing('Two spatial harmonics at release',
    'The initial temperature excess in a 0.10 m rod has two equal shoulders separated by a slight dip at the midpoint. The endpoints are held at zero excess. Only the given initial sum of sines is plotted.',254,<>
    {path('M60 29V191H374')}
    {path('M60 41H360M60 91H360M60 141H360M210 41V199M360 41V199',1,gray,'none','4 5')}
    {profile(u=>30*Math.sin(Math.PI*u)+6*Math.sin(3*Math.PI*u),191,5)}
    {[0,10,20,30].map(z=><g key={z}>{label(43,196-5*z,String(z),gray,'end')}</g>)}
    {label(60,220,'0')}{label(210,220,'0.05')}{label(360,220,'0.10')}
    {label(92,22,'Excess (K)',inside)}{label(315,245,'x (m)')}
  </>),
  'example-3':drawing('A heated rod at the initial instant',
    'The left end is held at 20 °C and the right end at 80 °C. Between them the given initial temperature is the linear increase plus a positive sine term. A reference line marks the midpoint station. The later temperature is unknown.',254,<>
    {path('M60 25V195H374')}
    {path('M60 35H360V195M60 75H360M60 115H360M60 155H360M210 35V195',1,gray,'none','4 5')}
    {profile(u=>20+60*u+10*Math.sin(Math.PI*u),195,2)}
    {circle(60,155,4,inside,inside)}{circle(360,35,4,inside,inside)}
    {[0,20,40,60,80].map(z=><g key={z}>{label(43,200-2*z,String(z),gray,'end')}</g>)}
    {label(60,223,'0')}{label(210,223,'L/2')}{label(360,223,'L')}
    {label(108,23,'T (°C)',inside)}{label(393,200,'x')}
  </>),
  'problem-4':drawing('Two regions at the initial instant',
    'An insulated uniform rod starts at 24 °C over the left two thirds and 48 °C over the final third. A single solid outline joins the two sections. The vertical dashed mark is an initial temperature change within the rod, with no physical partition.',203,<>
    {rect(48,71,324,60,wash,ink)}
    {hatch(36,59,348,12)}{hatch(36,131,348,12)}
    {hatch(36,71,12,60)}{hatch(372,71,12,60)}
    {path('M264 72V130',1.4,inside,'none','4 4')}
    {label(156,106,'24 °C')}{label(318,106,'48 °C')}
    {span(48,264,174,148,'2L/3')}{span(264,372,174,148,'L/3')}
    {label(210,32,'Insulated rod',gray)}
  </>),
  assignment:drawing('A sensor on the insulated tip',
    'A rod extends from the end held at zero excess to the insulated tip. The tip sensor is located at x = L. Below is the initial excess from the specified sum of the two sine terms. Insulated surfaces are hatched.',309,<>
    {rect(60,50,300,31,wash)}
    {hatch(60,40,310,10)}{hatch(60,81,310,10)}{hatch(360,50,10,31)}
    {circle(360,65.5,4,red,red)}
    {label(83,27,'Held at 0 K excess',ink,'start',15)}{label(341,27,'Tip',red)}
    {path('M60 93V251H373M360 93V251M54 171H60M54 131H60',1.2)}
    {path('M60 131H360M60 171H360M60 211H360',1,gray,'none','4 4')}
    {profile(u=>30*Math.sin(Math.PI*u/2)+10*Math.sin(1.5*Math.PI*u),251,4)}
    {[0,10,20,30].map(z=><g key={z}>{label(44,256-4*z,String(z),gray,'end')}</g>)}
    {label(60,276,'0')}{label(360,276,'L')}{label(213,279,'L = 0.10 m')}
    {label(209,117,'Initial excess (K)',inside)}
  </>)
} satisfies Figures
