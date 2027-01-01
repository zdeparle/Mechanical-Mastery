import {red,axis,arrow,drawing,green,ink,wash,gray,circle,rect,label,path,type Figures} from '../Ink'
import {guide,trace,tx,ty,axes} from '../Plane'

const x=(n:number)=>59+75*(n-4)
const y=(n:number)=>208-360*8/(n*(n+1))
export const model={edition:'1896be3ceea2', ...drawing('The boundary in the echo record',
  'A vertical dividing line marks the end of recording. The first missing echo, at index k, carries energy u. The following echoes have indices k + 1 and k + 2. Pulses indicate event order only, without an energy scale.',178,<>
  {label(96,32,'recorded',gray)}{label(277,32,'unrecorded',red)}
  {axis(150,12,150,139)}
  {arrow(22,105,401,105,ink,true,1.25)}
  {[42,106,192,270,348].map((x,i)=><g key={x} transform={`translate(${x} 105)`}>
    {path('M-12 0H-6L-3 -24L2 7L6 -12L9 0H12',1.9,i<2?ink:red)}
    {i>1&&label(0,29,['k','k + 1','k + 2'][i-2])}
  </g>)}
  {label(192,68,'u',red)}{label(210,165,'echo order only',gray)}
</>)}

export default {
  assignment:drawing('Mode contributions near the cutoff',
    'The smooth curve shows a decreasing positive profile f for the p = 3 model. Equal unit intervals lie on either side of the first omitted index N + 1. Dots are sampled values. The last included index is N.',240,<>
    {axes(50,185,16,403,50,185)}
    {path(trace(t=>[94+125*(t-4),185-112*(4/t)**3],3.72,6.3),2.4,green)}
    {[4,5,6].map((n,i)=>{const x=94+125*i,y=185-112*(4/n)**3;return <g key={n}>
      {guide(`M${x} ${y}V185`)}{circle(x,y,4,i===1?red:ink)}
      {tx(x,185,['N','N + 1','N + 2'][i])}
    </g>})}
    {label(26,22,'f(x)')}{label(393,206,'x')}
    {label(239,54,'first omitted',red)}{path('M239 61V93L221 120',1,red)}
    {label(213,231,'index near the cut',gray)}
  </>),
  'example-4':drawing('A tail after four corrections',
    'A decreasing profile passes through the correction values. Each of the first four omitted values, for n = 5 through 8, sets a rectangle’s height at the right end of a unit interval. The curve continues beyond the drawing.',250,<>
      {axes(59,208,18,400)}
      {label(69,25,'Correction (nm)',ink,'start')}
      {[5,6,7,8].map(n=><g key={n}>{rect(x(n-1),y(n),75,208-y(n),wash,gray)}</g>)}
      {path(trace(n=>[x(n),y(n)],4,8.37),2.3,green)}
      {[4,5,6,7,8].map(n=><g key={n}>{tx(x(n),208,String(n))}{circle(x(n),y(n),3.2,green,green)}</g>)}
      {ty(59,64,'0.4')}{ty(59,136,'0.2')}
      {label(392,231,'n')}
      {label(290,86,'8/[n(n + 1)]',green)}
      {path('M267 93L230 145',1,gray)}
    </>)
} satisfies Figures
