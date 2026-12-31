import type {Illustration} from '../storyboard'
import {result} from './general'
import {section} from './engravedSection'
import {
  arrow,box,colors as C,dot,field,gradient,header,label,mix,opacity,path,
  shape,smooth,value,withState,type Point
} from './pen'

/** Uniform straight fin with an insulated end. This example is scaled to the
 * prescribed efficiency, rather than inferring a fin length or a material. */
function finProfile(efficiency:number){
  // tanh(mL) / (mL) decreases from 1 to 0; the control starts at 0.1.
  let lo=0,hi=12
  for(let i=0;i<42;i++){
    const u=(lo+hi)/2
    if(Math.tanh(u)/u>efficiency)lo=u
    else hi=u
  }
  return (s:number)=>Math.cosh(hi*(1-s))/Math.cosh(hi)
}

export const finGradient:Illustration=(c,p,_,v)=>{
  field(c)
  header(c,'Straight fin   /   insulated tip example','From the hot base to the cooler tip')
  const temp=finProfile(v.efficiency)
  const e=temp(1)
  const base=156,tip=620,top=348,lower=413
  section(c,[[71,211],[base,211],[base,551],[71,551]],'#eadaca',13,-1,'#b3a18c')
  const g=c.createLinearGradient(base,0,tip,0)
  for(let i=0;i<=30;i++){
    const f=(temp(i/30)-e)/(1-e)
    g.addColorStop(i/30,'rgb(240,'+Math.round(219-94*f)+','+Math.round(193-123*f)+')')
  }
  section(c,[[base,top],[tip,top],[tip,lower],[base,lower]],g,15,1,'#ac683c')
  label(c,'Base',113,186,32,C.ink,'center')
  label(c,'Tip',643,378,31,C.ink)
  const painted=smooth(p,.02,.25)
  for(let j=0;j<6;j++){
    const f=(j+.5)/6
    const x=mix(base,tip,f)
    const h=122*temp(f)*smooth(p,.035+.08*f,.15+.10*f)
    for(const [y,d] of [[top,-1],[lower,1]]){
      arrow(c,[x,y+d*3],[x,y+d*(3+h)],C.warm,'load',4,17)
    }
  }
  label(c,'To the air',374,190,31,C.warm,'center')
  // Conduction points from the base toward the end. No tip convection.
  arrow(c,[100,380],[266+165*painted,380],C.ink,'load',5,20)
  const x=753,w=453,y=471,h=210
  const point=(f:number):Point=>[x+f*w,y-temp(f)*h]
  label(c,'Temperature above the air',x,192,34,C.ink,'left','display',474)
  path(c,[[x,230],[x,y],[x+w,y]],C.ink,2.5)
  label(c,'Base',x,508,29,C.grey,'center')
  label(c,'Tip',x+w,508,29,C.grey,'center')
  const f=smooth(p,.18,.42)
  const pts=Array.from({length:73},(_,i)=>point(f*i/72))
  if(f>0){
    shape(c,[[x,y],...pts,[x+w*f,y]],'#efd0ba')
    path(c,pts,C.warm,5)
    dot(c,...point(f),7,C.warm)
  }
  opacity(c,smooth(p,.43,.57),()=>{
    path(c,[[x,y-h],[x+w,y-h],[x+w,y]],C.teal,3,[11,8])
    label(c,'Held at base temperature',x+w,228,28,C.teal,'right')
    label(c,'Actual fin',x+264,408,32,C.warm,'center')
  })
  opacity(c,smooth(p,.69,.80),()=>{
    label(c,'Efficiency',68,584,37,C.ink,'left','display')
    label(c,'=',303,584,35,C.ink,'center','mono')
    label(c,'actual heat rate',621,584,36,C.warm,'right')
    label(c,'÷',674,584,36,C.ink,'center','mono')
    label(c,'ideal heat rate',725,584,36,C.teal)
    label(c,'= '+value(100*v.efficiency)+'%',1215,584,39,C.ink,'right','mono')
  })
}

/** Each strip has one horizontal area scale. Lost area is an equivalent
 * deduction, not a cool length of fin cut off at a particular station. */
export const areaLedger:Illustration=(c,p,rig,v)=>{
  field(c)
  header(c,'Equivalent area   /   same fins','How much area works at base temperature?')
  const bare=result(rig,{...v,fins:0},'effective').value
  const net=result(rig,v,'effective').value
  const x=232,u=739/(bare+v.fins),b=x+bare*u,w=v.fins*u
  const h=85
  const labelArea=(a:number)=>value(a,0)+' cm²'
  const base=(y:number)=>{
    section(c,[[x,y],[b,y],[b,y+h],[x,y+h]],'#deece7',16,-1,'#b6c8c0',C.ink,2)
    label(c,labelArea(bare),(x+b)/2,y+h/2,33,C.ink,'center','mono')
  }
  const extra=(y:number,width:number,s:string,a:number)=>{
    if(!width)return
    box(c,b,y,width,h,'#f2c5a6')
    path(c,[[b,y],[b+width,y],[b+width,y+h],[b,y+h],[b,y]],C.ink,2)
    opacity(c,a,()=>label(c,s,b+width/2,y+h/2,33,C.ink,'center','mono'))
  }
  label(c,'Exposed base',(x+b)/2,195,29,C.teal,'center')
  label(c,'Surface',62,266,32,C.ink)
  base(224)
  const full=smooth(p,.12,.23)
  opacity(c,full,()=>label(c,'Fin area',b+w/2,195,29,C.warm,'center'))
  extra(224,full*w,labelArea(v.fins),smooth(p,.20,.25))
  for(const [fraction,y,t] of [[v.efficiency,351,.27],[v.efficiency/2,475,.62]]){
    const amount=smooth(p,t,t+.09)
    const count=fraction*v.fins
    opacity(c,amount,()=>{
      label(c,value(fraction*100)+'%',66,y+h/2,42,C.warm,'left','mono')
      base(y)
      path(c,[[b,y],[b+w,y],[b+w,y+h],[b,y+h]],C.steel,2,[7,8])
      const length=mix(w,count*u,smooth(p,t+.03,t+.12))
      extra(y,length,labelArea(count),smooth(p,t+.08,t+.14))
      opacity(c,smooth(p,t+.11,t+.16),()=>{
        label(c,'= '+labelArea(bare+count),1220,y+h/2,33,C.ink,'right','mono')
      })
    })
  }
  opacity(c,smooth(p,.44,.53),()=>{
    label(c,'= '+(net/1e4).toFixed(3)+' m²',1220,446,31,C.teal,'right','mono')
  })
  opacity(c,smooth(p,.77,.85),()=>label(c,'Only the fin contribution changes.',232,595,32,C.grey))
}

export const heatSlope:Illustration=(c,p,rig,v)=>{
  field(c)
  header(c,'Steady power   /   fixed airflow','Watts per kelvin')
  const eff=result(rig,v,'effective').value/1e4
  const G=result(rig,v,'conductance').value
  const rise=result(rig,v,'rise').value
  const x=(t:number)=>110+t*24,y=(q:number)=>510-q*11
  label(c,'Cooling power  /  W',105,190,32,C.ink)
  path(c,[[x(0),y(25)],[x(0),y(0)],[x(21),y(0)]],C.ink,2.5)
  for(let n=0;n<=20;n+=5){
    path(c,[[x(n),y(0)],[x(n),y(0)+9]],C.ink,2)
    if(n!==15)label(c,String(n),x(n),540,26,C.grey,'center','mono')
    if(n%10===0){
      path(c,[[x(0)-9,y(n)],[x(0),y(n)]],C.ink,2)
      label(c,String(n),80,y(n),28,C.grey,'right','mono')
    }
  }
  label(c,'Rise above air  /  K',364,588,31,C.ink,'center')
  path(c,[[x(0),y(v.power)],[x(21),y(v.power)]],C.warm,2.5,[9,7])
  label(c,'Heat load',x(1.2),y(v.power)-31,30,C.warm)
  const k=smooth(p,.29,.61)
  if(k>0){
    path(c,[[x(0),y(0)],[x(20*k),y(20*k*G)]],C.teal,6)
    dot(c,x(20*k),y(20*k*G),6,C.teal)
  }
  const meet=smooth(p,.71,.82)
  opacity(c,meet,()=>{
    path(c,[[x(rise),y(v.power)],[x(rise),y(0)]],C.warm,3,[10,8])
    dot(c,x(rise),y(v.power),11,C.paper)
    dot(c,x(rise),y(v.power),8,C.warm)
    label(c,rise.toFixed(1),x(rise),541,31,C.warm,'center','mono')
  })
  const l=704,r=1213
  label(c,'Area',l,217,33,C.ink)
  label(c,eff.toFixed(3)+' m²',r,217,36,C.ink,'right','mono')
  opacity(c,smooth(p,.24,.34),()=>{
    label(c,'h',l,292,39,C.ink,'left','display')
    label(c,value(v.h)+' W/(m²·K)',r,292,35,C.ink,'right','mono')
  })
  opacity(c,smooth(p,.42,.54),()=>{
    path(c,[[l,336],[r,336]],C.rule)
    label(c,'h A',l,389,42,C.teal,'left','display')
    label(c,G.toFixed(2)+' W/K',r,389,41,C.teal,'right','mono')
  })
  opacity(c,smooth(p,.68,.78),()=>{
    label(c,'Rise',l,478,36,C.ink)
    label(c,value(v.power)+' W ÷ '+G.toFixed(2)+' W/K',r,478,34,C.ink,'right','mono')
    opacity(c,smooth(p,.80,.87),()=>label(c,'≈ '+rise.toFixed(2)+' K',r,551,44,C.warm,'right','mono'))
  })
}

/** Elevation of a comparative bench test. Sensor locations, not readings
 * from fictitious hardware, are superimposed on the model. */
export const fanTest:Illustration=(c,p,rig,v)=>{
  field(c)
  header(c,'Test plan   /   simulated readings','A bench test at equal power')
  const n=smooth(p,.02,.24)
  const state={...v,efficiency:v.efficiency*(2-n)}
  const T=result(rig,state,'source').value
  // The fan is seen nearly edge-on. Its coefficient is not an RPM setting.
  box(c,58,526,711,14,C.steel)
  path(c,[[58,526],[769,526]],C.ink,3)
  const body=gradient(c,170,0,92,0,'#adaba4','#ece8de','#bebfb6')
  shape(c,[[155,278],[195,264],[287,264],[287,512],[247,526],[155,526]],body,C.ink,3)
  path(c,[[155,278],[247,278],[287,264]],C.ink,2)
  path(c,[[247,278],[247,526]],C.ink,2)
  for(const y of [287,501])path(c,[[257,y],[279,y-7]],C.grey,1.8)
  withState(c,()=>{
    c.translate(201,402)
    c.scale(.37,1)
    dot(c,0,0,112,C.ink)
    dot(c,0,0,106,C.paper)
    for(let i=0;i<7;i++){
      c.rotate(2*Math.PI/7)
      c.beginPath()
      c.moveTo(0,-20)
      c.bezierCurveTo(20,-45,22,-78,51,-82)
      c.bezierCurveTo(16,-115,-24,-89,-39,-73)
      c.quadraticCurveTo(-14,-64,-12,-17)
      c.closePath()
      c.fillStyle='#90938d'
      c.fill()
      c.strokeStyle=C.ink
      c.lineWidth=3
      c.stroke()
    }
    dot(c,0,0,35,C.ink)
    dot(c,0,0,29,'#e2e0d6')
    dot(c,0,0,10,C.ink)
    for(const u of [-103,103])for(const y of [-108,108]){
      dot(c,u,y,9,C.ink)
      dot(c,u,y,4,C.paper)
    }
  })
  for(const y of [370,419,468]){
    arrow(c,[54,y],[136,y],C.gold,'motion',3.4)
    arrow(c,[303,y],[385,y],C.gold,'motion',3.4)
  }
  // Exposed base, fins and the case underneath share the same projected edge.
  section(c,[[411,492],[656,492],[656,526],[411,526]],'#c3c3b9',14,-1,'#959589',C.ink,2)
  shape(c,[[656,492],[695,474],[695,508],[656,526]],'#8e928d',C.ink,2.5)
  section(c,[[399,462],[671,462],[671,492],[399,492]],'#e5d5b9',11,1,'#baaf99',C.ink,2.5)
  shape(c,[[399,462],[438,444],[710,444],[671,462]],'#e8e4da',C.ink,2)
  shape(c,[[671,462],[710,444],[710,474],[671,492]],'#b6b2a6',C.ink,2)
  for(let i=8;i>=0;i--){
    const x=407+i*30
    shape(c,[[x+12,325],[x+51,307],[x+51,444],[x+12,462]],gradient(c,x+12,0,39,0,'#ca7851','#eba876'),C.ink,2)
    shape(c,[[x,325],[x+39,307],[x+51,307],[x+12,325]],'#fae1cd',C.ink,2)
    shape(c,[[x,325],[x+12,325],[x+12,462],[x,462]],'#f4d8bd',C.ink,2.2)
  }
  label(c,'Fan',215,581,32,C.ink,'center')
  label(c,'Case',490,581,32,C.ink,'center')
  label(c,'Fin efficiency',809,204,33,C.ink)
  label(c,value(state.efficiency*100,0)+'%',1210,204,38,C.ink,'right','mono')
  label(c,'Base',809,278,33,C.warm)
  label(c,value(T,1)+' °C',1210,278,42,C.warm,'right','mono')
  opacity(c,smooth(p,.52,.65),()=>{
    label(c,'Inlet',809,347,33,C.teal)
    label(c,value(v.ambient)+' °C',1210,347,37,C.teal,'right','mono')
    label(c,'Power',809,415,33,C.ink)
    label(c,value(v.power)+' W',1210,415,37,C.ink,'right','mono')
    path(c,[[112,326],[112,255],[73,255]],C.teal,3)
    dot(c,112,326,10,C.teal)
    label(c,'Inlet',67,212,32,C.teal)
    path(c,[[606,477],[606,578],[635,578]],C.warm,3)
    dot(c,606,477,9,C.warm)
    label(c,'Base',684,579,30,C.warm,'center')
  })
  opacity(c,smooth(p,.73,.84),()=>{
    // A stand mark fixes the capsule independently of the fan frame.
    path(c,[[547,212],[744,212],[744,521]],C.ink,6)
    path(c,[[709,521],[767,521]],C.ink,8)
    for(const y of [212,307]){dot(c,744,y,11);dot(c,744,y,5,C.paper)}
    shape(c,[[407,191],[549,191],[565,212],[549,233],[407,233]],gradient(c,0,191,0,42,'#b5b4aa','#fcfaf3','#888879'),C.ink,2.7)
    path(c,[[453,191],[453,233]],C.ink,2.3)
    for(let i=0;i<7;i++)path(c,[[414+i*5,196],[414+i*5,229]],C.grey,2)
    path(c,[[398,212],[337,212]],C.ink,2)
    label(c,'Mic',316,212,31,C.ink,'right')
    path(c,[[808,465],[1210,465]],C.rule,2)
    label(c,'Record sound level',808,515,35,C.ink,'left','display')
    label(c,'at the same mark.',808,563,34,C.ink)
  })
}
