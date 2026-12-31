import { Axon } from './axon'
import { readable } from './format'
import { accent, gold, ink, iris, mint, muted, paper, part, tau, wash } from './plate'
import type { Plate } from './plate'
import type { Point, Values } from './types'
import type { pulley, rotorDrive } from './vibration'

type Belt=ReturnType<typeof pulley>
type Pulse=ReturnType<typeof rotorDrive>
type Travel={lo:number,hi:number,position:number}
type Drive={angle:number,radius:number,travel:Travel,pulse:boolean,velocity:number,prior?:Travel}

export function head(p:Plate,col:-1|0|1,title:string,value:string,color=ink){
  const side=col<0?'left':col>0?'right':'center',x=480+440*col
  p.value(title,x,33,muted,25,side,279)
  p.value(value,x,77,color,35,side,290)
}

// The pulley is viewed from the front. Positive shaft rotation looks
// clockwise. Its upper tangent moves right and the clamp rides that run.
function motor(a:Axon,x:number,half:number,cut:boolean){
  const p=a.p,h=half
  const depth=h*1.16
  a.block(x-h,depth,-h,2*h,14,2*h)
  a.block(x-h+3,13,3-h,2*h-6,depth-13,2*h-6,'hatched')
  a.block(x-h,0,-h,2*h,13,2*h)
  a.plane([x,0,0],'front',()=>{
    const H=h-5
    p.face([[-H,-H+15],[-H+15,-H],[H-15,-H],[H,-H+15],
            [H,H-15],[H-15,H],[-H+15,H],[-H,H-15]],wash,4.5,1.23,1.3)
    for(const t of [-1,1])for(const s of [-1,1])p.bolt(t*(h-17),s*(h-17),6)
    p.circle(0,0,h*.81,paper,ink,1.6)
    p.circle(0,0,h*.75,wash,ink,1.4)
    if(cut){
      for(let i=0;i<12;i++)p.at(0,0,i*tau/12,()=>{
        const r=h*.47
        p.box(-9,r,18,25,paper,ink,4,1.6)
        for(let j=-6;j<=6;j+=3)p.line(j,r+3,j,r+22,muted,1.2)
      })
    }
  })
  a.block(x-h-6,depth*.57,-h+15,12,19,39,'hatched')
  if(!p.reduced)for(let i=0;i<4;i++){
    const k=x-h-7-i*2.9
    const z=29-h
    const d=depth*.66
    a.line([k,d,z+15],[k,d,z+33],ink,1.7)
    a.line([k,d,z+33],[x-h+4,d,z+40],ink,1.7)
  }
}
function support(a:Axon,x:number,r:number){
  const s=Math.max(37,r+12)
  a.block(x-s,0,-65,s*2,34,130)
  a.plane([x,0,0],'front',()=>{
    const p=a.p
    p.box(4-s,-59,2*s-8,118,wash,ink,6,1.5)
    for(const z of [-49,49]){
      p.box(-s*.46,z-5,s*.92,10,ink,ink,5,1)
      p.bolt(0,z,6)
    }
    p.circle(0,0,Math.min(38,s-7),paper,ink,1.5)
  })
}
function slide(a:Axon,x:number,X:number){
  const p=a.p
  a.block(x,32,-47,X-x,56,94)
  a.block(x,29,-19,X-x,3,38,'hatched')
  for(const z of [-31,31]){
    a.block(x,20,z-7,X-x,12,14)
    if(!p.reduced)a.plane([x,20,z],'front',()=>{
      p.line(1,3,X-x-1,3,muted,1.2)
      for(let k=29;k<X-x-10;k+=58)p.circle(k,0,2.4,ink)
    })
  }
  if(!p.reduced)a.plane([x,53,47],'top',()=>{
    p.box(1,-11,X-x-2,10,wash,ink,1,1.5)
    p.line(1,-5,X-x-1,-5,ink,1.3)
  })
}
function spindle(a:Axon,x:number,r:number,angle:number,cut:boolean){
  const p=a.p
  if(cut){
    a.tube([x,0,0],[x,-6,0],43,'hatched')
    a.plane([x,-6,0],'front',()=>{
      p.circle(0,0,37,paper,ink,1.5)
      for(let i=0;i<10;i++)p.at(0,0,angle+i*tau/10,()=>{
        p.box(-3,23,6,12,wash,ink,2,1)
      })
    })
  }
  a.tube([x,cut?-6:0,0],[x,-12,0],Math.min(15,.55*r),'hatched')
  a.tube([x,-12,0],[x,-29,0],r,'hatched')
}
function wheel(a:Axon,x:number,r:number,angle:number,driver:boolean){
  const p=a.p,e=p.explode,front=-31-e*22
  if(e){
    a.witness([x,-29,0],[x,front,0])
    a.tube([x,-29,0],[x,front,0],r*.24)
  }
  a.tube([x,front+2,0],[x,front,0],r,'plain',1.5)
  a.plane([x,front,0],'front',()=>{
    p.at(0,0,angle,()=>{
      if(r>13){
        p.circle(0,0,r*.88,wash,ink,1.3)
        p.circle(0,0,r*.64,paper,ink,1.2)
        if(!p.reduced)for(let i=0;i<6;i++)p.at(0,0,i*tau/6,()=>{
          p.circle(0,-r*.46,r*.1,ink)
          p.arc(0,-r*.46,r*.11,1.2,3.3,paper,.7)
        })
      }
      if(driver)p.line(0,-r*.23,0,-r,part,Math.min(7,Math.max(3.4,r*.16)))
      if(r>13)p.bolt(0,0,r*.22)
      else p.circle(0,0,r*.22,ink)
    })
  })
}
function timingBelt(a:Axon,x:number,X:number,r:number,angle:number,closed:boolean){
  const p=a.p,w=X-x
  const thickness=Math.min(7,.44*r),outer=r+thickness
  a.plane([x,-29,0],'front',()=>{
    // Each drum has an integer count of grooves. No fractional tooth jumps
    // as the marked mesh point passes a tangency.
    const count=Math.max(8,Math.round(tau*r/9)),pitch=tau*r/count
    const length=2*w+tau*r
    const phase=angle*r
    for(const sign of [-1,1]){
      p.box(0,sign*r+(sign<0?-thickness:0),w,thickness,ink)
      if(!p.reduced){
        const travel=sign<0?phase:w+Math.PI*r-phase
        const off=(travel%pitch+pitch)%pitch
        for(let i=off;i<w;i+=pitch)p.line(i,sign*(outer-1),i,sign*r,paper,1)
      }
    }
    p.arc(0,0,r+thickness/2,Math.PI/2,Math.PI*1.5,ink,thickness)
    if(closed)p.arc(w,0,r+thickness/2,-Math.PI/2,Math.PI/2,ink,thickness)
    // A pencil mark starts on the top tangent at the drive. On reversal
    // it wraps around the left half of the driver onto the return run.
    const s=(phase%length+length)%length
    if(s<=w||closed){
      const half=Math.PI*r
      if(s<=w)p.line(s,-outer-3,s,-r+1,part,5)
      else if(s<=w+half)p.at(w,0,(s-w)/r,()=>p.line(0,-outer-3,0,-r+1,part,5))
      else if(s<=2*w+half)p.line(2*w+half-s,outer+3,2*w+half-s,r-1,part,5)
      else p.at(0,0,(s-length)/r,()=>p.line(0,-outer-3,0,-r+1,part,5))
    }
  })
  a.face([[x,-12,outer],[X,-12,outer],[X,-29,outer],[x,-29,outer]],wash,0,0,1.3)
  if(angle>=0&&r*angle<=w)a.line([x+r*angle,-12,outer],[x+r*angle,-29,outer],part,4.5)
}
function fan(p:Plate){
  const h=41,d=32
  p.face([[-h,-d],[-d,-h],[d,-h],[h,-d],[h,d],[d,h],[-d,h],[-h,d]],paper,0,0,2.1)
  p.circle(0,0,35,paper,ink,1.5)
  p.circle(0,0,32,ink)
  for(let i=0;i<7;i++)p.at(0,0,i*tau/7,()=>{
    p.face([[-2,-7],[-10,-15],[-12,-24],[-11,-28],[-5,-30],[4,-29],[1,-20],[5,-9]],wash,0,0,1.2)
  })
  p.circle(0,0,13,paper,ink,1.3)
  p.circle(0,0,8,wash,ink,1)
  p.circle(0,0,3,ink)
}
function carriage(a:Axon,x:number,r:number){
  const p=a.p,e=p.explode
  const front=-82-26*e
  a.block(x-39,2,-49,78,18,98,'hatched')
  a.block(x-27,-11,r-7,54,13,17)
  a.block(x-24,-32,r+5,48,24,6,'study')
  // The bridge passes over both moving runs. A narrow jaw grips only
  // the upper run. The lower one is free behind the fan.
  a.block(x-38,-64,r+11,76,70,8)
  a.block(x-38,-64,-65,76,9,r+76,'hatched')
  if(e)for(const dx of [-32,32])for(const z of [12,-52])a.plane([x+dx,-64,z],'front',()=>p.circle(0,0,2,ink))
  for(const dx of [-23,23])for(const y of [-46,-13])a.screw(x+dx,y,r+19,5,14*e)
  a.tube([x,-56,-49],[x,-56,-105],9,'hatched')
  for(let z=-61;z>=-89;z-=6)a.tube([x,-56,z-3],[x,-56,z],17)
  a.block(x-19,-72,-125,38,31,21)
  a.plane([x,-72,-114],'front',()=>{
    p.circle(9,0,4,wash,ink,1.5)
    p.bolt(-9,0,4)
  })
  a.tube([x,-56,-131],[x,-56,-125],10,'hatched')
  a.plane([x,-56,-131],'front',()=>p.face([[-8,0],[8,0],[2,14],[-2,14]],part,0,0,1.8))
  const center=-20
  a.block(x-41,front,center-41,82,18,82,'hatched')
  a.plane([x,front,center],'front',()=>fan(p))
  for(const dx of [-32,32])for(const dz of [-32,32]){
    const u=x+dx,z=center+dz
    if(e){
      a.witness([u,front,z],[u,-64,z])
      a.plane([u,front,z],'front',()=>p.circle(0,0,3,ink))
      a.tube([u,front-6*e,z],[u,front-20*e,z],2.5,'hatched',1)
    }
    a.tube([u,front-20*e,z],[u,front-20*e-3,z],5,'hatched',1.3)
    a.plane([u,front-20*e-3,z],'front',()=>p.bolt(0,0,4.4))
  }
}

function ruler(p:Plate,d:Drive){
  const lo=Math.min(d.travel.lo,d.prior?.lo??0)
  const hi=Math.max(d.travel.hi,d.prior?.hi??0)
  const raw=Math.max((hi-lo)/5,.2)
  const exponent=10**Math.floor(Math.log10(raw))
  const step=([1,2,2.5,5,10].find(n=>n*exponent>=raw)??10)*exponent
  const left=Math.floor(lo/step),right=hi===lo?5:Math.max(left+1,Math.ceil(hi/step))
  const X=(x:number)=>311+539*(x/step-left)/(right-left)
  const y=478
  const place=Math.max(0,1-Math.floor(Math.log10(step)))
  p.value(d.pulse?'Head travel':'Net turns',40,462,muted,25,'left')
  const label=d.pulse?readable(d.travel.position,4)+' mm':readable(d.angle/tau,4)+' rev'
  p.value(label,40,504,accent,31,'left',242)
  p.line(X(step*left),y,X(step*right),y,ink,2.4)
  p.line(X(0),y,X(d.travel.position),y,part,4.5)
  for(let n=left;n<=right;n++){
    const x=X(n*step)
    p.line(x,y,x,y+12,ink,2)
    p.value(readable(n*step,place),x,y+32,ink,24,'center',83)
    if(n<right)for(let i=1;i<5;i++){
      const k=X((n+i/5)*step)
      p.line(k,y,k,y+5,muted,1.2)
    }
  }
  p.value('mm',933,y+27,muted,24,'right')
  if(d.prior){
    const old=X(d.prior.position)
    p.ghost([[old-10,y-28],[old,y],[old+10,y-28]])
  }
  const x=X(d.travel.position)
  p.path([[x-10,y-28],[x,y-2],[x+10,y-28]],accent,1.6,part)
}
function stage(p:Plate,d:Drive){
  // Scale the *whole* travel and the pitch radius by the same amount.
  // This allows a long ramp and a short pulse without belt slip or a
  // camera jump at the reversal. The comparison ruler spans both runs.
  const {pulse,angle}=d,{lo,hi,position}=d.travel
  const unit=Math.min(pulse?4:2.1,(pulse?198:418)/Math.max(.01,hi-lo))
  const r=unit*d.radius,x=pulse?-244:-337,X=pulse?414:337
  const a=new Axon(p,480,pulse?258:241,1.01-.055*p.explode,[0,0,0],pulse?9:10)
  const from=(pulse?69:-209)-lo*unit,at=from+position*unit
  const edge=a.q(360,-31,0)
  const u=edge[0],s=edge[1]
  const split:Point[]=[[u-8,s-132],[u,s-12],[u-9,s-3],[u+4,s+7],[u-6,s+15],[u+2,s+132]]
  if(pulse){
    p.c.save()
    p.path([[0,0],[u-8,0],...split,[u+2,540],[0,540]],ink,0)
    p.c.closePath()
    p.c.clip()
  }
  slide(a,x+(pulse?99:67),X-(pulse?0:26))
  motor(a,x,pulse?101:68,pulse)
  if(!pulse){
    support(a,X,r)
    spindle(a,X,r,angle,false)
  }
  spindle(a,x,r,angle,pulse)
  timingBelt(a,x,X,r,angle,!pulse)
  wheel(a,x,r,angle,true)
  if(!pulse)wheel(a,X,r,angle,false)
  if(pulse){
    // A conventional interruption at the edge of the detail. The return
    // pulley is outside the enlarged field of view.
    p.c.restore()
    const h=Math.max(72,r+17)
    p.path([[u-8*(h-12)/120,s-h],...split.slice(1,-1),[u-6+8*(h-15)/117,s+h]],ink,2.3)
  }
  a.line([from,-56,-146],[at,-56,-146],part,4)
  const [ox,oy]=a.q(from,-56,-146)
  p.line(ox,oy-5,ox,oy+9,ink,2)
  if(d.velocity){
    const direction=Math.sign(d.velocity)
    a.plane([at,-56,Math.max(r+56,69)],'front',()=>{
      p.arrow(-direction*43,0,direction*43,0,'motion',4)
    })
  }
  carriage(a,at,r)
  ruler(p,d)
}

// Resolve the accelerations of a material point in the rotating basis.
// The isolated guide below the belt receives only the tangential component.
function pitch(p:Plate,v:Values,z:Belt,prior?:Belt){
  const x=223,y=295,R=119
  head(p,-1,'Pitch radius',readable(v.radius,3)+' mm')
  head(p,0,'Inward at tooth',readable(z.normal,3)+' m/s²',iris)
  head(p,1,'Along belt',readable(z.tangent,3)+' m/s²',accent)
  p.line(x,y-R,892,y-R,ink,3.4)
  p.line(x,y-R-9,892,y-R-9,ink,2)
  p.circle(x,y,R,paper,ink,3)
  p.circle(x,y,R-13,wash,ink,1.6)
  p.circle(x,y,R-23,paper,ink,1.6)
  p.line(x,y-R-22,x,y+R+14,muted,1.5,[14,5,3,5])
  p.line(x-R-22,y,x+R+22,y,muted,1.5,[14,5,3,5])
  p.circle(x,y,11,paper,ink,3)
  if(prior)p.at(x,y,prior.angle,()=>p.ghost([[0,0],[0,-R]]))
  p.at(x,y,z.angle,()=>{
    p.line(0,0,0,-R,ink,2)
    if(z.normal>0)p.arrow(0,-R,0,-23,'internal',4)
    if(z.tangent)p.arrow(0,-R,85*Math.sign(z.tangent),-R,'load',4.5)
    p.circle(0,-R,10,part,paper,2.3)
  })
  // Equal lengths are drawn at one scale. One radian occupies R on each.
  p.arc(x,y,R+6,-Math.PI/2-1,-Math.PI/2,gold,5)
  p.line(x,y-R-6,x+R+6,y-R-6,gold,5)
  for(const t of [0,-1])p.at(x,y,t,()=>p.line(0,-R-15,0,-R+2,ink,2))
  p.line(x+R+6,y-R-15,x+R+6,y-R+2,ink,2)
  p.value('1 rad',89,128,gold,25)
  p.value('r',x+(R+6)/2,140,gold,28)
  p.value('1 turn feeds '+readable(tau*v.radius,3)+' mm',540,127,ink,26,'left',366)
  p.box(565,y-R-18,147,35,wash,ink,3,2)
  p.box(587,y-R+17,103,93,paper,ink,2,3)
  p.line(540,y-R+110,837,y-R+110,ink,3.2)
  for(const u of [608,668]){
    p.circle(u,y-R+99,11,paper,ink,2.4)
    p.circle(u,y-R+99,3,ink)
  }
  if(z.tangent)p.arrow(z.tangent>0?690:587,226,z.tangent>0?770:507,226,'load',4.5)
  p.value('Toolhead',638,330,ink,26)
  if(z.velocity)p.arrow(638-Math.sign(z.velocity)*63,370,638+Math.sign(z.velocity)*63,370,'motion',4)
  p.value(readable(z.velocity,4)+' m/s',638,408,gold,29)
  p.value('Tooth',x,468,ink,27)
  p.value('Straight guide',638,468,ink,27)
  p.value('Arrows show direction',480,509,muted,24)
}
function pulseDiagram(p:Plate,v:Values,q:Pulse,prior?:Pulse){
  head(p,-1,'Drive torque',readable(v.torque,4)+' N·m',accent)
  head(p,0,'Opposing torque',readable(v.drag,4)+' N·m',mint)
  head(p,1,'Pitch radius',readable(v.radius,3)+' mm')
  const x=226,y=269,R=100
  p.circle(x,y,R,paper,ink,3)
  p.circle(x,y,R-15,wash,ink,1.4)
  p.circle(x,y,R-23,paper,ink,1.4)
  p.circle(x,y,9,paper,ink,2.5)
  p.line(x,y,x,y-R,ink,2)
  p.value('r',x+18,y-50,ink,28)
  if(prior)p.at(x,y,.5*prior.alpha*prior.time**2,()=>p.ghost([[0,-R+35],[0,-R]]))
  p.at(x,y,.5*q.alpha*q.time**2,()=>p.line(0,-R,0,-R+22,part,5))
  p.spin(x,y,R+26,-.68,1,'load',4.5)
  if(v.drag)p.spin(x,y,R+26,Math.PI+.68,Math.PI-1,'reaction',4)
  if(q.force){
    p.arrow(x,y-R,x-133,y-R,'reaction',4.2)
    p.arrow(706,237,865,237,'load',4.6)
  }
  p.value(q.force?'Belt on rotor':'No belt force',145,129,mint,24)
  p.value('Belt on head',777,156,accent,24)
  p.box(527,187,179,100,paper,ink,1,3)
  p.value(readable(v.mass,3)+' kg',616,237,ink,29)
  for(const i of [555,678]){
    p.circle(i,301,14,paper,ink,2.5)
    p.circle(i,301,4,ink)
  }
  p.line(490,315,873,315,ink,3)
  if(q.a)p.arrow(552,353,682,353,'motion',4)
  p.value(readable(q.force,4)+' N',801,270,ink,26,'center',168)
  p.value(readable(v.rotor,3)+' kg·mm²',x,403,ink,27)
  p.value('a = '+readable(q.a,3)+' m/s²',638,403,gold,27)
  // Both contributions are moments about the shaft. The difference
  // between drive and drag is split in proportion to effective inertia.
  if(q.alpha){
    const mid=54+852*(q.total-q.load)/q.total
    if(prior&&prior.alpha){
      const was=54+852*(prior.total-prior.load)/prior.total
      p.ghost([[was,429],[was,476]])
    }
    p.box(54,444,mid-54,13,ink)
    p.box(mid,444,906-mid,13,part)
    p.line(mid,436,mid,465,ink,2)
    p.value('Shaft '+readable((q.total-q.load)*q.alpha,5)+' N·m',54,496,ink,27,'left')
    p.value('Belt '+readable(q.load*q.alpha,5)+' N·m',906,496,accent,27,'right')
  }else p.value('Torques balance. The drive stays at rest.',480,480,ink,27)
}
export function beltPlate(p:Plate,v:Values,z:Belt,travel:Travel,prior?:{travel:Travel,z:Belt}){
  if(p.diagram)return pitch(p,v,z,prior?.z)
  head(p,-1,'Pitch radius',readable(v.radius,3)+' mm')
  head(p,0,'Motor',readable(60*z.omega/tau,3)+' rpm')
  head(p,1,'Belt position',readable(z.x*1000,3)+' mm',accent)
  stage(p,{pulse:false,angle:z.angle,radius:v.radius,travel,velocity:z.velocity,prior:prior?.travel})
}
export function spoolPlate(p:Plate,v:Values,q:Pulse,end:Pulse,prior?:{q:Pulse,end:Pulse}){
  if(p.diagram)return pulseDiagram(p,v,q,prior?.q)
  head(p,-1,'Pitch radius',readable(v.radius,3)+' mm')
  head(p,0,'Head mass',readable(v.mass,3)+' kg')
  head(p,1,'Head speed',readable(q.speed,4)+' m/s',accent)
  const travel=(z:Pulse,finish:Pulse)=>({lo:0,hi:500*finish.speed*finish.time,position:500*z.speed*z.time})
  stage(p,{pulse:true,angle:.5*q.alpha*q.time**2,radius:v.radius,travel:travel(q,end),velocity:q.speed,prior:prior&&travel(prior.q,prior.end)})
}
