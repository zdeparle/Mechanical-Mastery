import {drawing,green,ink,circle,label,path,type Figures} from '../Ink'
import {trace,guide,tx,ty,axes,rise} from '../Plane'

const reciprocal=(u:number)=>[56+310*u,199-140/(1+u)] as const
const asymptote=(u:number)=>[54+151*(2-u*u),202-38/u] as const
export default {
  'example-1':drawing('A singular endpoint',
    'The dimensionless function rises without bound as x approaches two from the left. The vertical broken line at two is excluded. A finite plot shows only part of the rise.',241,<>
      {axes(54,202,18,398)}
      {guide('M356 202V16')}
      {label(68,31,'1/√(2 − x)',ink,'start')}
      {path(trace(asymptote,Math.SQRT2,.21,145),2.4,green)}
      {ty(54,164,'1')}{ty(54,126,'2')}{ty(54,88,'3')}{ty(54,50,'4')}
      {tx(54,202,'0')}{tx(205,202,'1')}{tx(356,202,'2')}{label(399,224,'x')}
    </>),
  'example-3':drawing('Four panels on a curved profile',
    'Four equal subintervals divide the domain from zero to one. Solid dots lie on y = 1/(1 + x) at the five panel boundaries. No interpolation rule has been applied.',238,<>
      {axes(56,199,23,398)}
      {label(73,27,'y = 1/(1 + x)',green,'start')}
      {ty(56,129,'0.5')}{ty(56,59,'1')}
      {path(trace(reciprocal,0,1),2.3,green)}
      {[0,.25,.5,.75,1].map((u,i)=>{const [x,y]=reciprocal(u);return <g key={u}>
        {i>0&&guide('M'+x+' '+y+'V199')}{circle(x,y,3.6,green,green)}
        {tx(x,199,String(u))}
      </g>})}
      {label(399,222,'x')}
    </>),
  'problem-3':drawing('Five signed velocity readings',
    'Five equally spaced samples are shown without a connecting curve. At times zero, one half, one, one and a half, and two seconds the velocities are 0, 2, 3, −1 and −2 m/s respectively.',251,<>
      {axes(61,144,20,401,43,230)}
      {label(75,26,'v (m/s)',ink,'start')}
      {label(338,98,'Time (s)')}
      {[3,2,1,-1,-2].map(v=><g key={v}>{ty(61,144-34*v,String(v))}</g>)}
      {[0,2,3,-1,-2].map((v,i)=>{
        const x=61+i*77,y=144-34*v
        return <g key={i}>
          {v!==0&&guide('M61 '+y+'H'+x+'V144')}{tx(x,144,String(i/2),i===3? -10:22)}
          {circle(x,y,4.5,green,green)}
        </g>
      })}
    </>)
} satisfies Figures
