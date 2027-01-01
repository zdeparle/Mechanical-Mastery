import {wash,red,gray,axis,span,drawing,green,ink,circle,label,path,type Figures} from '../Ink'
import {trace,guide,tx,ty,axes,rise} from '../Plane'

const reciprocal=(u:number)=>[56+310*u,199-140/(1+u)] as const
const asymptote=(u:number)=>[54+151*(2-u*u),202-38/u] as const
export const model={edition:'2fc1f2a1b965', ...drawing('The last reading and the unobserved tail',
  'The sample window runs from zero to T. Five panels illustrate the spacing, with vertical error bars at both ends of each panel. Beyond T the two dashed curves mark positive and negative speed bounds, not a measured path.',226,<>
  {axes(47,124,13,403,29,186)}
  {label(27,26,'V')}{label(400,146,'t')}
  {path('M47 87L89 47L131 65L173 118L215 150L257 105',2.1,green)}
  {[87,47,65,118,150,105].map((y,i)=><g key={i} transform={`translate(${47+i*42} ${y})`}>
    {path('M0 -10V10M-4 -10H4M-4 10H4',1.3,ink)}
    {circle(0,0,3,ink)}
  </g>)}
  {guide('M257 17V186')}
  {[1,-1].map(s=><g key={s}>{path(trace(x=>[x,124+s*84*(210/(x-47))**4],257,394),1.8,red,'none','6 4')}</g>)}
  {label(326,45,'tail bound',red)}{path('M323 51L295 79',1.1,red)}
  {label(47,148,'0')}{label(246,147,'T')}{label(132,35,'±d')}
  {span(47,257,211,168,'recorded window')}
</>)}

export default {
  assignment:drawing('Power inside and beyond the sample window',
    'The exponential power trace starts at 10 W and decays continuously. A vertical cut separates equally spaced retained readings from the dashed continuation. The sketch shows the sampling pattern only. Choose the cutoff and panel count.',218,<>
    {axes(64,165,13,401,45,180)}
    {label(26,22,'P (W)')}{ty(64,42,'10')}{label(392,190,'t (s)')}
    {path(trace(t=>[64+49*t,165-123*Math.exp(-t/2)],0,4)+'V165H64Z',1,gray,wash)}
    {path(trace(t=>[64+49*t,165-123*Math.exp(-t/2)],0,4),2.3,green)}
    {path(trace(t=>[64+49*t,165-123*Math.exp(-t/2)],4,6.6),2,red,'none','6 4')}
    {Array.from({length:9},(_,i)=><g key={i}>
      {i>0&&guide('M'+(64+24.5*i)+' 165V'+(165-123*Math.exp(-i/4)))}
      {circle(64+24.5*i,165-123*Math.exp(-i/4),3,ink)}
    </g>)}
    {axis(260,38,260,170)}
    {label(260,28,'cutoff?')}{label(327,108,'tail',red)}{path('M327 114V137L312 151',1,red)}
    {span(64,260,201,169,'equal spacing')}
  </>),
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
