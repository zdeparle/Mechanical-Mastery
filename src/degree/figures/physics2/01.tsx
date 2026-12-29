import {drawing,label,path,circle,span,axis,arrow,paper,ink,gray,red,inside,type Figures} from '../Ink'

export default {
  'example-1':drawing('Two fixed charges and a field point',
    'Two identical +2 nC point charges sit on the x-axis at −3 and +3 cm. The field point P lies on the y-axis 4 cm above their midpoint. Only the position lines are drawn.',267,<>
    {axis(21,208,399,208)}{axis(210,17,210,244)}
    {path('M87 208L210 44L333 208',1.2,gray,'none','5 4')}
    {[87,333].map(x=><g key={x}>{circle(x,208,12,paper,red,2)}
      {path('M'+(x-5)+' 208h10M'+x+' 203v10',1.7,red)}
      {label(x,244,'+2 nC',red)}
    </g>)}
    {label(87,176,'−3 cm')}{label(333,176,'+3 cm')}
    {circle(210,44,4,inside,inside)}
    {label(220,43,'P (0, 4 cm)',inside,'start')}
    {label(402,196,'x',gray)}{label(194,23,'y',gray)}
    {label(228,229,'O',gray)}
  </>),
  'example-2':drawing('A point on the axis of a charged ring',
    'An oblique view of a circular ring with uniform charge Q. Its radius a is shown from center O to a small marked arc. A dotted line connects that arc to point P at axial coordinate z.',264,<>
    <ellipse cx={116} cy={114} rx={47} ry={93} fill="none" stroke={ink} strokeWidth={3}/>
    {axis(29,114,394,114)}
    {path('M116 114V21',1.2,gray)}
    {path('M105 23.56A47 93 0 0 1 127 23.56',5,red)}
    {path('M116 21L338 114',1.2,gray,'none','6 4')}
    {circle(116,114,3,ink)}{circle(338,114,4,inside,inside)}
    {label(133,81,'a')}
    {label(103,138,'O')}{label(350,99,'P',inside)}
    {path('M116 119V216M338 121V216',.85,gray,'none','4 4')}
    {span(116,338,244,216,'z')}
    {label(58,43,'Q',red)}
    {path('M116 104H126V114',1,gray)}
  </>),
  'example-3':drawing('An electric dipole across the field',
    'Negative three nanocoulombs is on the left and positive three on the right, 8 mm apart along +x. The applied electric field is uniform, 20 kV/m, pointing up the page along +y.',272,<>
    {[47,151,210,269,373].map(x=><g key={x}>{arrow(x,176,x,55,inside,true,1.5)}</g>)}
    {axis(24,119,397,119)}
    {path('M93 119H327',1.4)}
    {circle(93,119,15,paper,red,2)}{circle(327,119,15,paper,red,2)}
    {path('M86 119H100M320 119H334M327 112V126',2,red)}
    {label(92,158,'−3 nC',red)}{label(327,158,'+3 nC',red)}
    {span(93,327,236,176,'8 mm')}
    {label(209,28,'E = 20 kV/m',inside)}
    {label(33,59,'y',gray)}{label(401,109,'x',gray)}
  </>)
} satisfies Figures
