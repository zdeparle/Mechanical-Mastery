import {drawing,label,path,circle,span,axis,arrow,ink,gray,red,motion,inside,type Figures} from '../Ink'

const route=Array.from({length:129},(_,i)=>{
  const t=i*Math.PI/64
  return (i?'L':'M')+(191+46*Math.cos(t)).toFixed(3)+' '+(302-46*(.375*Math.sin(t)+Math.sqrt(1-.375**2)*t)).toFixed(3)
}).join('')

export default {
  'example-1':drawing('One turn of the wire',
    'Axonometric view of one turn. The wire starts at (1, 0, 0) m and ends directly above that point. Its footprint is a circle of radius 1 m about the z-axis. A test point follows the wire in order of increasing t.',356,<>
    {[302,34.065].map(y=><ellipse key={y} cx="191" cy={y} rx="46" ry="17.25" fill="none" stroke={gray} strokeDasharray="5 4"/>)}
    {axis(191,11,191,330)}
    {path('M237 34V302M145 34V302',1,gray,'none','5 4')}
    {path(route,2.65,inside)}
    {circle(237,302,4,red,red)}{circle(237,34.065,4,ink,ink)}
    {label(250,39,'t = 2π',ink,'start')}
    {label(250,307,'t = 0',red,'start')}
    {label(172,42,'z',gray)}
    {path('M149 156L103 127H59',1.15,inside)}
    {label(85,111,'Wire',inside)}
    {span(191,237,342,318,'1 m')}
  </>),
  'problem-3':drawing('From the origin to the corner',
    'With both axes measured in meters, the route starts at (0, 0) and follows (t, t²) to (1, 1). The arrow on the curve indicates increasing t, with no force vector drawn.',279,<>
    {arrow(83,234,353,234,gray,true,1.35)}{arrow(83,234,83,17,gray,true,1.35)}
    {path('M83 40H277V234',1,gray,'none','5 4')}
    {path('M83 234Q180 234 277 40',2.2,motion)}
    {path('M187.465 173.65L199.4 164.16L192.86 178.15',2,motion)}
    {circle(83,234,3,ink,ink)}{circle(277,40,3,ink,ink)}
    {label(290,44,'(1, 1)',ink,'start')}
    {label(63,256,'O')}{label(374,239,'x',gray)}{label(63,27,'y',gray)}
    {label(150,113,'(t, t²)',motion)}
  </>),
  assignment:drawing('Three directed test routes',
    'All paths start at (0, 0) and end at (2, 1) m. H goes right then up, V goes up then right, and D takes the diagonal. The three sets of arrows use the same position scale.',271,<>
    {path('M65 202H349V60',2.3,ink)}
    {path('M65 202V60H349',2.15,inside,'none','6 4')}
    {path('M65 202L349 60',2.15,motion)}
    {arrow(139,202,205,202,ink,true,2.1)}{arrow(349,167,349,111,ink,true,2.1)}
    {arrow(65,176,65,128,inside,true,1.9)}{arrow(165,60,237,60,inside,true,1.9)}
    {arrow(187,141,235,117,motion,true)}
    {label(224,230,'H')}{label(374,139,'H')}
    {label(42,136,'V',inside)}{label(206,44,'V',inside)}
    {label(208,115,'D',motion)}
    {circle(65,202,4,ink,ink)}{circle(349,60,4,ink,ink)}
    {label(64,234,'(0, 0)')}{label(349,36,'(2, 1)')}
    {label(207,259,'Position in m',gray)}
  </>)
} satisfies Figures
