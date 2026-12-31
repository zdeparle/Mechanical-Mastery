import { Axon, type P3 } from './axon'
import { fmt } from './factory'
import { readable } from './format'
import { gearPair } from './physics'
import { accent, gold, ink, muted, paper, part, tau, wash, type Plate } from './plate'
import type { Point, Values } from './types'

/** Unit module, external full-depth spur teeth. The working flanks are
 * involutes of the base circle. Below roll contact the root relief is
 * schematic. This drawing describes transmission, not a cutter profile. */
const phi=Math.PI/9
const inv=(u:number)=>Math.tan(u)-u
const polar=(r:number,q:number):Point=>[r*Math.cos(q),r*Math.sin(q)]
const trainWidth=6.5, idlerCount=30
type Wheel={x:number,n:number,angle:number,input:boolean}
type Profile={rim:Point[],edges:Point[][]}
function tooth(n:number):Profile{
  const r=n/2,b=r*Math.cos(phi),tip=r+1,root=r-1.25
  const half=(R:number)=>Math.PI/(2*n)+inv(phi)-inv(Math.acos(Math.min(1,b/R)))
  const cut=Math.max(root+.12,b),w=half(cut),gap=(Math.PI/n-w)*.20
  const left:Point[]=[polar(root,-w-gap),polar(root+.05,-w-gap*.22)]
  for(let i=0;i<=5;i++){
    const R=cut+(tip-cut)*i/5
    left.push(polar(R,-half(R)))
  }
  const right=left.map(([x,y]):Point=>[x,-y]).reverse()
  const cap=[left.at(-1)!,polar(tip,0),right[0]]
  const rootArc=[right.at(-1)!,polar(root,Math.PI/n),polar(root,tau/n-w-gap)]
  return {rim:[...left,cap[1],...right,rootArc[1]],edges:[left,cap,right,rootArc]}
}
const rot=([x,y]:Point,c:number,s:number):Point=>[c*x-s*y,s*x+c*y]
function section(g:Wheel):Profile{
  const one=tooth(g.n),rim:Point[]=[],edges:Point[][]=[]
  for(let k=0;k<g.n;k++){
    const u=g.angle+k*tau/g.n,c=Math.cos(u),s=Math.sin(u)
    for(const v of one.rim)rim.push(rot(v,c,s))
    for(const edge of one.edges)edges.push(edge.map(v=>rot(v,c,s)))
  }
  return {rim,edges}
}

/** External contact reverses the pitch velocity. At t = 0 a tooth on the
 * right of the driver enters a space at the left of its mate. Even and odd
 * tooth counts work alike. The idler has an even count, so its opposite
 * space receives the left tooth of the output. Clockwise input is positive. */
function train(v:Values,angle:number):Wheel[]{
  const result=[{x:0,n:v.driver,angle,input:true}]
  if(v.idler)result.push({x:(v.driver+idlerCount)/2,n:idlerCount,
    angle:Math.PI-(Math.PI+angle*v.driver)/idlerCount,input:false})
  result.push({x:(v.driver+v.driven)/2+v.idler*idlerCount,n:v.driven,
    angle:Math.PI+(v.idler?angle*v.driver:-Math.PI-angle*v.driver)/v.driven,input:false})
  return result
}

function bench(p:Plate,gears:Wheel[],front:number){
  const view=new Axon(p,0,0,1,[0,0,0],16)
  const points:Point[]=[]
  for(const g of gears){
    const radius=g.n/2+1
    for(const y of [front,front+trainWidth]){
      const [x0,y0]=view.q(g.x,y,0)
      const w=radius*view.horizontal[0]
      const h=radius*Math.hypot(view.vertical[0],view.vertical[2])
      points.push([x0-w,y0-h],[x0+w,y0+h])
    }
    for(const d of [-1,1]){
      points.push(view.q(g.x+d*7,14,d*6),view.q(g.x+d*3,front-4-5*p.explode,d*3))
    }
  }
  const x=points.map(q=>q[0]),y=points.map(q=>q[1])
  const l=Math.min(...x),r=Math.max(...x),b=Math.max(...y),t=Math.min(...y)
  const s=Math.min(639/(r-l),348/(b-t))
  return new Axon(p,606-(l+r)*s/2,276-(b+t)*s/2,s,[0,0,0],16)
}

function journal(a:Axon,g:Wheel,y:number){
  const p=a.p,x=g.x
  a.tube([x,11,0],[x,8,0],6.8,'hatched')
  a.tube([x,8,0],[x,7,0],5.7)
  a.plane([x,7,0],'front',()=>{
    p.circle(0,0,4.5,wash,ink,1.6/a.s)
    p.circle(0,0,3.7,paper,ink,1.2/a.s)
    for(let i=0;i<6;i++){
      const q=polar(5.06,i*tau/6)
      p.circle(...q,.34,ink)
    }
  })
  a.tube([x,7,0],[x,trainWidth,0],3.9,'hatched')
  a.tube([x,trainWidth,0],[x,-1.6,0],2.1,'plain')
  a.plane([x,-1.6,0],'front',()=>p.circle(0,0,1,ink))
  if(p.explode>0)a.witness([x,-1.6,0],[x,y,0])
}

/** Project the actual tooth walls as short ruled surfaces. Order all
 * visible flanks together so one wheel can hide the root of its neighbor. */
function walls(a:Axon,gears:Wheel[],profiles:Profile[],y:number){
  const p=a.p,dx=a.eye[0],dy=-a.eye[2],s=a.s
  const sides:{depth:number,path:Point[],fill:string}[]=[]
  for(const [j,g] of gears.entries()){
    const xyz=([u,v]:Point,d:number):P3=>[g.x+u,d,-v]
    const back=y+trainWidth
    p.path(profiles[j].rim.map(q=>a.project(xyz(q,back))),ink,1.65,g.input?part:wash)
    for(const [i,edge] of profiles[j].edges.entries()){
      const [x0,y0]=edge[0],[x1,y1]=edge.at(-1)!
      if((y1-y0)*dx-(x1-x0)*dy<=0)continue
      const depth=(g.x+(x0+x1)/2)*dx+(y0+y1)*dy/2
      const path=[...edge.map(q=>a.project(xyz(q,y))),...edge.map(q=>a.project(xyz(q,back))).reverse()]
      sides.push({depth,path,fill:g.input?(i%4===1?part:accent):i%4===1?paper:wash})
    }
  }
  for(const {path,fill} of sides.sort((x,y)=>x.depth-y.depth)){
    p.path(path,ink,Math.min(1.3,s*.26),fill)
    if(p.reduced)continue
    const ix=path.length/2-1
    const n=Math.floor(Math.hypot(path[ix][0]-path[0][0],path[ix][1]-path[0][1])/2.7)
    for(let i=1;i<n;i++){
      const k=Math.round(i*ix/n)
      p.path([path[k],path[path.length-1-k]],ink,.84)
    }
  }
}

/** Recessed web, blind balancing pockets, keyed bore and retaining screw.
 * Concentric tooling marks belong to the front plane of the casting. */
function wheel(a:Axon,g:Wheel,profile:Profile,y:number){
  const p=a.p,s=a.s,R=g.n/2-1.25,tone=g.input?part:paper
  // A positive depth follows +Y. Resolve the projected generator back
  // through the rotating XY coordinates of the drawing plane.
  const d=rot([a.horizontal[1]/a.horizontal[0],Math.tan(16*Math.PI/180)/-a.horizontal[0]],
    Math.cos(g.angle),-Math.sin(g.angle))
  a.plane([g.x,y,0],'front',()=>{
    p.path(profile.rim,ink,1.8/s,tone)
    p.at(0,0,g.angle,()=>{
      const C=(r:number,fill:string,w=1.2)=>p.circle(0,0,r,fill,ink,w/s)
      const hub=Math.max(3,Math.min(4.7,.32*R)),web=R*.82
      C(R*.97,tone)
      if(!p.reduced){
        const n=Math.round(tau*R*s/3)
        p.c.beginPath()
        for(let i=0;i<n;i++){
          const q=i*tau/n
          p.c.moveTo(...polar(.945*R,q))
          p.c.lineTo(...polar(R*(.86+.04*Math.sin(q)),q))
        }
        p.c.strokeStyle=ink;p.c.lineWidth=.86/s;p.c.stroke()
      }
      C(web,g.input?accent:wash,1.8)
      C(web-.36,g.input?part:paper)
      if(R>11) {
        const pocket=(web-hub)*.31,rc=(web+hub)/2
        for(let k=0;k<6;k++){
          const [x,h]=polar(rc,(k+.5)*tau/6)
          const q=pocket-.14,depth=Math.min(pocket*.91,3.8)
          const X=x+d[0]*depth,H=h+d[1]*depth
          p.circle(x,h,pocket+.17,tone,ink,1.3/s)
          p.circle(x,h,q,g.input?accent:wash,ink,1.5/s)
          p.c.save()
          p.c.clip()
          if(!p.reduced){
            p.hatch([[x-q,h-q],[x+q,h-q],[x+q,h+q],[x-q,h+q]],2.5/s,Math.atan2(d[1],d[0]),ink,.84/s)
          }
          p.circle(X,H,q,g.input?part:paper,ink,1.4/s)
          if(!p.reduced){
            const a=Math.atan2(d[1],d[0])
            for(const [i,w] of [[.22,1.2],[.49,.82],[.81,.72]]){
              p.arc(X,H,q-i,a+1.55+i*.72,a+5.1-i*.8,ink,w/s)
            }
          }
          p.c.restore()
          p.circle(x,h,q,'transparent',ink,1.5/s)
        }
      }
      if(!p.reduced){
        p.arc(0,0,web-.67,-g.angle+1,-g.angle+3,ink,.9/s)
        p.arc(0,0,web-.89,-g.angle+1.25,-g.angle+2.79,ink,.75/s)
        for(let i=0;i<6&&R>11;i++){
          const angle=tau*i/6
          p.line(...polar(hub+.4,angle-.07),...polar(web-.44,angle-.028),ink,.85/s)
          p.line(...polar(hub+.4,angle+.07),...polar(web-.44,angle+.028),ink,.85/s)
        }
      }
      C(hub+.4,g.input?accent:wash,1.4)
      C(hub,tone)
      C(2.12,ink)
      p.box(-.48,-2.5,.96,.6,ink)
      // One index follows the same tooth through a complete revolution.
      p.line(hub+.18,0,R*.945,0,g.input?paper:part,Math.max(.44,5/s))
      p.circle(R*.90,0,.33,g.input?ink:part)
    })
  })
  const z=y-1.55-6*p.explode
  if(p.explode)a.witness([g.x,y,0],[g.x,z,0])
  a.tube([g.x,z+1.55,0],[g.x,z,0],2.8,'hatched',1.4)
  a.plane([g.x,z,0],'front',()=>{
    p.circle(0,0,2.4,paper,ink,1.1/s)
    p.circle(0,0,1.74,wash,ink,1.32/s)
    p.face(Array.from({length:6},(_,i)=>polar(1.03,g.angle+i*tau/6)),ink,0,0,1.1/s)
  })
}

/** Watch whole teeth cross a common rolling line. The pitch point
 * is fixed. The working contact travels along the line of action. */
function pitchDetail(a:Axon,gears:Wheel[],profiles:Profile[],front:number){
  const p=a.p,at=gears[0].n/2
  const [X,Y]=a.q(at,front,0)
  const x=139,y=251,r=111,s=23
  const z=Math.max(96,Y-1.3*a.s*(at+2))
  const lead:Point[]=[[x,y],[x+104,z],[X-22,z],[X,Y]]
  p.path(lead,paper,4.2)
  p.path(lead,ink,1.6)
  p.circle(X,Y,5,part,paper,1.9)
  p.circle(x,y,r,paper,ink,2.5)
  p.c.save()
  p.c.clip()
  p.at(x,y,0,()=>{
    for(const [i,g] of gears.slice(0,2).entries()){
      const u=(g.x-at)*s
      p.path(profiles[i].rim.map(([v,w])=>[u+v*s,w*s]),ink,2.35,i?paper:part)
      const R=g.n*s/2
      for(let k=3;k<=9;k++){
        const cut=i?Math.PI:0
        p.arc(u,0,R-(1.25+.14*k)*s,cut-1,cut+1,ink,k===3?2:.88)
      }
      p.arc(u,0,R,0,tau,ink,2,[10,6])
    }
    p.line(-10,0,10,0,ink,1.5)
    p.circle(0,0,6,ink,paper,2)
  })
  p.c.restore()
  p.circle(x,y,r,'transparent',ink,2.5)
  p.text('Pitch point',x,398,ink,27)
}

function pitchView(p:Plate,gears:Wheel[],profiles:Profile[]){
  const x0=-gears[0].n/2-1,g=gears.at(-1)!,x1=g.x+g.n/2+1
  const s=Math.min(810/(x1-x0),332/(Math.max(...gears.map(g=>g.n))+2))
  const X=(x:number)=>480+s*(x-(x0+x1)/2),y=278
  p.line(X(x0)-30,y,X(x1)+30,y,muted,1.4,[19,5,3,5])
  for(const [i,w] of gears.entries()){
    const R=w.n*s/2
    p.at(X(w.x),y,0,()=>{
      p.path(profiles[i].rim.map(([u,v])=>[u*s,v*s]),ink,1.75,paper)
      p.circle(0,0,R,'transparent',accent,2.45)
      p.line(-R,0,R,0,muted,1.35,[19,5,3,5])
      p.line(0,-R,0,R,muted,1.35,[19,5,3,5])
      p.line(0,0,...polar(R,w.angle),accent,4)
      p.circle(...polar(R,w.angle),4.8,part,ink,1.3)
      const r=Math.min(R*.62,90)
      const span=i===1?-2.1:2.1
      p.spin(0,0,r,-Math.PI/2-span*.5,-Math.PI/2+span*.5,'motion',3.6)
      p.circle(0,0,Math.min(14,.22*R),w.input?part:paper,ink,2)
      p.circle(0,0,2,ink)
    })
  }
  for(const w of gears.slice(1))p.circle(X(w.x-w.n/2),y,5.8,ink,paper,1.5)
}

export function gearDrawing(p:Plate,v:Values,t:number,baseline?:Values){
  const r=gearPair(v,t)
  // Slow motion. Cap the number of pitches traversed so the indexed tooth
  // stays trackable. At 1,200 rpm and 18 teeth this gives three turns.
  const elapsed=t*Math.min(.15,54*60/(v.speed*v.driver))
  const gears=train(v,r.input*elapsed),profiles=gears.map(section)
  if(p.diagram)pitchView(p,gears,profiles)
  else{
    const y=-11*p.explode,a=bench(p,gears,y)
    for(const g of gears)journal(a,g,y)
    walls(a,gears,profiles,y)
    gears.forEach((g,i)=>wheel(a,g,profiles[i],y))
    pitchDetail(a,gears,profiles,y)
  }
  const turns=(x:number)=>readable(x,3)+(readable(Math.abs(x),3)==='1'?' turn':' turns')
  const speed=(w:number)=>(w>0?'+':'')+readable(w*30/Math.PI,2)+' rpm'
  p.label('Input · '+v.driver+' teeth',39,32,accent,25,'left')
  p.value(speed(r.input),39,73,ink,31,'left',302)
  p.label('Output · '+v.driven+' teeth',921,32,muted,25,'right')
  p.value(speed(r.out),921,73,ink,31,'right',302)
  p.value(v.idler?'Idler · '+idlerCount+' teeth':'Direct mesh',480,50,ink,25,'center',259)
  if(baseline){
    p.value('Saved  '+speed(gearPair(baseline,t).out),480,499,muted,30)
  }else if(p.diagram){
    p.value(turns(r.input*elapsed/tau),39,499,gold,29,'left')
    p.value('t = '+fmt(elapsed*1000,2)+' ms',480,499,ink,27)
    p.value(turns(r.out*elapsed/tau),921,499,gold,29,'right')
  }else{
    p.value(fmt(v.torque*t)+' N·m in',39,499,ink,29,'left')
    p.value(fmt(100*r.eta,3)+'% through',480,499,muted,27)
    p.value(fmt(r.outPower)+' W out',921,499,ink,29,'right')
  }
}
