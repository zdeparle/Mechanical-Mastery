/**
 * Thirty-tooth wheel and twenty-tooth pinion, common module and 20°
 * pressure angle. Both tooth rows occupy the same axial interval. The
 * decorative scale in this illustration is independent of a lab preset.
 */
import { Path2D } from '@napi-rs/canvas'
import {
  add, arc, between, Burin, cap, cylinder, dark, disk, dot, Face, graphite, ink, ivory, lerp, mag, mid,
  minus, mul, normal, oxide, type P, paper, plate, polar, poly, rad, red, redLight, redShade, samples,
  series, tau, trim, turn, unit, wash
} from './vignette-ink'

const M=28,pressure=20*rad,thickness=5.55*M
const camera=new Face(40.5,2.55)
const intoWheel=mul(camera.forward,-thickness)
const circular=(t:number)=>Math.tan(t)-t
type Edge={pts:P[],kind:'root'|'tip'|'flank'}
type Wheel={n:number,r:number,center:P,origin:number,pinion:boolean,rim:Path2D,edges:Edge[]}

function involute(n:number){
  const r=n*M*.5,base=r*Math.cos(pressure),root=r-1.25*M,tip=r+M
  const angle=(radius:number)=>Math.PI/(2*n)+circular(pressure)-circular(Math.acos(Math.min(1,base/radius)))
  const gap=.215*M/root
  const start=Math.max(root+.215*M,base),w=angle(start)
  const A=polar(root,-w-gap),B=polar(root,-w),C=polar(root+.215*M,-w)
  const leading=[...samples(6,t=>between(between(A,B,t),between(B,C,t),t)),
    ...samples(16,t=>{
      const R=lerp(start,tip,t)
      return polar(R,-angle(R))
    })]
  const trailing=leading.map(([x,y]):P=>[x,-y]).reverse()
  const regions:Edge[]=[
    {pts:leading,kind:'flank'},
    {pts:arc([0,0],tip,-angle(tip),angle(tip),7),kind:'tip'},
    {pts:trailing,kind:'flank'},
    {pts:arc([0,0],root,w+gap,tau/n-w-gap,7),kind:'root'}
  ]
  return {r,regions}
}

function wheel(center:P,n:number,origin:number,pinion=false):Wheel{
  const {r,regions}=involute(n),edges:Edge[]=[],all:P[]=[]
  for(let i=0;i<n;i++){
    const turnBy=origin+i*tau/n
    for(const q of regions){
      const pts=q.pts.map(v=>turn(v,turnBy))
      edges.push({pts,kind:q.kind})
      all.push(...pts)
    }
  }
  return {center,n,r,origin,pinion,rim:poly(all),edges}
}

/** Solve the resting position from the actual addendum contours rather
 * than balancing both gears on their pitch circles. */
export function gearPositions(){
  const n=30,m=20,D=(n+m)*M*.5
  const origin=Math.PI*.5+.025
  const large=wheel([0,0],n,origin)
  const pinionPhase=(theta:number)=>theta+Math.PI-(Math.PI+n*(origin-theta))/m
  const support=(w:Wheel)=>Math.max(...w.edges.flatMap(e=>e.pts.map(q=>q[1])))
  let theta=Math.asin((n-m)/(n+m))
  for(let i=0;i<12;i++){
    const small=wheel([0,0],m,pinionPhase(theta),true)
    theta=Math.asin((support(large)-support(small))/D)
  }
  const pinion=wheel(polar(D,theta),m,pinionPhase(theta),true)
  return {pair:[large,pinion],theta,D,M,pressure,ground:support(large)}
}

/** Sort exposed tooth returns from both wheels together. Each strip
 * follows a single flank, root or addendum circle. The faces at z=0
 * are always nearer to the eye than these negative-z surfaces. */
function returns(p:Burin,pair:Wheel[]){
  type Wall={q:P[],depth:number,pinion:boolean,kind:Edge['kind']}
  const walls:Wall[]=[]
  const dir=unit(intoWheel)
  for(const g of pair){
    p.at(...add(g.center,intoWheel),()=>p.fill(g.rim,g.pinion?redShade:graphite,5.7,dark))
    for(const edge of g.edges){
      let q:P[]=[]
      const finish=()=>{
        if(q.length>1){
          walls.push({q,depth:dot(between(q[0],q.at(-1)!,.5),dir),pinion:g.pinion,kind:edge.kind})
          q=[]
        }
      }
      for(let i=1;i<edge.pts.length;i++){
        const a=add(edge.pts[i-1],g.center),b=add(edge.pts[i],g.center)
        const outward=mul(normal(minus(b,a)),-1)
        if(dot(outward,intoWheel)>0){
          if(!q.length)q.push(a)
          q.push(b)
        }else finish()
      }
      finish()
    }
  }
  walls.sort((a,b)=>a.depth-b.depth)
  const axial=Math.atan2(dir[1],dir[0])
  for(const {q,pinion,kind} of walls){
    const a=q[0],b=q.at(-1)!,far=q.map(v=>add(v,intoWheel))
    const outline=poly([...q,...far.slice().reverse()])
    const normalOut=unit(mul(normal(minus(b,a)),-1)),cosine=dot(normalOut,[-.44,-.89])
    const light=cap((cosine+.79)*.64)*(kind==='root'?.42:1)
    const colors=pinion?[redShade,oxide,red,redLight]:[graphite,'#9A988E',wash,ivory]
    p.fill(outline,colors[Math.min(3,Math.floor(light*4))],3.4,dark)
    const distance=mag(minus(b,a))
    if(distance>1.5){
      // Wear lines are ruled across each flank. On a crest they
      // turn through a quarter revolution with the cutting direction.
      const tip=kind==='tip'
      p.hatch(outline,tip?axial+1.18:axial-.027,tip?5.65:5.3,
        t=>1.25+(tip?1.43:2.14)*(1-light)+.56*Math.sin(t*5.1+.08*a[1]),pinion?dark:ink)
      p.clip(outline,()=>{
        if(kind==='root'||light<.36)p.hatch(outline,tip?axial:axial+1.31,6.5,1.72,dark)
        const glint=pinion?redLight:ivory
        for(const [i,j] of [[.08,.53],[.70,.95]]){
          p.cut(add(between(a,b,.19),intoWheel,i),add(between(a,b,.19),intoWheel,j),2.2,glint)
        }
        if(kind==='tip'){
          for(let i=0;i<8;i++){
            const f=.24+i*.071
            const x=add(a,intoWheel,f)
            p.cut(x,add(x,minus(b,a),.22),1.4,graphite)
          }
        }
      })
    }
    p.lines(far,4.15,dark)
    p.line(a,far[0],3.8,dark)
    p.line(b,far.at(-1)!,3.8,dark)
  }
}

/** A pair of angular arcs joined by radiused transitions to a straight
 * spoke. The cavities are blind, so the hatching on the floor is visible. */
function pocket(inner:number,outer:number,web:number,corner:number){
  const low=Math.PI/6-Math.asin(web/inner),high=Math.PI/6-Math.asin(web/outer)
  const a=polar(inner,-low),b=polar(outer,-high),u=unit(minus(b,a))
  const path=new Path2D()
  path.moveTo(...polar(inner,-low+corner/inner))
  path.quadraticCurveTo(...a,...add(a,u,corner))
  path.lineTo(...add(b,u,-corner))
  path.quadraticCurveTo(...b,...polar(outer,-high+corner/outer))
  path.arc(0,0,outer,-high+corner/outer,high-corner/outer)
  const reverse=([x,y]:P):P=>[x,-y]
  path.quadraticCurveTo(...reverse(b),...reverse(add(b,u,-corner)))
  path.lineTo(...reverse(add(a,u,corner)))
  path.quadraticCurveTo(...reverse(a),...polar(inner,low-corner/inner))
  path.arc(0,0,inner,low-corner/inner,-low+corner/inner,true)
  path.closePath()
  return path
}

function pockets(p:Burin,g:Wheel){
  const inner=M*(g.pinion?4.09:5.72),outer=g.r-3.13*M,web=g.pinion?14:22
  const rise=mul(camera.forward,-(g.pinion?1.08:1.65)*M)
  const phase=g.pinion?g.origin+tau*.135:g.origin-tau*.039
  const size=g.pinion?12:19
  for(let i=0;i<6;i++){
    const theta=phase+(i+.5)*Math.PI/3
    const wall=pocket(inner,outer,web,size),shift=turn(rise,-theta)
    const depth=Math.atan2(shift[1],shift[0]),outside=dot(unit(shift),[1,0])
    p.at(0,0,()=>{
      p.stroke(wall,16,graphite)
      p.stroke(wall,13,ivory)
      p.stroke(wall,8.2,graphite)
      p.stroke(wall,5.4,wash)
      p.fill(wall,mid)
      p.hatch(wall,depth,5.5,t=>2.7+.8*Math.sin(t*tau))
      p.clip(wall,()=>{
        // A bevel on the inside return catches a short line of light.
        p.at(...mul(shift,.18),()=>p.stroke(wall,1.9,ivory))
        p.at(...mul(shift,.86),()=>p.stroke(wall,8,dark))
        p.at(...shift,()=>{
          p.fill(wall,p.gradient([inner,0],[outer,0],[graphite,'#BAB8AF',wash,'#C3BCAF',graphite]),4,dark)
          p.clip(wall,()=>{
            const rnd=series(246+i)
            for(let radius=inner+3;radius<outer;radius+=4.8+rnd()*.42)
              p.ring(0,0,radius,1.82+.89*Math.cos((radius-inner)/(outer-inner)*tau)+.75*cap(.5+.47*Math.sin(theta+.59)),dark,-.58,.58)
            const count=Math.round(outer/5.38)
            for(let k=0;k<count;k++){
              const a=lerp(-.5,.5,k/count)
              const R=lerp(inner,outer,.54+.24*Math.sin(3.1*a+theta)+.043*rnd())
              p.cut(polar(inner,a),polar(R,a+.062),1.89,dark,.02,.49)
            }
            p.stroke(wall,16,ink)
            if(outside<0)p.stroke(wall,5,mid)
          })
        })
      })
      p.stroke(wall,4.4,ink)
    },theta)
    p.at(0,0,()=>{
      const y=web-6
      const random=series(467+i)
      for(const side of [-1,1]){
        p.cut([inner+3,side*y],[outer-6,side*y],side<0?2.45:1.87,graphite)
        p.cut([inner+9,side*(y-2.9)],[outer-11,side*(y-2.9)],2.15,ivory)
        const N=side===1?5:3
        for(let j=0;j<N;j++){
          const z=side*(y-1.9-3.7*j)
          const end=inner+(outer-inner)*(.32+random()*.12)*(1-j/N)
          p.cut([inner-6,z],[end,z],1.45,ink,.05,.58)
          p.cut([outer-1,z],[outer-.13*(outer-inner)*random(),z],1.28,graphite)
        }
        for(let j=0;j<8;j++)p.circle(lerp(inner,outer,random()),side*(1+random()*y),1,graphite)
      }
    },theta-Math.PI/6)
  }
}

function concentricCuts(p:Burin,r:number,small:boolean){
  const count=Math.round(tau*r/6.33)
  const random=series(small?936:423)
  for(let i=0;i<count;i++){
    const q=tau*(i+.17*random())/count
    const light=cap(.49+.43*Math.sin(q+.39))
    const h=(small?5:9)+light*(small?7:22)+random()*3
    const a=polar(r,q),b=polar(r-h,q-.003)
    p.cut(a,b,small?1.55+light*.55:1.3+light*1.28,small?redShade:ink,.035,.65)
    if(i%4===0)p.circle(...polar(r-h-3.5,q),1.15,graphite)
  }
}

/** Keyseat and the visible inside of a through bore. The combined hub
 * and tooth thickness exceeds the depth visible through this opening. */
function bore(p:Burin,r:number,theta:number){
  const hole=disk(0,0,r),slot=poly([[-.245*r,-1.15*r],[.245*r,-1.15*r],[.245*r,-.89*r],[-.245*r,-.89*r]])
  const beta=theta+Math.PI/2
  const key=new Path2D()
  key.addPath(slot,{a:Math.cos(beta),b:Math.sin(beta),c:-Math.sin(beta),d:Math.cos(beta)})
  p.fill(hole,p.gradient([-.4*r,-.45*r],[.7*r,.67*r],[dark,ink,graphite,mid,wash]),4.1)
  const d=unit(camera.forward),base=Math.atan2(d[1],d[0])
  p.clip(hole,()=>{
    const glint=p.gradient([-r,-r],[r,.35*r],[ink,mid,wash,ivory])
    for(let t=.07;t<2;t+=.102){
      const a=mul(d,-r*t)
      const extent=Math.acos(t*.5)
      p.ring(...a,r,2.5,dark,base-extent,base+extent)
      const h=mul(d,-r*(t+.043))
      p.ring(...h,r,1.44,glint,base+extent*(.13+.1*t),base+extent*.94)
      p.ring(...h,r,1.11,graphite,base-extent*.92,base-extent*.63)
    }
    const random=series(450)
    for(let i=0;i<28;i++){
      const a=base+Math.PI*(i/27-.5),q=polar(r,a)
      p.cut(q,add(q,d,-r*(.15+random()*.44)),1.7,dark)
    }
    p.ring(0,0,r-1.8,4.75,dark)
    p.ring(0,0,r-3.8,1.52,ivory,base+.17,base+1.1)
  })
  p.fill(key,dark,2.4,ink)
  p.at(0,0,()=>{
    p.line([-.18*r,-1.10*r],[.18*r,-1.10*r],1.8,mid)
    p.line([.18*r,-1.10*r],[.18*r,-.95*r],1.6,wash)
  },beta)
}

/** Turned flange, boss and front chamfer, concentric with the tooth row. */
function hub(p:Burin,g:Wheel){
  const s=M*(g.pinion?.76:1),grad=(r:number)=>p.gradient([-r,-r],[r,.62*r],[wash,ivory,paper,'#D6D3CA',ivory])
  const step=(rise:number,r:number,fn:()=>void)=>{
    const axis=mul(camera.forward,rise*s)
    cylinder(p,axis,r*s,grad(r*s),4.4)
    p.at(...axis,fn)
  }
  p.circle(0,0,5.23*s,wash,3.9,ink)
  p.ring(0,0,5.05*s,2.6,ink)
  step(.52,4.97,()=>{
    p.ring(0,0,4.76*s,2.2,graphite)
    p.ring(0,0,4.62*s,1.7,ivory)
    p.ring(0,0,4.43*s,2.2,ink,1.09,3.85)
    step(.58,4.24,()=>{
      p.ring(0,0,4.01*s,1.8,graphite)
      p.ring(0,0,3.85*s,1.9,ink,-.3,1.59)
      step(g.pinion?1.21:1.87,3.59,()=>{
        p.ring(0,0,3.31*s,2.25,graphite)
        p.ring(0,0,3.1*s,1.55,ivory)
        p.ring(0,0,2.65*s,2.3,graphite)
        const front=disk(0,0,3.42*s)
        p.grain(front,430,g.n,(x,y)=>.18+.24*Math.sin(Math.atan2(y,x)+.8),1.35)
        const N=Math.round(3.28*s*tau/5.3)
        for(let i=0;i<N;i++){
          const t=tau*i/N
          const u=cap(.5+.5*Math.sin(t+.32))
          p.cut(polar(3.31*s,t),polar((3.2-.38*u)*s,t),1.7,ink)
        }
        bore(p,2.04*s,g.pinion?-1.068:-1.97)
      })
    })
  })
}

function wheelFace(p:Burin,g:Wheel){
  const r=g.r-1.25*M,R=g.r+M
  p.at(...g.center,()=>{
    const faceColor=g.pinion?
      p.gradient([-r,-r],[r,r],['#FF683A',red,'#FC4A1E','#DA3815']):
      p.gradient([-r,-r],[r,r],[ivory,paper,ivory,wash,paper])
    p.fill(g.rim,faceColor,5.6,dark)
    p.clip(g.rim,()=>{
      p.stroke(g.rim,12.5,g.pinion?'#FF8760':ivory)
      // Small marks deepen towards the root fillets, leaving the cutting
      // flanks and the tooth tips clean.
      const random=series(2710+g.n)
      for(let i=0;i<g.n;i++){
        const theta=g.origin+tau*i/g.n
        const u=cap(.45+.5*Math.sin(theta+.42))
        p.at(0,0,()=>{
          for(let j=0;j<16;j++){
            const a=(random()-.5)*1.64*M
            const t=lerp(r-3,R-3,random()**1.68)
            p.circle(t,a,.54+random()*.91,g.pinion?oxide:graphite)
          }
          for(let j=-3;j<=3;j++){
            p.cut([r-2,j*5.6],[r+(12+random()*23)*u,j*5.4],1.56,g.pinion?oxide:graphite)
          }
          for(const i of [-1,1]){
            p.cut([R-2,i*8.4],[R-14,i*11.4],1.35,g.pinion?redShade:graphite)
          }
        },theta)
      }
    })
    p.stroke(g.rim,4.95,dark)
    if(g.pinion){
      // The red part is the steel toothed rim around a bare metal web.
      p.circle(0,0,r-.98*M,paper,4,dark)
      p.ring(0,0,r-.8*M,2,redLight)
      p.ring(0,0,r-1.17*M,2.4,graphite)
      concentricCuts(p,r-.30*M,true)
    }else{
      p.ring(0,0,r-8,1.8,graphite,.12,2.51)
      p.ring(0,0,r-12,1.8,ivory,.2,2.61)
      p.ring(0,0,r-1.47*M,2.65,ink)
      p.ring(0,0,r-1.63*M,1.58,graphite)
      p.ring(0,0,r-1.28*M,1.65,mid)
      concentricCuts(p,r-10,false)
    }
    pockets(p,g)
    hub(p,g)
  })
}

export function renderGears(){
  const {pair}=gearPositions()
  const source=plate(1510,1260,p=>{
    const o:P=[584,613]
    for(const [i,g] of pair.entries()){
      const rim=g.edges.flatMap(q=>q.pts.map(u=>add(u,g.center)))
      const [x,y]=add(o,rim.map(u=>camera.toScreen(u)).reduce((a,b)=>a[1]>b[1]?a:b))
      const r=i?214:245
      p.ground(x-27,y-6,r*1.44,37,-.027,1208+i,.98)
      p.ground(x-48,y-3,r*.83,18,.057,167+i,.96)
    }
    camera.apply(p,...o,()=>{
      returns(p,pair)
      for(const g of pair)wheelFace(p,g)
    })
  })
  return trim(source,1024)
}
