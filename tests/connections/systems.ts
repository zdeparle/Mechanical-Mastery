type Result={value:number,slips:number[]}|{correct:number}
type Proof=()=>[Result,Result]
const numeric=(value:number,...slips:number[]):Result=>({value,slips})
const selected=(correct:number):Result=>({correct})
const close=(a:number,b:number,tolerance=1e-10)=>Math.abs(a-b)<=tolerance*Math.max(1,Math.abs(a),Math.abs(b))
const unique=(possible:boolean[])=>{
 const answers=possible.flatMap((ok,i)=>ok?[i]:[])
 if(answers.length!==1)throw Error('Expected exactly one valid choice')
 return selected(answers[0])
}
export const proofs:Record<string,Proof>={
 'calc2/calc3':()=>{
  const r=.240
  const travel=(a:number,b:number)=>r*(b-a)*(Math.abs(3-2*a)+Math.abs(3-2*b))/2
  const forward=travel(1,1.5),reverse=travel(1.5,2)
  const angle=2.25
  const vx=0,vy=0,vz=-.4,ax=2*r*Math.sin(angle),ay=-2*r*Math.cos(angle)
  return [
   numeric(forward+reverse,forward-reverse,forward),
   numeric(Math.hypot(vx,vy,vz)**3/Math.hypot(-vz*ay,vz*ax),r,Math.hypot(vx,vy))
  ]
 },
 'calc2/linear':()=>{
  let sum=0
  for(let pass=10;pass>1e-15;pass*=.6)sum+=pass
  const total=.40+.30
  const det=.40*.50-.30*.20
  return [numeric(sum,10,sum-10),unique([1/5,7/10,2/7,2/5].map(k=>close(total**2*k,det)))]
 },
 'calc3/diffeq':()=>{
   const at=(x:number)=>3*x+1
   const d=2
   const work=(at(0)+at(d))*d/2
   const envelope=(x:number)=>x*(3*x-x/2)
   const candidates=[Math.sqrt(6),6/Math.sqrt(5),3,3*Math.sqrt(2/7)]
   return [numeric(work,work+1,d*3*d/2),unique(candidates.map(x=>close(envelope(x),3*(2*3))))]
 },
 'linear/diffeq':()=>{
   const rate=(x:number,y:number)=>[-3*x,2*x-2*y]
   const starts=[[1,2],[0,1],[2,-1],[1,-2]]
   let lo=0,hi=2
   // Search for the zero derivative of the propagated second coordinate.
   for(let k=0;k<80;k++){
    const t=(lo+hi)/2
    const velocity=3*Math.exp(-3*t)-2*Math.exp(-2*t)
    if(velocity>0)lo=t
    else hi=t
   }
   return [unique(starts.map(([x,y])=>rate(x,y).every((z,i)=>z===-3*[x,y][i]))),numeric((lo+hi)/2,1/3,1/2)]
 },
 'statics/dynamics':()=>{
   const weight=18*10,stop=weight*.4/.6
   // About G, the pin supplies a clockwise moment and P = W + m a_G.
   const torque=18
   const y=(weight+18*.4*torque/.72)/(1+18*.4*.4/.72)
   return [numeric(weight-stop,stop,weight),numeric((y-weight)/18/.4,(torque-.4*weight)/.72,-(torque+.4*weight)/3.6)]
 },
 'diffeq/dynamics':()=>{
   const m=5,c=20,p=180
   const f=(v:number)=>(p/v-c*v)/m
   let v=2
   const h=.25/1000
   for(let i=0;i<1000;i++){
     const a=f(v),b=f(v+h*a/2),d=f(v+h*b/2),e=f(v+h*d)
     v+=h*(a+2*b+2*d+e)/6
   }
   let lo=0,hi=1
   for(let i=0;i<80;i++){
     const t=(lo+hi)/2
     if(3*Math.exp(-c*t/m)>1.5)lo=t
     else hi=t
   }
   return [numeric((lo+hi)/2,1.5/(c*3/m),m/c),numeric(v,Math.sqrt(4+2*p*.25/m),Math.sqrt(p/c))]
 },
 'computing/numerical':()=>{
   const x=[1,2,2.5,3.5],r=[-8,-3,.25,8.25]
   const left=Math.max(...x.filter((v,i)=>r[i]+.50<0))
   const right=Math.min(...x.filter((v,i)=>r[i]-.50>0))
   const G=(x:number)=>x-.10*(x*x+4*x-18)
   const check=[[2.6,2.7,.2],[2.6,2.7,.1],[2,3,.2],[2,3,1]]
   // Centered secants are exact for this quadratic.
   const slope=(x:number)=>(G(x+.25)-G(x-.25))/.50
   return [numeric(right-left,x[2]-x[1],x[3]-x[0]),unique(check.map(([a,b,k])=>close(G(2),a)&&close(G(3),b)&&close(k,Math.max(Math.abs(slope(2)),Math.abs(slope(3))))))]
 },
 'linear/numerical':()=>{
   const old=[3,-4,7],mean=(x:number[])=>x.reduce((a,b)=>a+b)/x.length
   function fit(t:number[],y:number[]){
     const tm=mean(t),ym=mean(y)
     const slope=mean(t.map((u,i)=>(u-tm)*(y[i]-ym)))/mean(t.map(u=>(u-tm)**2))
     return ym-slope*tm
   }
   const weighted=[2,2,2,2,5,4]
   return [numeric(mean(old),-mean(old),old[0]),numeric(fit([0,0,0,0,1,2],weighted),mean(weighted),fit([0,1,2],[2,5,4]))]
 },
 'diffeq/numerical':()=>{
   const k=100,c=8
   const rate=c/2
   const h=.10
   const pair=[1-h*rate,Math.sqrt(k-rate**2)*h]
   const forward=Math.hypot(...pair)>1
   const backward=1/Math.hypot(2-pair[0],pair[1])>1
   return [numeric(Math.log(1/3)/(-rate),Math.log(3)/c,Math.log(3)/Math.sqrt(k)),unique([[false,false],[true,false],[false,true],[true,true]].map(([a,b])=>a===forward&&b===backward))]
 },
 'calc2/statistics':()=>{
   function integrate(f:(t:number)=>number,end:number){
     let sum=0
     const n=1024
     for(let i=0;i<=n;i++)sum+=f(i*end/n)*(i===0||i===n?1:i%2?4:2)
     return sum*end/(3*n)
   }
   const moment=integrate(t=>t*4*Math.exp(-2*t),1)
   const limited=integrate(t=>Math.exp(-3*t),.5)
   return [numeric(moment/integrate(t=>4*Math.exp(-2*t),1),1/2,moment/2),numeric(limited,1/3,integrate(t=>3*t*Math.exp(-3*t),.5))]
 },
 'computing/statistics':()=>{
   const avg=(a:number[])=>a.reduce((sum,t)=>sum+t,0)/a.length
   const obs=[[12,14],[null,18]].map(a=>a.filter((x):x is number=>x!==null))
   const second=[[10,13,16],[22],[12,18]]
   return [
    unique([[13,2,18,1],[13,2,9,2],[14,1,18,1],[13,2,18,2]].map(([a,b,c,d])=>avg(obs[0])===a&&obs[0].length===b&&avg(obs[1])===c&&obs[1].length===d)),
    numeric(avg(second.map(avg)),avg(second.flat()),avg(second.map(r=>r.at(-1)!)))
   ]
 },
 'dynamics/vibrations':()=>{
   const a=.025
   const dx=(q:number)=>2*a*Math.sin(q/2)**2
   const V=(q:number)=>200*dx(q)+1500*dx(q)**2
   const h=1e-5,theta=Math.PI/6
   const curvature=(V(h)-2*V(0)+V(-h))/h**2
   const torque=360*(dx(theta+h)-dx(theta-h))/(2*h)
   return [numeric(torque,-torque,360*a),numeric(Math.sqrt(curvature/.08),0,a*Math.sqrt(3000/.08))]
 },
 'linear/vibrations':()=>{
   const inPhase=(900-300-300+1500)/(1+2)
   const diag=1400-2*20**2,off=-500
   const det=diag**2-off**2
   const u=(8*diag+4*off)/det,v=(-4*diag-8*off)/det
   return [numeric(Math.sqrt(inPhase),inPhase,Math.sqrt(900)),numeric(1000*(u-v),500*(u-v),1000*(8+4)/(1400+500))]
 },
 'numerical/vibrations':()=>{
   const h=.002,e=.20e-6
   let speed=0,force=0
   for(const x of [-e,e])for(const y of [-e,e])for(const z of [-e,e]){
     const left=(y-x)/h,right=(z-y)/h
     speed=Math.max(speed,1000*Math.abs((left+right)/2))
     force=Math.max(force,Math.abs(.2*(right-left)/h+1e5*y))
   }
   return [numeric(speed,speed*2,speed/Math.SQRT2),unique([.040,.060,.020,.010].map(a=>close(a,force)))]
 },
 'circuits/controls':()=>{
   const C=8e-6
   const phase=(r:number,w:number)=>{
    const a=1/(w*C),d=r**2+a**2
    return Math.atan2(-a*r/d,a*a/d)*180/Math.PI
   }
   const lag=phase(2500,30)
   const choices=[1400,1600,1800,2500]
   const best=Math.max(...choices.filter(r=>90+phase(r,75)>=45))
   return [numeric(lag,-lag,90+lag),unique(choices.map(r=>r===best))]
 },
 'dynamics/controls':()=>{
   const J=.4,w0=15,w1=25
   const deltaAngularMomentum=J*(w1-w0)
   const work=(w1+w0)/2*deltaAngularMomentum
   const b=.25,p=100
   // In kinetic energy, the constant power source gives an exact affine ODE.
   const rate=(E:number)=>p-2*b*E/J
   const decay=rate(0)-rate(1)
   return [numeric(work,(w1-w0)*deltaAngularMomentum/2,work+J*w0*w0/2),numeric(1/decay,J/b,decay)]
 },
 'linear/controls':()=>{
   const y=([a,b,c]:number[])=>[a+b,b+c,-a-3*b]
   const invisibles=[[1,1,-1],[1,0,-1],[-1,1,1],[1,-1,1]].map(x=>y(x).slice(0,2).every(v=>v===0))
   const x=[5,3,4]
   if(!y(x).every((v,i)=>v===[8,7,-14][i]))throw Error('state')
   const det=1*3-1
   if(det===0)throw Error('rank')
   return [unique(invisibles),numeric(x[2],x[1],x[0])]
 },
 'statistics/practice':()=>{
   const HH=(25*80*80+75*20*20)/1e6, H=(25*80+75*20)/1e4
   // Out of 20 batches, 6 high and 2 low are damp, 3 high and 9 low are dry.
   const cost=(finishHigh:boolean,finishLow:boolean)=>((finishHigh?9*6:6*18)+(finishLow?11*6:2*18))/20
   const fixed=Math.min(cost(false,false),cost(true,true))
   const best=Math.min(fixed,cost(false,true),cost(true,false))
   return [numeric(HH/H,H,HH),numeric(fixed-best,fixed-8*6/20,cost(false,false)-best)]
 },
 'manufacture/practice':()=>{
   const charge=(4*6+3)/3
   const initial=(sale:number)=>((sale+5*(1320-1100))/1.1+5*(1320-1100))/1.1
   return [unique([9.00,7.00,9.33,8.33].map(n=>close(n,charge))),numeric(initial(110),2*220*5+110,initial(0))]
 },
 'mechatronics/robotics':()=>{
   const decode=(start:number,end:number,bound:number)=>{
    const x=[]
    for(let d=-bound;d<=bound;d++)if((start+d+256)%256===end)x.push(d)
    if(x.length!==1)throw Error('wrap')
    return x[0]
   }
   let ms=0
   for(;ms<1000;ms++){
    const n=Math.floor((ms+1)*360/1000)
    const codes=new Set(Array.from({length:2*n+1},(_,i)=>(i-n+256)%256))
    if(codes.size<2*n+1)break
   }
   const yaw=(decode(41,18,99)-decode(244,54,99))*.5/.4
   return [numeric(ms,ms+1,Math.floor(256000/360)),numeric(-120-yaw,yaw+120,yaw)]
 },
 'dynamics/robotics':()=>{
   const a=Math.atan2(.24,.18),r=.3
   const contribution=r*2,slide=-.2*Math.sin(a)
   const pairs=[[.06,-.8],[.10,2/3],[0,-1],[.10,-2/3]]
   const min=(.3-.1)/r
   return [numeric(slide+contribution,contribution,slide),unique(pairs.map(([s,w])=>Math.abs(s)<=.1&&Math.abs(w)<=.8&&close(s-r*w,.3)&&close(Math.abs(w),min)))]
 },
 'capstone1/capstone2':()=>{
   const offsets=[-.040,.040],local=[-.010,.010]
   const observed=[-.040,-.020,.030]
   let abs=0,span=0,maxGap=0
   for(const b of offsets)for(const p of local)for(const q of local)for(const r of local){
    const trueErr=observed.map((x,i)=>x-b-[p,q,r][i])
    abs=Math.max(abs,...trueErr.map(x=>Math.abs(x)))
    span=Math.max(span,Math.max(...trueErr)-Math.min(...trueErr))
    maxGap=Math.max(maxGap,(b+p)-(b+q))
   }
   const both=[[true,true],[false,true],[true,false],[false,false]]
   return [numeric(10.050-maxGap,10.050-.010,10.050),unique(both.map(([x,y])=>x===(abs<=.100)&&y===(span<=.080)))]
 },
 'practice/capstone2':()=>{
   const duration=(n:number,start:number,clearance:number)=>Math.max(Math.max(7,start+n)+2,start+n+clearance)+1
   const longest=(start:number,c:number)=>{
    let lo=0,hi=13
    for(let i=0;i<64;i++){
     const h=.5*(lo+hi)
     if(duration(h,start,c)<=13)lo=h
     else hi=h
    }
    return lo
   }
   // Fixed excitation, measured responses on the revision, independent acceptance.
   const design=[[1,2,1],[0,2,1],[1,1,1],[1,2,0]]
   return [numeric(longest(3,3),longest(3,0),longest(7,3)),unique(design.map(([fixed,count,heldOut])=>fixed===1&&count===2&&heldOut===1))]
 },
 'mechatronics/capstone2':()=>{
   const clock=(bits:number,start:number)=>start+18*bits/200+.45
   const frames:[[string,number],[string,number],[string,number]]=[['B',25.5],['A',29],['B',26]]
   const ok=frames.map(([k,t])=>k==='B'&&[1,2].every(d=>30+d-t<=6))
   return [numeric(clock(10,.35),clock(10,0),clock(8,.35)),unique([...ok,!ok.includes(true)])]
 },
}
