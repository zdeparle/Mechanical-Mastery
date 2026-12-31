/**
 * Cutaway centrifugal pump. The seven vanes and the increasing radius
 * of the collecting passage follow the model in rigs/fluids-pump.ts.
 * The inlet turns behind the casing to feed the annular eye. The
 * delivery passage opens tangentially upwards beside the cutwater.
 */
import type { Path2D } from '@napi-rs/canvas'
import {
  add, arc, between, Burin, cap, cylinder, dark, disk, dot, Face, graphite, ink, ivory, lerp,
  mag, mid, minus, mul, normal, oxide, type P, paper, plate, polar, poly, quad,
  red, redLight, redShade, samples, series, tau, trim, unit, wash
} from './vignette-ink'

const scale=3.9,view=new Face(25,8.2),d=view.forward
const at=(x:number,y:number,z:number):P=>add([x,y],d,z)
const u=(path:P[],depth:number)=>path.map(v=>add(v,d,depth))
const surf=(p:Burin,z:number,fn:()=>void)=>p.at(...mul(d,z),fn)
const quadratic=(A:P,B:P,C:P,n:number)=>samples(n,t=>between(between(A,B,t),between(B,C,t),t))
const point=(f:number,w=0)=>polar(77+24*f+w,-.64-(tau-.64)*f)
const spiral=(w:number,first:number,n=300)=>samples(n,t=>point(lerp(first,1,t),w))

function tap(p:Burin,x:number,y:number,r:number){
  p.circle(x,y,r+.79,wash,.58)
  p.circle(x,y,r,dark,.45)
  for(let i=1;i<=3;i++){
    p.ring(x-i*.41,y-i*.13,r*.88,.42,i===1?paper:mid,-.49,1.01)
  }
  p.ring(x,y,r+.52,.39,ivory,-.16,2.1)
}

/** The side elevation is clipped to an elliptical flange. */
function suction(p:Burin){
  const x=-157,z=-68,r=50,W=14,L=106,bore=24
  // In this local view x is along the pipe, and the circle lies in YZ.
  const q=(a:number,R:number,c:number):P=>at(c,R*Math.sin(a),z+R*Math.cos(a))
  const rim=(c:number,R:number)=>poly(samples(140,t=>q(t*tau,R,c)))
  const barrel=(a:number,b:number,R:number,S:number,deep=false)=>{
    const tip=Math.atan2(1,d[1])
    const strip=(c:number,r:number)=>samples(105,t=>q(tip-Math.PI+t*Math.PI,r,c))
    const shape=poly([...strip(a,R),...strip(b,S).reverse()])
    const center=at(a,0,z)
    p.fill(shape,p.gradient(add(center,[0,-R]),add(center,[0,R]),[ivory,wash,mid,'#736F67',graphite]),1.4)
    p.clip(shape,()=>{
      const N=Math.round(Math.PI*S/1.74)
      for(let i=0;i<=N;i++){
        const t=lerp(tip-Math.PI,tip,i/N)
        const origin=q(t,R,a),end=q(t,S,b),light=cap(.5-.5*Math.sin(t))
        if(deep)p.line(origin,end,.42+.66*(1-light),ink)
        else{
          p.cut(origin,end,.29+.64*(1-light),ink,.015,.11)
          if(i%3>0&&light>.5)p.cut(between(origin,end,.23),between(origin,end,.69),.54,ivory)
        }
      }
      if(!deep)p.hatch(shape,1.48,1.82,t=>.24+.47*t,ink)
      for(const v of [2,5.7]){
        p.stroke(rim(a+v,R),.58,ink)
        p.stroke(rim(a+v+1,R),.56,paper)
      }
    })
    p.stroke(shape,1.31,dark)
  }
  barrel(x+W,x+L,35,34)
  barrel(x+W,x+29,39,35,true)
  barrel(x,x+W,r,r,true)
  // Flange gasket land, recessed through-bolts and the inlet throat.
  p.at(...at(x,0,z),()=>{
    p.c.transform(d[0],d[1],0,1,0,0)
    const front=disk(0,0,r)
    p.fill(front,p.gradient([-r,-r],[.23*r,r],[ivory,paper,wash,ivory]),2.05)
    p.ring(0,0,r-2.75,.88,ink)
    p.ring(0,0,31,.97,graphite)
    p.ring(0,0,29,.83,ink)
    p.grain(front,1400,717,(x)=>.09+.18*cap(.5+x/(2*r)),.43)
    for(let i=0;i<8;i++)tap(p,...polar(39.4,(i+.5)*tau/8),4.48)
    p.ring(0,0,bore+3,.91,ink)
    const hole=disk(0,0,bore)
    p.fill(hole,p.gradient([-bore,bore],[bore*.22,-.9*bore],[wash,graphite,ink,dark]),1.44)
    p.clip(hole,()=>{
      for(let t=-1.53;t<1.56;t+=.093){
        const a=polar(bore,Math.PI+t)
        p.cut(a,[bore,a[1]],.41,dark)
      }
      for(let s=0;s<2*bore;s+=2.61){
        p.ring(s,0,bore,.77,dark)
        p.ring(s+.81,0,bore,.51,s<19?ivory:graphite,2.22,3.55)
      }
      p.stroke(hole,3.5,dark)
    })
  })
}

function baseNut(p:Burin,x:number,y:number,z:number){
  const plane=(h:number,n:number)=>Array.from({length:n},(_,i)=>{
    const a=(i+.16)*tau/n
    return at(x+7.4*Math.cos(a),h,z+7.4*Math.sin(a))
  })
  const top=plane(y-7,6),bottom=plane(y-1,6)
  const frame=(height:number,r:number)=>samples(60,t=>at(x+r*Math.cos(t*tau),height,z+r*Math.sin(t*tau)))
  p.fill(poly(frame(y,10.2)),ink,1)
  p.fill(poly(frame(y-1,10.2)),wash,.8)
  for(let i=0;i<6;i++){
    const j=(i+1)%6
    if(bottom[j][0]>bottom[i][0])continue
    const side=poly([bottom[i],bottom[j],top[j],top[i]])
    p.fill(side,i%3?wash:mid,.87)
    p.hatch(side,1.57,1.54,.54)
  }
  p.fill(poly(top),paper,.94)
  p.fill(poly(frame(y-7,3.6)),ink,.48)
}

function stand(p:Burin,x:number,s:number){
  const y=124,h=13,half=35,z1=-63,z2=16,L=x-half,R=x+half
  const contour=(h:number)=>[
    at(L+4,h,z1),at(R-4,h,z1),at(R,h,z1+4),at(R,h,z2-4),
    at(R-4,h,z2),at(L+4,h,z2),at(L,h,z2-4),at(L,h,z1+4)
  ]
  const top=contour(y),foot=contour(y+h)
  p.fill(poly(foot),dark,1.7)
  for(let i=3;i<=6;i++){
    const side=poly([top[i],top[(i+1)%8],foot[(i+1)%8],foot[i]])
    p.fill(side,i===4?paper:wash,1.1)
    p.hatch(side,Math.PI/2,1.89,i===4?.78:1.05)
    p.line(foot[i],foot[(i+1)%8],1.63,dark)
  }
  p.fill(poly(top),ivory,1.2)
  p.grain(poly(top),420,100+s,(_u,v)=>cap(.35+.55*(v-y)/10),.32)
  const web:P[]=[[x-14*s,y-.2],[x+20*s,y-.2],[x-6*s,70],[x-25*s,71]]
  const near=u(web,-9),far=u(web,-46)
  p.fill(poly(far),graphite,1.6)
  const visible=s>0?3:1,j=(visible+1)%4
  const edge=poly([near[visible],near[j],far[j],far[visible]])
  p.fill(edge,mid,1.3)
  p.hatch(edge,Math.atan2(near[j][1]-near[visible][1],near[j][0]-near[visible][0]),1.48,.84)
  const front=poly(near)
  p.fill(front,p.gradient(near[0],near[1],[paper,wash,ivory]),1.46)
  p.clip(front,()=>{
    p.stroke(front,4.4,wash)
    p.hatch(front,1.22*s,1.68,t=>.31+.68*Math.sin(Math.PI*t)**2)
  })
  p.stroke(front,1.1)
  p.line(between(near[0],near[1],.87),between(near[2],near[3],.13),1.1,paper)
  p.line(near[0],near[1],1.48,ink)
  // The rib broadens at the foot. Both anchors pass through the base.
  const rib=[at(x+4*s,y,4),at(x-11*s,74,-8),at(x-17*s,72,-8),at(x-4*s,y,6)]
  p.fill(poly(rib),paper,1.1)
  p.grain(poly(rib),190,660+s,()=>.29,.36)
  p.line(rib[0],rib[1],1.38,ink)
  for(const side of [-1,1])baseNut(p,x+side*23,y,3)
}

function volute(){
  // The cutwater nose separates the tongue from the open discharge.
  const outside:P[]=[
    [49,-142],[49,-106],
    ...quadratic([49,-106],[49,-90],point(.108,18),15),
    ...spiral(18,.108),[119,-142]
  ]
  const passage:P[]=[
    [67,-142],[67,-48],
    ...quadratic([67,-48],[66,-40],point(.012),10),
    ...spiral(0,.012),[101,-142]
  ]
  return {outside,passage}
}

/** Parallel returned faces on an extruded perimeter. Follow the curved
 * casting with short cuts across its axial thickness. */
function casting(p:Burin,outer:P[],z0:number,z1:number){
  const D=mul(d,z1-z0)
  // The body blends into a round neck. Its rear silhouette is the
  // tangent to that cylinder, narrower than the gasket flange.
  const back=outer.map(v=>{
    const amount=cap((-v[1]-94)/31)*cap((v[0]-26)/22)
    const tangent:P=[84-35*Math.hypot(1,d[0]),v[1]-35*d[0]*d[1]/Math.hypot(1,d[0])]
    return v[0]<=50?between(add(v,d,z0),tangent,amount*amount*(3-2*amount)):add(v,d,z0)
  }),front=u(outer,z1)
  p.fill(poly(back),wash,1.8,dark)
  let run:number[]=[]
  const finish=()=>{
    if(run.length<2){run=[];return}
    const outline=poly([...run.map(i=>front[i]),...run.map(i=>back[i]).reverse()])
    p.fill(outline,p.gradient([0,-109],[0,90],[ivory,wash,mid,'#858379',graphite]),1.3)
    const n=Math.ceil(mag(D)/1.74)
    for(let i=1;i<n;i++){
      const t=i/n
      p.lines(run.map(j=>between(front[j],back[j],t)),.23+.24*t,ink)
    }
    let arcLength=0
    for(let i=1;i<run.length;i++){
      const a=run[i-1],b=run[i],length=mag(minus(front[a],front[b]))
      const tangent=unit(minus(front[b],front[a]))
      const weight=.34+.52*cap(.37+tangent[1]*.51)
      let delta=1.74-arcLength
      while(delta<=length){
        const q=between(front[a],front[b],delta/length)
        p.cut(q,between(back[a],back[b],delta/length),weight,ink,.08,.15)
        delta+=1.74
      }
      arcLength=length-delta+1.74
    }
    p.lines(run.map(j=>back[j]),1.65,dark)
    p.lines(run.map(j=>between(front[j],back[j],.18)),.74,ivory)
    run=[]
  }
  for(let i=1;i<outer.length;i++){
    const tangent=minus(front[i],front[i-1])
    if(dot(normal(tangent),D)<0){
      if(!run.length)run.push(i-1)
      run.push(i)
    }else finish()
  }
  finish()
}

function chamber(p:Burin,inner:P[]){
  const path=poly(inner)
  p.fill(path,p.gradient([-82,-83],[110,11],['#71716A','#36342F',dark,ink,'#6C685D']),1.6)
  p.clip(path,()=>{
    // The spiral returns tangent to the upright discharge. Each
    // ruling reaches that tangent before continuing up the throat.
    for(let i=1;i<=24;i++){
      const offset=-34*i/25
      const run=spiral(offset,.01)
      run.push([101+offset,-144])
      p.lines(run,.38+.27*Math.cos(i*.70),i%4?'#C4BFB4':ivory)
    }
    for(let i=0;i<294;i++){
      const t=i/294
      p.cut(point(t),point(t-.009,-30-4*Math.cos(60*t)),.52,dark,.01,.25)
    }
    for(let j=0;j<=69;j++){
      const y=-2.06*j
      const fraction=cap(1+y/97)
      p.cut([101,y],[63+9*(1-fraction),y+3.7],.28+.27*fraction,dark,.05,.24)
    }
    const r=series(84)
    for(let i=0;i<610;i++){
      const q=point(r(),-r()*23)
      p.circle(...q,.20+r()*.16,paper)
    }
    p.lines(inner,8.6,ink)
    p.lines(inner,4.9,mid)
    p.lines(inner,2.5,graphite)
  })
}


/** Raised machined land and tapped holes for the missing casing half. */
function splitFace(p:Burin,outer:P[],inner:P[]){
  const face=poly([...outer,...inner.slice().reverse()])
  p.fill(face,p.gradient([-74,-79],[101,90],[paper,ivory,wash,paper,ivory]),1.47,dark)
  p.clip(face,()=>{
    p.hatch(face,-1.04,1.95,t=>.29+.34*Math.sin(t*Math.PI*.92)**2,graphite)
    p.stroke(face,5.15,ivory)
    p.stroke(face,2.5,mid)
    p.lines(spiral(4.2,.084),.72,ink)
    p.lines(spiral(13.9,.105),.59,ink)
    p.lines(spiral(14.86,.105),.55,ivory)
    p.lines([[53,-140],[53,-101],[48.7,-91]],.6,ink)
    p.lines([[63,-138],[63,-52]],.61,ink)
    p.lines([[105,-138],[105,-.1]],.6,ink)
    p.lines([[115,-138],[115,-.1]],.6,ink)
  })
  p.stroke(face,1.44,dark)
  const pitch=.085
  for(let i=0;i<11;i++){
    const t=.115+i*pitch
    const [x,y]=point(t,9)
    p.circle(x,y,6.5,paper,.62)
    p.ring(x,y,5.37,.5,mid)
    tap(p,x,y,3.25)
  }
  for(const x of [58,110]){
    p.circle(x,-110,6.06,paper,.61)
    tap(p,x,-110,3.1)
  }
}

function flange(p:Burin){
  const center=84,y=-152,r=42,neck=17
  const arcAt=(h:number,R:number)=>samples(90,t=>at(center+R*Math.cos(t*Math.PI),h,-R*Math.sin(t*Math.PI)))
  const outer=arcAt(y,r),inner=arcAt(y,neck)
  const behind=arcAt(y+12,r)
  // Outer half-flange, top gasket surface and the bore at the cut.
  const turnIndex=outer.findIndex((q,i)=>i>0&&q[0]>outer[i-1][0])-1
  const end=turnIndex>0?turnIndex:outer.length-1
  const lip=poly([...outer.slice(end),...behind.slice(end).reverse()])
  p.fill(lip,wash,1.44)
  p.hatch(lip,Math.PI/2,1.5,.87)
  p.fill(poly([...outer,...inner.slice().reverse()]),ivory,1.1)
  p.lines(arcAt(y,r-3),.56,ink)
  p.lines(arcAt(y,neck+4),.51,ink)
  for(const theta of [1,3,5,7].map(i=>Math.PI*i/8)){
    p.at(...at(center+31*Math.cos(theta),y,-31*Math.sin(theta)),()=>{
      p.c.transform(1,0,d[0],d[1],0,0)
      p.circle(0,0,3.7,ink,1.6,dark)
    })
  }
  p.fill(poly([...inner,...arcAt(-139,neck).reverse()]),graphite,.78)
  for(let i=0;i<17;i++){
    const j=Math.round(90*(i+.5)/17)
    p.line(inner[j],add(inner[j],[0,13]),.59,i%2===0?mid:ink)
  }
  for(const x of [center-r,center+neck]){
    const q=quad(x,y,r-neck,12)
    p.fill(q,wash,1.22)
    p.hatch(q,-1.2,1.59,.54)
    p.line([x+.9,y+1.3],[x+r-neck-1,y+1.3],.51,ivory)
    p.stroke(q,1.1)
  }
  p.lines(inner,.85,ink)
}

/** Actual vane shape from the live section. Angle increases clockwise
 * from +x, opposite to impeller rotation. The eye is open to the rear. */
function vane(a:number,b:number){
  return samples(72,t=>{
    const r=22+44*t
    return polar(r,a+.31*t+.57*t*t+b/r)
  })
}

function crown(p:Burin){
  const f=(z:number,r:number)=>{
    p.save(()=>{
      p.c.scale(1/scale,1/scale)
      cylinder(p,mul(d,scale*z),scale*r,ivory,4.68)
    })
    p.c.translate(...mul(d,z))
  }
  p.save(()=>{
    f(7,18.5)
    p.ring(0,0,16.7,.79,graphite)
    p.ring(0,0,15.4,.63,ink)
    f(3,14.35)
    const nut=Array.from({length:6},(_,i)=>polar(12.52,tau*(i+.27)/6))
    const top=u(nut,5.1)
    for(let i=0;i<6;i++){
      const j=(i+1)%6
      if(dot(normal(minus(nut[j],nut[i])),d)<0)continue
      const q=poly([nut[i],nut[j],top[j],top[i]])
      p.fill(q,wash,.98)
      p.hatch(q,.23,1.18,.59)
    }
    p.fill(poly(top),paper,1.21)
    p.c.translate(...mul(d,5.1))
    p.ring(0,0,10.77,.72)
    p.circle(0,0,8.4,mid,.66)
    f(2.22,7.56)
    p.ring(0,0,6.23,.69)
    p.circle(0,0,2.5,ink,.67)
    p.ring(0,0,1.63,.37,paper,-1.2,.71)
  })
}

function impeller(p:Burin){
  // Rear shroud carries the vanes. The central opening surrounds the
  // fastener and remains visible through the roots at radius 22.
  const base=-23,tip=-3
  const phase=-.3,bladeCount=7
  surf(p,base,()=>{
    p.circle(0,0,70,red,1.56)
    p.ring(0,0,68.81,.83,ivory)
    p.ring(0,0,67.8,.51,redShade)
    for(let i=0;i<bladeCount;i++){
      const a=phase+i*tau/bladeCount
      const shape=poly([...vane(a,0),...arc([0,0],66,a+.88,a+.88+tau/bladeCount,20),
        ...vane(a+tau/bladeCount,0).reverse()])
      p.fill(shape,p.gradient(polar(25,a),polar(62,a+1.13),[dark,redShade,'#EF4321','#FC572B',oxide,redShade]))
      p.clip(shape,()=>{
        for(let j=0;j<25;j++){
          const t=j/24
          p.lines(vane(a+tau*t/bladeCount,0),.20+.47*Math.cos(t*Math.PI)**2,t>.57?redLight:ink)
        }
        p.stroke(shape,2.74,redShade)
      })
    }
    p.circle(0,0,22,dark,1.16)
    p.ring(0,0,20.1,.84,oxide)
    p.ring(0,0,19.2,.51,redLight,.8,2)
  })
  type Side={path:Path2D,pts:P[],z:number,lit:boolean}
  const walls:Side[]=[],edges:P[][]=[]
  for(let i=0;i<bladeCount;i++){
    const a=phase+tau*i/bladeCount
    const first=vane(a,-5),last=vane(a,+5).reverse()
    const rim=[...first,...last]
    edges.push(rim)
    for(const [j,e] of [first,[first.at(-1)!,last[0]],last,[last.at(-1)!,first[0]]].entries()){
      let run:P[]=[]
      const emit=()=>{
        if(run.length<2)return
        const face=poly([...u(run,base),...u(run,tip).reverse()])
        const depth=dot(d,run[Math.round((run.length-1)/2)])
        walls.push({path:face,pts:run,z:depth,lit:j===0})
        run=[]
      }
      for(let k=1;k<e.length;k++){
        if(dot(normal(minus(e[k],e[k-1])),d)>0){
          if(!run.length)run.push(e[k-1])
          run.push(e[k])
        }else emit()
      }
      emit()
    }
  }
  for(const {path,pts,lit} of walls.sort((x,y)=>x.z-y.z)){
    p.fill(path,lit?red:oxide,1.02)
    const N=15
    for(let j=0;j<N;j++){
      const q=(j+.5)/N
      p.lines(u(pts,lerp(base,tip,q)),.18+.49*(1-q),lit?redShade:ink)
    }
    p.lines(u(pts,tip-1.6),.66,lit?ivory:redLight)
  }
  surf(p,tip,()=>{
    for(const [i,edge] of edges.entries()){
      const a=phase+tau*i/bladeCount
      const shape=poly(edge)
      p.fill(shape,p.gradient(polar(22,a),polar(60,a+.61),[oxide,red,redLight,red]),1.25,dark)
      p.clip(shape,()=>{
        p.lines(vane(a,-3.33),.56,ivory)
        p.lines(vane(a,2.81),.95,redShade)
        p.lines(vane(a,3.62),.43,dark)
        p.lines(vane(a,-1.8),.39,redLight)
        const arc=vane(a,.8),outer=vane(a,4.9)
        for(let j=3;j<71;j+=2)p.cut(arc[j],outer[j],.31,redShade)
      })
    }
    crown(p)
  })
}

export function renderPump(){
  const canvas=plate(1640,1490,p=>{
    const origin:P=[943,766]
    p.ground(origin[0]+19,origin[1]+517,465,49,-.066,551,.47)
    for(const s of [-1,1]){
      const center=add(origin,mul(view.toScreen([83*s,137],-17),scale))
      p.ground(center[0]+23,center[1]+3,307,56,-.057,220+s,.89)
      p.ground(center[0]+7,center[1]+6,182,28,-.058,876+s,1)
    }
    view.apply(p,...origin,()=>{
      p.c.scale(scale,scale)
      stand(p,83,1)
      stand(p,-83,-1)
      suction(p)
      const {outside,passage}=volute()
      casting(p,outside,-49,0)
      chamber(p,passage)
      p.clip(poly(passage),()=>impeller(p))
      splitFace(p,outside,passage)
      flange(p)
    })
  })
  return trim(canvas,1024)
}
