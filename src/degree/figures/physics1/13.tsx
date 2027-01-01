import {trace,guide,tx,ty,axes} from '../Plane'
import {green,drawing,label,path,rect,circle,span,axis,arrow,ink,gray,wash,red,motion,type Figures} from '../Ink'

const wave=Array.from({length:151},(_,j)=>{
  const x=76+2*j,y=126-71*Math.cos(j*Math.PI/60)
  return (j?'L':'M')+x+' '+y.toFixed(2)
}).join('')

export const model={edition:'627b8efee843', ...drawing('A pulse at a fixed sensor',
  'Time t increases to the right. The given displacement at one point on the string is zero outside 0 to T and follows a rounded pulse of peak A inside. This graph is a time record at one position.',214,<>
  {axes(74,165,14,401,23,165)}
  {label(52,21,'y')}{label(395,187,'t')}
  {path(trace(u=>[74+263*u,165-121*16*u*u*(1-u)**2],0,1),2.5,green)}
  {path('M24 165H74M337 165H387',2.5,green)}
  {guide('M74 44H205.5')}{ty(74,44,'A')}
  {tx(74,165,'0')}{tx(337,165,'T')}{label(208,203,'time record')}
</>)}

export default {
  'example-1':drawing('A string at the instant t = 0',
    'Snapshot at time zero. A crest at x = 0 is followed by a trough at 0.400 m and a crest at 0.800 m. The displacement amplitude is 3.00 mm. Vertical scale is greatly enlarged. The snapshot has no propagation arrow.',289,<>
    {axis(76,27,76,218)}{axis(47,126,393,126)}
    {path(wave,2.5)}
    {path('M76 55H48M76 197H196M316 55V213M196 197V211',1,gray,'none','4 5')}
    {circle(76,55,3,ink)}{circle(196,197,3,ink)}{circle(316,55,3,ink)}
    {label(42,60,'+3',ink,'end')}{label(42,202,'−3',ink,'end')}
    {label(40,131,'0',gray,'end')}
    {label(78,21,'y (mm)')}{label(393,115,'x')}
    {span(76,316,241,211,'0.800 m')}
    {label(211,276,'Vertical scale enlarged',gray,'middle',15)}
  </>),
  'example-3':drawing('Approach to a change of string',
    'A pulse approaches a massless splice from the left. The right-hand string has four times the mass per unit length of the left. Both sides are under equal tension. Only the incident pulse is shown.',187,<>
    {axis(27,105,391,105)}
    {path('M42 105H82C113 105 111 53 137 53S165 105 192 105H247',2.5)}
    {path('M247 105H383',5)}
    {circle(247,105,5,wash)}
    {arrow(147,29,227,29,motion)}
    {label(124,134,'μ')}{label(318,134,'4μ')}
    {label(316,70,'Splice',gray)}
    {path('M254 99L277 70H282',1,gray)}
    {label(210,171,'Same tension',gray)}
  </>),
  assignment:drawing('Two sensors on a spliced line',
    'The first sensor sits three meters before the splice and records incident and returning edges 0.120 s apart. The second is 4.50 m past the splice. Its first transmitted edge is timed against the first incident edge at the left sensor.',239,<>
    {path('M28 118H388',2.4)}
    {circle(178,118,5,wash)}
    {label(177,93,'Splice')}
    {[58,358].map(x=><g key={x}>{rect(x-8,98,16,40,wash,ink,2)}{circle(x,118,3,red,red)}</g>)}
    {label(56,81,'A')}{label(358,81,'B')}
    {arrow(69,39,166,39,motion)}{label(180,44,'Incident',motion,'start')}
    {span(58,178,179,144,'3.00 m')}{span(178,358,179,144,'4.50 m')}
    {label(207,218,'A records both passes',gray)}
  </>)
} satisfies Figures
