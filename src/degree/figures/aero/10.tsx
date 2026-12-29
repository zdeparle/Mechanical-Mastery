import {drawing,arrow,label,path,gray,inside,motion,type Figures} from '../Ink'

export default {
  'example-1':drawing("A streamtube through a wake",
    "Upstream speed is 20 m/s. The downstream section is 0.10 m high and has uniform speed 16 m/s. The upper and lower streamlines are schematic. The unknown upstream height is marked with a question mark.",230,<>
    {path('M80 73C175 73 200 42 325 42 M80 147C175 147 200 178 325 178',1.6)}
    {path('M80 73V147 M325 42V178',1.1,gray,'none','4 4')}
    {[89,110,131].map(y=><g key={y}>{arrow(80,y,160,y,motion,true,1.5)}</g>)}
    {[66,110,154].map(y=><g key={y}>{arrow(261,y,325,y,motion,true,1.5)}</g>)}
    {label(111,56,'20 m/s',motion)}{label(299,28,'16 m/s',motion)}
    {path('M40 73H72 M40 147H72 M46 73V147 M43 80L46 73L49 80 M43 140L46 147L49 140 M332 42H369 M332 178H369 M363 42V178 M360 50L363 42L366 50 M360 170L363 178L366 170',1,gray)}
    {label(27,115,'?')}
    <g transform="translate(389 110) rotate(-90)">{label(0,0,'0.10 m')}</g>
    {label(210,213,'Equal pressures · heights schematic',gray,'middle',14)}
  </>),
  'example-2':drawing("Three strips across a pressure-recovered wake",
    "Three horizontal speed arrows represent an exit traverse. The central 20 mm strip has a speed of 6 m/s. Each adjacent 30 mm strip has a speed of 9 m/s. A vertical guide marks the 10 m/s free-stream speed.",228,<>
    {path('M115 35V195H325 M115 35H325 M115 95H325 M115 135H325',1,gray)}
    {path('M325 26V203',1.2,gray,'none','4 4')}
    {[[65,9],[115,6],[165,9]].map(([y,u],i)=><g key={i}>
     {label(60,y+5,i===1?'20 mm':'30 mm')}
     {arrow(115,y,115+21*u,y,motion,true,1.7)}
     {label(369,y+5,u+' m/s',motion)}
    </g>)}
    {label(325,19,'10 m/s',gray)}
    {label(210,219,'Downstream speed',gray,'middle',14)}
  </>),
  'assignment':drawing("Integrating velocity and pressure deficits",
    "Three exit strips are 30, 40 and 30 mm wide. The two outer speeds are 18 m/s and the central speed is 15 m/s. The corresponding static pressure deficits are 2, 5 and 2 Pa. A separate guide shows the 20 m/s upstream speed.",253,<>
    {label(53,28,'Width',gray)}{label(193,28,'Speed',gray)}{label(346,28,'Deficit',gray)}
    {path('M97 50V200 M285 50V200 M82 50H396 M82 95H396 M82 155H396 M82 200H396',1,gray)}
    {[[72.5,18],[125,15],[177.5,18]].map(([y,u],i)=><g key={i}>
      {label(50,y+5,i===1?'40 mm':'30 mm')}
      {arrow(97,y,97+6*u,y,motion,true,1.5)}
      {label(245,y+5,u+' m/s',motion)}
      {label(345,y+5,i===1?'5 Pa':'2 Pa',inside)}
    </g>)}
    {arrow(97,226,217,226,gray,true,1.3)}{label(231,231,'Upstream 20 m/s',gray,'start',15)}
  </>),
} satisfies Figures
