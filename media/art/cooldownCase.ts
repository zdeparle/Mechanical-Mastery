import {advanceThermal,enclosureParameters,heatLoss,heatTrace} from '../../src/rigs/heat'
import type {Illustration,Values} from '../storyboard'
import {section} from './engravedSection'
import {
  arrow,box,colors as C,dot,field,header,label,mix,opacity,
  path,phase,shape,smooth,value,type Point
} from './pen'

export const lastCoolingRate=(v:Values)=>{
  const T=advanceThermal(v,v.start,v.duration)
  return value(v.duration)+' s   /   '+value(heatLoss(v,T).air,1)+' W to the air'
}

/** The tracking mark ends at exactly the time where the machine shot picks up. */
export const coolingGap:Illustration=(c,p,_,v)=>{
  field(c)
  header(c,'Power off   /   constant airflow','Measure the gap to room temperature')
  const time=v.duration/2*phase(p,.12,.90)
  const x=(t:number)=>123+5.75*t,y=(T:number)=>510-(T-v.ambient)*4.8
  const T=advanceThermal(v,v.start,time)
  const temp=heatTrace(v).map(([t,T]):Point=>[x(t),y(T)])
  const a=x(time),b=y(T),base=y(v.ambient)
  label(c,'°C',83,176,31,C.grey,'center','mono')
  for(let t=20;t<=80;t+=20){
    const h=y(t)
    path(c,[[x(0),h],[x(v.duration),h]],C.rule,1.8,[7,10])
    label(c,String(t),88,h,30,C.grey,'right','mono')
  }
  path(c,[[x(0),y(80)-15],[x(0),base]],C.ink,2)
  for(let t=0;t<=v.duration;t+=30){
    path(c,[[x(t),base],[x(t),base+10]],C.ink,2.5)
    label(c,String(t),x(t),549,28,C.grey,'center','mono')
  }
  label(c,'Elapsed time  /  s',470,590,30,C.ink,'center')
  path(c,temp,C.warm,5)
  path(c,[[x(0),base],[x(v.duration),base]],C.teal,4,[14,8])
  path(c,[[a,base],[a,b]],C.paper,8)
  arrow(c,[a,base-4],[a,b+4],C.ink,'dimension',3,16)
  dot(c,a,b,8,C.warm)
  dot(c,a,base,7,C.teal)
  label(c,'Case',x(84),y(44),31,C.warm)
  label(c,'Air',x(105),base-24,28,C.teal)
  label(c,value(time,1)+' s',1209,211,38,C.ink,'right','mono')
  label(c,'Case',884,302,33,C.warm)
  label(c,value(T,1)+' °C',1210,302,38,C.warm,'right','mono')
  label(c,'Air',884,378,33,C.teal)
  label(c,value(v.ambient)+' °C',1210,378,38,C.teal,'right','mono')
  opacity(c,smooth(p,.22,.34),()=>{
    path(c,[[881,430],[1215,430]],C.ink,2)
    label(c,'Gap',884,482,35,C.ink)
    label(c,value(T-v.ambient,1)+' K',1210,482,41,C.ink,'right','mono')
  })
}

/** The single-node model has one temperature. Exposed surfaces, including
 * the two sides of each fin, give the effective area used in h A. */
export const coolingLaw:Illustration=(c,p,_,v)=>{
  field(c)
  header(c,'Convection only   /   uniform case temperature','Cooling power at shutdown')
  const G=enclosureParameters(v).conductance
  const A=G/v.h
  const fins:Point[]=[[78,407]]
  for(let i=0;i<7;i++){
    const x=105+i*68
    fins.push([x,407],[x,277],[x+21,277],[x+21,407])
  }
  fins.push([571,407],[571,447],[78,447])
  section(c,fins,'#f3d6be',12,1,'#c19778')
  shape(c,[[104,447],[543,447],[543,535],[104,535]],'#efe1ce',C.ink,3)
  label(c,'Case   '+value(v.start)+' °C',322,493,36,C.ink,'center','mono')
  const paint=smooth(p,.02,.20)
  const edge=fins.slice(0,-2)
  const length=edge.slice(1).reduce((a,[x,y],i)=>a+Math.hypot(x-edge[i][0],y-edge[i][1]),0)
  path(c,edge,C.warm,5,[Math.max(.001,length*paint),length+1])
  label(c,'Air   '+value(v.ambient)+' °C',329,186,33,C.teal,'center','mono')
  for(let i=0;i<6;i++){
    const x=149+i*68
    arrow(c,[x,389],[x,389-163*smooth(p,.26+.009*i,.41+.009*i)],C.warm,'load',3.5,15)
  }
  const x=672,r=1215
  label(c,'Effective area',x,209,32,C.ink)
  label(c,A.toFixed(3)+' m²',r,209,36,C.ink,'right','mono')
  opacity(c,smooth(p,.25,.35),()=>{
    label(c,'h',x,288,41,C.ink,'left','display')
    label(c,value(v.h)+' W/(m²·K)',r,288,36,C.ink,'right','mono')
  })
  opacity(c,smooth(p,.50,.62),()=>{
    path(c,[[x,336],[r,336]],C.rule)
    label(c,'h A',x,389,42,C.ink,'left','display')
    label(c,value(G)+' W/K',r,389,43,C.ink,'right','mono')
  })
  opacity(c,smooth(p,.72,.83),()=>{
    label(c,value(G)+' W/K × '+value(v.start-v.ambient)+' K',x,476,36,C.warm,'left','mono')
    label(c,'= '+value(heatLoss(v,v.start).air)+' W',x,541,46,C.warm,'left','mono')
  })
}

export const oneTau:Illustration=(c,p,_,v)=>{
  field(c)
  header(c,'Power off   /   constant airflow','What remains after one time constant?')
  const {capacity,conductance:G,tau}=enclosureParameters(v)
  const first=advanceThermal(v,v.start,tau)-v.ambient
  label(c,'Heat capacity',62,211,33,C.ink)
  label(c,value(capacity)+' J/K',65,279,46,C.warm,'left','mono')
  opacity(c,smooth(p,.25,.36),()=>{
    path(c,[[63,326],[461,326]],C.ink,3)
    label(c,value(G)+' W/K',64,377,46,C.teal,'left','mono')
    label(c,'Conductance',62,439,33,C.ink)
  })
  opacity(c,smooth(p,.46,.58),()=>{
    label(c,'τ = '+value(tau)+' s',63,544,49,C.ink,'left','mono')
    path(c,[[535,199],[535,582]],C.rule,2)
  })
  label(c,'Excess above the air',633,208,37,C.ink,'left','display')
  const time=tau*smooth(p,.59,.83)
  const excess=advanceThermal(v,v.start,time)-v.ambient
  const x=635,w=550,y=321
  const width=(d:number)=>w*d/(v.start-v.ambient)
  label(c,value(time,1)+' s',x,276,33,C.ink,'left','mono')
  label(c,value(excess,1)+' K',x+w,276,39,C.warm,'right','mono')
  box(c,x,y,w,98,'#efe5d9')
  section(c,[[x,y],[x+width(excess),y],[x+width(excess),y+98],[x,y+98]],'#f1b899',14,-1,'#b66b48',C.warm,2.4)
  path(c,[[x,y],[x+w,y],[x+w,y+98],[x,y+98],[x,y]],C.ink,2)
  opacity(c,smooth(p,.80,.90),()=>{
    const end=x+width(first)
    arrow(c,[x,y+127],[end,y+127],C.ink,'dimension',2.8,14)
    label(c,'≈ '+value(100*first/(v.start-v.ambient),0)+'% remains',x,525,42,C.warm,'left','mono')
  })
}

/** At an unpowered ambient start each trial has an identically zero
 * right-hand side. Use the same time and temperature scales for both starts. */
export const identifyFlow:Illustration=(c,p,_,v)=>{
  field(c)
  header(c,'Fitting the film coefficient   /   no heat input','Which start separates the curves?')
  const trials=[[5,C.violet,[6,7]],[v.h,C.ink,[]],[60,C.warm,[15,7]]] as const
  const shown=smooth(p,.52,.68)
  for(const [side,T] of [[0,v.start],[1,80]]){
    const left=105+side*614,right=left+464
    const x=(t:number)=>left+t*(right-left)/v.duration,y=(temp:number)=>477-(temp-v.ambient)*3.72
    opacity(c,side?shown:1,()=>{
      label(c,'Start at '+value(T)+' °C',left,196,35,C.ink,'left','display')
      label(c,'°C',left-19,201,27,C.grey,'right','mono')
      path(c,[[left,236],[left,497],[right,497]],C.ink,2.4)
      for(const t of [v.ambient,50,80]){
        path(c,[[left,y(t)],[right,y(t)]],C.rule,1.6,[6,9])
        label(c,value(t),left-18,y(t),28,C.grey,'right','mono')
      }
      label(c,'0',left,526,27,C.grey,'center','mono')
      label(c,value(v.duration)+' s',right,526,27,C.grey,'right','mono')
      const q=side?phase(p,.57,.86):1
      for(const [i,[h,color,dashes]] of trials.entries()){
        const params={...v,h,start:T}
        const t=v.duration*q
        const pts:Point[]=heatTrace(params).filter(a=>a[0]<t).map(([s,u]):Point=>[x(s),y(u)])
        pts.push([x(t),y(advanceThermal(params,T,t))])
        // On the flat trace all three strokes share the same centerline.
        opacity(c,side||i===1?1:smooth(p,.14+i*.07,.25+i*.07),()=>{
          path(c,pts,color,side?4.3:9-i*2.5,[...dashes])
          dot(c,...pts.at(-1)!,5,color)
        })
      }
    })
  }
  for(const [i,[h,tone,dashes]] of trials.entries()){
    const x=57+314*i
    path(c,[[x,588],[x+70,588]],tone,4.5,[...dashes])
    label(c,'h = '+value(h),x+95,588,33,tone,'left','mono')
  }
  label(c,'W/(m²·K)',1210,588,33,C.ink,'right','mono')
}

/** One minute is a sample on the curve, not its asymptote. The longer
 * prediction uses the identical constant-power law for another four minutes. */
export const poweredLimit:Illustration=(c,p,_,v)=>{
  field(c)
  header(c,'Constant input   /   original airflow','The case settles above room temperature')
  const G=enclosureParameters(v).conductance
  const T=v.ambient+v.power/G
  const x=(t:number)=>105+1.99*t,y=(z:number)=>515-(z-v.ambient)*4.65
  const length=300
  const marker=v.duration
  label(c,'°C',74,186,30,C.ink,'center','mono')
  path(c,[[x(0),y(v.start)-16],[x(0),y(v.ambient)],[x(length),y(v.ambient)]],C.ink,2.2)
  for(const t of [v.start,T,v.ambient]){
    label(c,String(t),78,y(t),30,t===T?C.warm:C.ink,'right','mono')
  }
  for(const t of [0,marker,length])label(c,value(t)+' s',x(t),565,29,C.grey,'center','mono')
  const progress=smooth(p,.13,.84)
  const end=length*progress
  const at=(t:number):Point=>[x(t),y(advanceThermal(v,v.start,t))]
  path(c,[[x(0),y(T)],[x(length),y(T)]],C.warm,2.8,[12,8])
  path(c,Array.from({length:81},(_,i)=>at(i*Math.min(end,marker)/80)),C.ink,5)
  if(end>marker){
    path(c,Array.from({length:81},(_,i)=>at(mix(marker,end,i/80))),C.ink,4,[8,7])
    path(c,[at(marker),[x(marker),y(v.ambient)]],C.grey,2,[6,6])
  }
  dot(c,...at(Math.min(end,marker)),7,C.ink)
  opacity(c,smooth(p,.33,.48),()=>label(c,'Continued operation',399,331,28,C.grey))
  const left=788
  label(c,'Power in',left,222,34,C.ink)
  label(c,value(v.power)+' W',1217,222,38,C.ink,'right','mono')
  opacity(c,smooth(p,.31,.48),()=>{
    label(c,'At equilibrium',left,309,38,C.ink,'left','display')
    label(c,value(v.power)+' W ÷ '+value(G)+' W/K',left,380,35,C.ink,'left','mono')
    label(c,'= '+value(T-v.ambient)+' K above air',left,448,34,C.ink,'left','mono')
    label(c,value(v.ambient)+' °C + '+value(T-v.ambient)+' K',left,516,35,C.warm,'left','mono')
    label(c,'= '+value(T)+' °C',left,574,40,C.warm,'left','mono')
  })
}
