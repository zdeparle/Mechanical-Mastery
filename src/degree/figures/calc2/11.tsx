import {drawing,green,ink,wash,gray,circle,rect,label,path,type Figures} from '../Ink'
import {trace,tx,ty,axes} from '../Plane'

const x=(n:number)=>59+75*(n-4)
const y=(n:number)=>208-360*8/(n*(n+1))
export default {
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
