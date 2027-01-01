import {guide,axes,rise} from '../Plane'
import {wash,green,motion,rect,hatch,hub,drawing,label,path,circle,span,axis,arrow,paper,ink,gray,red,inside,type Figures} from '../Ink'

export const model={edition:'012d4b56762b', ...drawing('Two charges on a pivoted arm',
  'An insulating arm lies along x. The left end at −a carries −q and the right end at a carries +q. At height h above the central pivot O, a fixed charge +Q lies on the y-axis. Dashed lines mark separations only.',230,<>
  {axes(210,152,10,397,21,177)}
  {guide('M89 152L210 49L331 152')}
  {rect(89,146,242,12,wash,ink,3)}
  {hub(210,152,12)}
  {[89,210,331].map((x,i)=><g key={x}>
    {circle(x,i===1?49:152,13,paper,i===0?green:red,2)}
    {label(x,(i===1?49:152)+5,i===0?'−':'+',i===0?green:red)}
  </g>)}
  {label(70,130,'−q',green)}{label(349,130,'+q',red)}
  {label(240,43,'+Q',red)}{label(232,19,'y')}{label(398,174,'x')}{label(226,179,'O')}
  {rise(52,49,152,76,'h')}{guide('M76 49H197')}
  {span(89,210,207,171,'a')}{span(210,331,207,171,'a')}
</>)}

export default {
  assignment:drawing('A field region followed by free flight',
    'In plan the droplet enters along +x at y = 0. Upward arrows on this drawing denote the uniform field toward +y in the first 0.10 m. The final 0.15 m contains no field. The slot is centered at y = −4 mm. Lateral scale is enlarged.',235,<>
    {rect(92,43,108,114,wash,gray)}
    {[107,133,159,185].map(x=><g key={x}>{arrow(x,143,x,56,green,false,1.55)}</g>)}
    {label(148,31,'12 kV/m',green)}
    {axis(24,100,385,100)}{circle(47,100,9,paper,red,1.7)}{label(47,105,'−',red)}
    {arrow(58,100,87,100,motion)}{label(56,78,'5 m/s',motion)}
    {label(260,70,'free flight')}{label(391,105,'x')}
    {arrow(21,134,21,80,ink,true,1.3)}{label(21,68,'y')}
    {hatch(358,26,10,105)}{hatch(358,140,10,30)}{axis(334,135.5,384,135.5)}
    {label(272,140,'−4 mm')}{label(284,161,'±0.5 mm')}
    {span(92,200,214,164,'0.10 m')}{span(200,363,214,174,'0.15 m')}
  </>),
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
