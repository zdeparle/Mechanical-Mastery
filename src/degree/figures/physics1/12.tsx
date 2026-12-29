import {drawing,label,path,rect,circle,span,axis,arrow,hatch,hub,coil,ink,gray,wash,red,type Figures} from '../Ink'

export default {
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
