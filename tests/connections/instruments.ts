// Engineering references are intentionally independent of the exercise records.
export type ProofAnswer={value:number,slips:number[]}|{correct:number}
type Pair=()=>[ProofAnswer,ProofAnswer]
const n=(value:number,...slips:number[]):ProofAnswer=>({value,slips})
const option=(candidates:number[],result:number):ProofAnswer=>{
  const matches=candidates.flatMap((v,i)=>Math.abs(v-result)<1e-8?[i]:[])
  if(matches.length!==1)throw Error('Expected one matching option')
  return {correct:matches[0]}
}
function integral(f:(x:number)=>number,a:number,b:number){
  const N=1024,h=(b-a)/N
  let s=0
  for(let i=0;i<N;i++){
    const left=a+i*h
    s+=h*(f(left)+4*f(left+h/2)+f(left+h))/6
  }
  return s
}
function root(f:(x:number)=>number,a:number,b:number){
  if(f(a)*f(b)>0)throw Error('Root outside bracket')
  for(let i=0;i<65;i++){
    const x=(a+b)/2
    if(f(x)===0)return x
    if(f(a)*f(x)>0)a=x
    else b=x
  }
  return (a+b)/2
}
export const proofs:Record<string,Pair>={
  'physics1/physics2':()=>{
    const couple=.024*.012
    // Equivalent coil with opposite active sides of length 25 mm, spaced 10 mm.
    const sideForce=60*.032*.025*.250
    const alpha=(-sideForce*.010-48e-6)/1.60e-6
    return [n((couple-48e-6)/1.60e-6,couple/1.60e-6,(couple/2-48e-6)/1.60e-6,-48e-6/1.60e-6),option([45,-45,-105,105],alpha)]
  },
  'calc3/physics2':()=>{
    const flux=(time:number)=>.020*integral(x=>.001*(-4+15*(x/.030)**2)+time*(-5+6*x/.030),0,.030)
    const derivative=(flux(.001)-flux(-.001))/.002
    return [n(1e6*flux(0),(-4+15/4)*.6,(-4+11)*.6/2,120e6*flux(0)),n(-120*derivative*1000,120*derivative*1000,-derivative*1000,120*5*.6)]
  },

  'calc2/thermo':()=>{
    const F=(x:number)=>60+900*x+27000*x*x
    const spring=integral(F,0,.04),gas=integral(x=>100000*.003+F(x),.02,.05)
    return [n(spring/.04,F(.04),.5*(F(0)+F(.04)),spring/.04-F(0)),n(60-gas,60-integral(F,.02,.05),60+gas,60-.03*300)]
  },
  'physics1/thermo':()=>{
    // Choose one velocity ramp consistent with the endpoint speeds and rise.
    const v=(t:number)=>1.60*t/2.50
    const meanPower=integral(t=>3*(9.81+1.60/2.50)*v(t),0,2.50)/2.50
    const margin=.00150*(44000+.5*(10**2-60**2))-4-5*9.81*1.20
    return [n(meanPower,3*9.81*2/2.5,3*9.81*v(2.5),meanPower*2.5),option([3.14,.515,-.515,5.765],margin)]
  },
  'chemistry/thermo':()=>{
    const ar=10/40,nitrogen=14/28,R=8.314,total=(ar+nitrogen)*R*300/.006/1000
    const h=integral(T=>28/28*(29+.010*(T-300))+4/40*20.8,300,400)
    const pv=(28/28+4/40)*R*100
    return [n(total*ar/(ar+nitrogen),total,total*nitrogen/(ar+nitrogen)),n(h-pv,h,h-pv-.1*(20.8-R)*100,(29+.1*20.8)*100-pv)]
  },

  'physics2/circuits':()=>{
    const scale=8.854e-12*.006
    const charge=(gap:number,V:number)=>scale*V/gap
    const volts=root(v=>charge(.00030,v)-charge(.00045,10),0,20)
    const current=root(i=>-2-100000*i-8,-.001,.001)
    return [n(volts,10*.45/.30,10),option([100,-80,80,-100],current*1e6)]
  },
  'diffeq/circuits':()=>{
    const t=.05,free=.1*Math.exp(-20*t)
    const driven=integral(s=>15*Math.exp(-20*s)*Math.exp(-20*(t-s)),0,t)
    const volts=(r:number)=>root(v=>integral(i=>.4/(r*i-v),0,.5)-.03,-10,-1)
    return [n(free+driven,(free+driven)*Math.exp(20*t),free,driven),n(volts(16),-volts(16),volts(8),-.4*.5/.03)]
  },
  'thermo/fluids':()=>{
    const Q=2/1000,mdot=Q*1000
    const q=root(q=>400+q-mdot*150,-500,500)
    const pressure=Q*48000,kinetic=mdot*(16-1)/2,gravity=mdot*9.81*2
    return [n(q,-q,400+mdot*150),n(pressure-gravity-kinetic,pressure,pressure-gravity,pressure-kinetic)]
  },
  'calc3/fluids':()=>{
    const disk=(f:(s:number)=>number)=>2*Math.PI*.060*.025*integral(r=>r*f(r*r),0,1)
    const volume=1000*disk(s=>8*(1-s)),out=1000*disk(s=>6*(1-s)*1.20*(1+.30*s))
    const wrongMean=1000*disk(s=>6*(1-s))*disk(s=>1.20*(1+.30*s))/disk(()=>1)
    return [n(volume,1000*disk(()=>8),1000*2*Math.PI*.060*.025*integral(r=>8*(1-r*r),0,1)),n(24-out,out,24-wrongMean,24-1000*disk(s=>6*(1-s)*1.20))]
  },
  'diffeq/fluids':()=>{
    const h=.002,U=.120,mu=.060
    // The centered second difference is exact on a quadratic profile.
    const mid=root(m=>(U-2*m)/(h/2)**2-40000,0,U)
    const dp=root(p=>integral(y=>p*(y-h)/mu,0,h)-U,-10000,0)
    return [n(mid,U/2,40000*(h/2)**2/2),option([-3.6,3.6,-1.8,1.8],dp/1000)]
  },

  'circuits/measure':()=>{
    const test=1/(1/4+1/1)
    // Divide the complex loaded admittance into the excitation current.
    const bare=(1/2500)/(2/2500)
    const observed=(1/2500)/Math.hypot(2/2500+1/5000,2*Math.PI*1000*100e-9)
    const dc=(1/2500)/(2/2500+1/5000)
    return [n(test,4+1,1),n(100*observed/bare,100*dc/bare,100*observed/dc)]
  },
  'statistics/measure':()=>{
    const cov=.25*2*3
    const sd=(x:number,y:number)=>Math.sqrt(4*x*x+9*y*y+2*x*y*cov)
    const variance=(9+4)+(4*9+4)-2*(2*9)
    const upper=18+2*Math.sqrt(variance)
    return [n(sd(1,1),Math.sqrt(4+9),sd(1,-1),2+3),option([32.56,36.87,23.66,26.25],Math.round(100*upper)/100)]
  },
  'computing/measure':()=>{
    const starts=new Map([['A',0],['B',80],['C',160],['D',240]])
    const stops=new Map([['D',260],['A',28],['C',184]])
    const total=[...stops].reduce((sum,[id,t])=>sum+t-starts.get(id)!,0)
    const first=50+49+53-42-40-45
    return [n(total/stops.size,total/starts.size,total),n((first+51-60)/4,first/3,first/4,(first+60-51)/4)]
  },

  'fluids/heat':()=>{
    const Re=(u:number,L:number,v:number)=>u*L/v
    const visc=(m:number,rho:number)=>root(mu=>Re(10,.4*m,mu*1e-6/rho)-Re(8,.4,1.6e-5),1,50)
    // Select a consistent full-scale width to reconstruct dimensional h.
    const L=.4,W=.5,k=.026,Nu=80/(L*W*20)*L/k
    const h=Nu*(.72*k)/(.60*L),area=L*W*.60**2
    return [n(visc(.60,1.50),visc(.60,1),visc(1,1.50)),n(h*area*25,Nu*k/L*area*25,h*area*20,h*L*W*25)]
  },
  'numerical/heat':()=>{
    const step=(v:number,dt:number)=>v-18*v*dt
    const old=80,lap=((40-old)-(old-30))/(.001**2)
    const next=old+1e-5*lap*.06
    return [n(step(step(30,.08),.08),30*Math.exp(-18*.16),step(30,.16)),option([53,26,35,50],next)]
  },
  'thermo/heat':()=>{
    const vapor=root(m=>.030*m+.001*(2-m)-.0252,0,2)
    const m=root(m=>m*200+.1*1.5*4-12,0,.1)
    return [n(100*vapor/2,100*vapor*.030/.0252,100*.0252/.030/2),n(100*m/.1,100*12/.1/200,100*(12+.1*1.50*4)/.1/200,100*12/.1/(200+1.5*4))]
  },

  'controls/mechatronics':()=>{
    const step=(z:number,e:number,old:number,limit:number)=>{
      const request=z+e
      const u=Math.max(-2,Math.min(2,Math.max(old-limit,Math.min(old+limit,request))))
      // Use directional inequalities to keep the boundary comparison explicit.
      const freeze=(request>u&&e>0)||(request<u&&e<0)
      return {u,z:freeze?z:z+.20*e}
    }
    const bench=step(-1.70,-.30,0,Infinity)
    const first=step(.90,.50,.20,.40)
    const second=step(first.z,-.10,first.u,.40)
    const unlimited=step(.90,.50,.20,Infinity)
    return [option([-1.76,-1.70,-1.64,-2.06],bench.z),n(second.u,unlimited.z-.1,second.z-.1,first.u)]
  },
  'measure/mechatronics':()=>{
    const frequencies=[1050,150,750,900],fs=3600/2
    const folded=frequencies.find(f=>f<=fs/2&&[0,1,2,3].every(j=>Math.abs(Math.cos(2*Math.PI*j*f/fs)-Math.cos(2*Math.PI*j*2550/fs))<1e-10))
    const read=(v:number)=>1.20+.20*(v-1.20)
    const high=read(3.4),low=read(.2)
    return [option(frequencies,folded!),n(1000*(read(high)-read(low)),1000*(high-low),1000*(read(high)-1.2),1000*(1.2-read(low)))]
  },
  'heat/energy':()=>{
    const coldExit=root(t=>10*(440-320)-6*(t-150),150,440)
    const effect=(coldExit-150)/(440-150)
    const blend=460-1500/10
    const fraction=(active:number)=>root(f=>active*(1-f)+460*f-blend,0,1)
    const bypass=fraction(270)
    return [option([41,31,59,69],Math.round(100*effect)),n(100*bypass,100*(1-bypass),100*fraction(250))]
  },
  'thermo/energy':()=>{
    const ideal=(374-290)*.4
    const p=root(p=>p*.75-ideal,0,100)
    const flow=(eta:number)=>.4+.2*(eta-.72)/.08
    const actual=(eta:number)=>flow(eta)*(.96)/Math.sqrt(432/300)
    const eta=root(e=>actual(e)-.44,.72,.80)
    const wrongE=root(e=>flow(e)-.44,.72,.80)
    return [n(p,ideal*.75,ideal),n(root(p=>p*eta-.44*93.6,0,100),flow(eta)*93.6/eta,.44*93.6/wrongE,.44*93.6*eta)]
  },

  'fluids/aero':()=>{
    const force=.45*24-2*.225*16*Math.cos(Math.PI/3)
    const drag=(u:number)=>1.2*.040*u*(22-u)
    const loss=(spread:number)=>2*drag(18)-drag(18-spread/2)-drag(18+spread/2)
    const spread=root(s=>loss(s)-.384,0,7.99)
    return [option([-7.2,10.8,7.2,3.6],force),n(spread,spread/2,root(s=>loss(s)/2-.384,0,7.99))]
  },
  'numerical/aero':()=>{
    const b=.6,c=.4
    const pressure=(x:number,a:number,m:number,z:number)=>2*a*(x-.5)*(x-1)-4*m*x*(x-1)+2*z*x*(x-.5)
    const force=b*c*integral(x=>pressure(x,36,84,-12),0,1)
    const moment=(m:number,z:number)=>b*c*c*integral(x=>(.25-x)*pressure(x,100,m,z),0,1)
    const mid=(torque:number,z=-30)=>root(m=>moment(m,z)+torque,-100,200)
    return [n(force,b*c*(36+2*84-12)/4,b*c*84,force/(b*c)),n(mid(1.040),mid(-1.040),4*mid(1.040),mid(1.040,30))]
  },
}
