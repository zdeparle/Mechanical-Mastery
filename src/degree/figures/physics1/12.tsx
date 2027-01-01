import {guide,tx,ty,axes} from '../Plane'
import {motion,drawing,label,path,rect,circle,span,axis,arrow,hatch,hub,coil,ink,gray,wash,red,type Figures} from '../Ink'

export const model={edition:'88147e4435fe', ...drawing('Two moving ends of a spring and damper',
  'The left-hand base follows y(t) along a horizontal guide. A spring k and a viscous damper c are connected in parallel between the base and the mass m. Coordinate x denotes the mass position. Both coordinates increase to the right.',208,<>
  {path('M23 154H394',1.8)}
  {hatch(62,41,18,113)}{rect(244,54,99,100,wash,ink,4)}
  {coil(80,78,244,9,11)}{label(162,56,'k')}
  {path('M80 126H128M186 108H128V143H186M152 126H244',2)}
  {rect(148,111,7,29,ink,ink)}{label(207,120,'c')}
  {label(293,110,'m')}
  {arrow(71,24,144,24,motion)}{label(111,16,'y(t)',motion)}
  {arrow(293,24,366,24,motion)}{label(328,16,'x(t)',motion)}
  {axis(71,34,71,40)}{axis(293,34,293,54)}
  {label(71,176,'base')}{label(293,176,'stage')}
</>)}

export default {
  assignment:drawing('Successive positive crests',
    'Three isolated positive maxima of displacement relative to equilibrium occur at 0.10, 0.50 and 0.90 seconds. Their heights are respectively 12, 6 and 3 mm. No intervening path is drawn.',224,<>
    {axes(67,173,14,404,47,173)}
    {label(28,21,'mm')}{label(397,199,'s')}
    {[[0.1,12],[.5,6],[.9,3]].map(([t,x])=>{const a=67+325*t,b=173-11*x;return <g key={t}>
      {guide(`M67 ${b}H${a}V173`)}{circle(a,b,4.5,red)}
      {ty(67,b,String(x))}{tx(a,173,t.toFixed(2))}
    </g>})}
    {label(260,50,'free response',red)}
  </>),
  'example-2':drawing('Equal lengths, different mass distributions',
    'Two separate pendulums are shown at the same small angle for comparison. One has a uniform bar rotating about its upper end. The other has a point bob and an ideal light connection. Both lengths are 0.900 m.',297,<>
    {[0,1].map(i=><g key={i} transform={'translate('+194*i+' 0)'}>
      {hatch(46,18,71,13)}
      {path('M61 31L78 55H92L105 31Z',1.5,ink,wash)}
      {axis(85,53,85,245)}
      <g transform="translate(85 52) rotate(-10)">
        {i===0?rect(-6,-6,12,191,wash,ink,5):<>{path('M0 0V180',1.6)}{circle(0,180,10,wash)}</>}
        <g transform="rotate(90)">{span(0,180,-38,-14,'0.900 m')}</g>
      </g>
      {circle(85,52,5)}
    </g>)}
    {label(105,276,'Uniform bar')}{label(304,276,'Point bob')}
  </>),
  'example-3':drawing('Drive at the moving mass',
    'A one-kilogram mass can slide horizontally relative to a fixed wall. The spring and viscous damper are in parallel. A harmonic force with 2 N peak acts directly on the mass. The arrow indicates the positive sense.',231,<>
    {hatch(28,32,13,152,8)}
    {rect(215,47,99,119,wash,ink,4)}
    {label(264,111,'1.00 kg')}
    {coil(41,75,215,7,13)}
    {label(128,45,'100 N/m')}
    {path('M41 138H105M153 122H105V154H153M132 124V152M132 138H215',2)}
    {label(132,183,'4.00 N·s/m')}
    {arrow(315,107,396,107)}{label(359,68,'2 N',red)}{label(359,90,'peak',red)}
    {hub(232,176,10)}{hub(295,176,10)}
    {path('M174 186H369',1.7)}
    {arrow(222,209,313,209,gray,true,1.25)}{label(328,214,'x',gray)}
  </>)
} satisfies Figures
