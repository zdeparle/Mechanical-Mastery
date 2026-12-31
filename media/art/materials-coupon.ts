import { tensileCycle, tensileReadings } from '../../src/rigs/materials'
import { digits } from '../../src/rigs/format'
import type { Illustration, Values } from '../storyboard'
import { arrow, box, colors as C, dot, field, header, label, mix, opacity, path, shape, smooth, value, type Pen, type Point } from './pen'
import { hatch, indexTab, rule, span, stud, tape, upright } from './mechanical-etch'

const pale='#EAE6DD'
function coupon(c:Pen,x:number,X:number,mid:number,h:number){
  const top=mid-h/2,b=mid+h/2,d=h*.168
  shape(c,[[x,top],[x+d,top-d*.59],[X+d,top-d*.59],[X,top]],C.paper,C.ink,2.7)
  shape(c,[[x,top],[X,top],[X,b],[x,b]],C.paper,C.ink,3)
  rule(c,x+2,X-2,b-6,C.grey,1.4)
  hatch(c,[[X,top],[X+d,top-d*.59],[X+d,b-d*.59],[X,b]],C.ink,6,-1.13,pale,2.6)
}
function jaw(c:Pen,x:number,y:number){
  hatch(c,[[x-35,y-69],[x+35,y-69],[x+35,y+69],[x-35,y+69]],C.ink,8,-1.25,pale)
  for(let i=-24;i<=24;i+=8)upright(c,x+i,y-64,y+64,C.ink,1.2)
  box(c,x-29,y-31,58,62,C.paper)
  for(const k of [-18,-9,0,9,18])rule(c,x-19,x+19,y+k,C.ink,1.7)
}

export const couponCuts:Record<string,Illustration>={
  cut(c,p,_rig,v){
    field(c)
    header(c,'Average tension','Expose the original section')
    const gap=smooth(p,.09,.4),show=smooth(p,.47,.71)
    const x=460-121*gap,X=460+121*gap,y=373,h=174
    coupon(c,X,804,y,h)
    jaw(c,768,y)
    arrow(c,[811,y],[905,y],C.warm,'load',5,21)
    coupon(c,171,x,y,h)
    jaw(c,208,y)
    arrow(c,[165,y],[64,y],C.warm,'load',5,21)
    for(const edge of [-1,1])path(c,[[x,y+edge*h/2],[X,y+edge*h/2]],C.grey,1.8,[6,6])
    upright(c,460,y-h/2-46,y+h/2+46,C.grey,1.5)
    label(c,'Cut',460,203,36,C.ink,'center','display')
    for(let j=-2;j<=2;j++){
      const dy=j*h/5-8
      arrow(c,[x+15,y+dy],[x+15+78*show,y+dy],C.violet,'internal',3.2,13)
      arrow(c,[X,y+dy],[X-78*show,y+dy],C.violet,'internal',3.2,13)
    }
    label(c,value(v.force)+' kN',166,535,35,C.warm,'center','mono')
    label(c,value(v.force)+' kN',777,535,35,C.warm,'center','mono')
    opacity(c,smooth(p,.54,.78),()=>{
      const h=290,w=h/5,L=1078,T=221
      path(c,[[L,T],[L+w,T],[L+w,T+h],[L,T+h],[L,T]],C.ink,3.2)
      for(let k=1;k<10;k++)rule(c,L,L+w,T+k*h/10,C.grey,1.3)
      for(let k=1;k<5;k++)upright(c,L+k*w/5,T,T+h,C.grey,1.3)
      const n=Math.floor(50*smooth(p,.56,.9))
      for(let i=0;i<n;i++)box(c,L+i%5*w/5+1,T+Math.floor(i/5)*h/10+1,w/5-2,h/10-2,'#DDD9EB')
      label(c,'End view',1107,181,30,C.ink,'center','display')
      label(c,value(v.area)+' mm²',1107,564,36,C.violet,'center','mono')
    })
  },
  patches(c,p,_rig,v){
    field(c)
    header(c,'Same force','Spread the pull over more metal')
    // The same 5:1 rectangular section is turned on its side for the lens.
    const area=v.area*(1+smooth(p,.1,.76)),L=64,B=387
    const W=Math.sqrt(5*area)*32,H=W/5
    const r=tensileReadings(v.force*1000,area,v.extension,v.gauge)
    const oldWidth=Math.sqrt(5*v.area)*32
    shape(c,[[L,B],[L,B-H],[L+W,B-H],[L+W,B]],pale,C.ink,3)
    for(let y=B-32;y>B-H;y-=32)rule(c,L,L+W,y,C.grey,1.2)
    for(let x=L+32;x<L+W;x+=32)upright(c,x,B-H,B,C.grey,1.2)
    path(c,[[L,B-oldWidth/5],[L+oldWidth,B-oldWidth/5],[L+oldWidth,B]],C.ink,2.3,[9,6])
    const x=L+7*32
    box(c,x,B-64,32,32,C.action)
    path(c,[[x+16,B-48],[x+16,B+76],[130,B+76]],C.warm,2.4)
    stud(c,x+16,B-48,C.warm,5)
    label(c,'1 mm²',130,B+117,34,C.warm,'center','mono')
    label(c,'Load cell',1010,222,36,C.ink,'center','display')
    label(c,value(v.force*1000)+' N',1010,283,44,C.ink,'center','mono')
    rule(c,818,1202,335)
    label(c,digits(area,2)+' mm²',1010,391,44,C.ink,'center','mono')
    label(c,'Average stress',1010,483,36,C.ink,'center','display')
    label(c,digits(r.stress,2)+' MPa',1010,559,44,C.warm,'center','mono')
    const width=(r.stress/(v.force*1000/v.area))*183
    arrow(c,[424,489],[424+width,489],C.violet,'internal',4.7,21)
    label(c,digits(r.stress,2)+' N per patch',550,554,28,C.violet,'center','mono')
  },
  gauge(c,p,_rig,v){
    field(c)
    header(c,'Witness marks','Measure from the same two lines')
    const delta=v.extension*smooth(p,.17,.83)
    const L=212,R=988,x=R+delta*(R-L)/v.gauge
    coupon(c,126,1096,269,81)
    for(const u of [L,x]){
      upright(c,u,228,309,C.warm,4.5)
      path(c,[[u,228],[u+13,220]],C.warm,3)
      path(c,[[u,313],[u,365]],C.grey,1.6,[7,6])
    }
    span(c,L,R,346)
    label(c,value(v.gauge)+' mm at rest',600,384,29,C.ink,'center','mono')
    dot(c,R,270,20,C.ink)
    dot(c,R,270,17,C.paper)
    upright(c,x,255,286,C.action,4)
    path(c,[[R-14,284],[590,455]],C.grey,1.6,[6,6])
    path(c,[[R+14,283],[1183,455]],C.grey,1.6,[6,6])
    tape(c,631,1142,462,4,i=>digits(.05*i,2))
    const zoom=631+delta*511/.2
    upright(c,631,424,462,C.grey,2)
    indexTab(c,zoom,462)
    label(c,'Right mark, enlarged',281,467,38,C.ink,'center','display')
    label(c,'+'+digits(delta,3)+' mm',281,538,45,C.warm,'center','mono')
    label(c,'mm',1216,522,28,C.grey,'center','mono')
  }
}

function point(v:Values,t:number){
  return tensileCycle(v.modulus*1e9,v.yield*1e6,v.peak*.01,t)
}
function axes(c:Pen,X:(strain:number)=>number,Y:(stress:number)=>number,v:Values,step:number){
  const x=X(0),y=Y(0)
  const q=point(v,.5)
  const end=X(v.peak*.01)
  label(c,'Stress  /  MPa',x,179,26,C.grey,'left','mono')
  path(c,[[x,Y(v.yield*1e6)-16],[x,y],[end+36,y]],C.ink,2.5)
  const cap=Y(v.yield*1e6)
  path(c,[[x,cap],[end+34,cap]],C.grey,2,[8,6])
  for(const s of [0,v.yield])label(c,value(s),x-20,Y(s*1e6),25,C.grey,'right','mono')
  for(let i=0;i<=2;i++){
    const a=X(i*step)
    upright(c,a,y,y+10)
    label(c,value(100*i*step,3),a,y+41,28,C.ink,'center','mono')
  }
  label(c,'Strain  /  %',(x+end)/2,596,28,C.grey,'center','mono')
  return q
}

export const cycleCuts:Record<string,Illustration>={
  slope(c,p,_rig,v){
    field(c)
    header(c,'Elastic loading','Read the slope in matching units')
    const q=point(v,.5*smooth(p,.06,.71)),X=(u:number)=>131+536000*u,Y=(s:number)=>512-s*1.14e-6
    axes(c,X,Y,v,.0005)
    const x=X(q.strain),y=Y(q.stress)
    if(q.strain)hatch(c,[[131,512],[x,y],[x,512]],C.teal,11,1.13,'#E9EFE8')
    path(c,[[131,512],[x,y]],C.ink,3.7)
    stud(c,x,y,C.teal)
    if(q.strain>.00088){
      path(c,[[x,y],[131,y]],C.grey,1.6,[5,5])
      label(c,value(q.stress/1e6),111,y,25,C.teal,'right','mono')
    }
    const u=978
    label(c,'Young’s modulus',u,221,39,C.ink,'center','display')
    label(c,value(v.modulus)+' GPa',u,285,48,C.ink,'center','mono')
    opacity(c,smooth(p,.26,.47),()=>label(c,'= '+value(v.modulus*1000)+' MPa',u,364,41,C.ink,'center','mono'))
    opacity(c,smooth(p,.63,.82),()=>{
      label(c,'At 0.001 strain',u,471,36,C.ink,'center','display')
      label(c,value(point(v,.5).stress/1e6)+' MPa',u,542,45,C.teal,'center','mono')
    })
  },
  recovery(c,p,_rig,v){
    field(c)
    header(c,'Unloading','Follow a parallel line back to zero stress')
    const X=(u:number)=>140+214000*u,Y=(s:number)=>512-s*1.14e-6
    const peak=axes(c,X,Y,v,.00125)
    const q=point(v,.5+.5*smooth(p,.07,.8)),x=X(q.strain),y=Y(q.stress)
    const A:Point=[X(peak.threshold),Y(peak.maxStress)],B:Point=[X(peak.strain),Y(peak.maxStress)]
    path(c,[[X(0),Y(0)],A,B],C.ink,3.7)
    path(c,[[x,y],[x,Y(0)]],C.grey,2,[8,7])
    path(c,[B,[x,y]],C.violet,4)
    if(x<B[0])span(c,x,B[0],466,C.violet)
    stud(c,x,y,C.violet)
    const rec=(peak.strain-q.strain)*100
    label(c,'Recovered',986,235,38,C.ink,'center','display')
    label(c,digits(rec,4)+' %',986,309,50,C.violet,'center','mono')
    label(c,'Total strain',986,445,38,C.ink,'center','display')
    label(c,digits(q.strain*100,4)+' %',986,519,50,C.ink,'center','mono')
  },
  set(c,p,_rig,v){
    field(c)
    header(c,'Watch the release','Read the offset at the witness mark')
    const q=point(v,.5+.5*smooth(p,.04,.69)),delta=q.strain*v.length
    const L=145,R=1135,y=350
    const X=(mm:number)=>L+(R-L)*mm/.25
    coupon(c,70,1192,253,113)
    upright(c,X(delta),197,307,C.action,5)
    path(c,[[X(delta),197],[X(delta)+19,186]],C.action,3.7)
    tape(c,L,R,y,5,i=>digits(i*.05,2))
    label(c,'mm',1221,410,25,C.ink,'center','mono')
    indexTab(c,X(delta),350)
    upright(c,L,310,y,C.ink,3)
    span(c,L,X(delta),492)
    label(c,'Gap enlarged',300,574,33,C.grey,'center','mono')
    label(c,digits(delta,4)+' mm',857,570,47,C.warm,'center','mono')
  }
}
