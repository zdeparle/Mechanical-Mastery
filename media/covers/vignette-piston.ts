/**
 * Silver piston with a hollow pin, two compression rings and an oil
 * control assembly. The I-section rod, split cap and pair of bolts are
 * seen from the skirt side. Lengths below are in illustrative millimeters.
 */
import { Path2D } from '@napi-rs/canvas'
import {
  add, between, Burin, cap, dark, disk, dot, Face, graphite, ink, ivory, lerp, mag, mid, minus,
  mul, normal, oval, type P, paper, plate, polar, poly, rad, samples, series, tau, trim, turn, wash
} from './vignette-ink'

const scale=5.4,stance=42.5*rad,tilt=20.5*rad,pan=-10*rad
const view=new Face(pan/rad,-tilt/rad),d=view.forward
const radius=43,length=153,base=-length+32,top=-length-34
// A free piston articulates about the pin axis by seven degrees. Resolve
// the observer in that frame so the bore remains coaxial with the pin.
const hinge=-7*rad
const eyeZ=Math.cos(tilt)*Math.cos(pan)
const eyeX=-Math.cos(tilt)*Math.sin(pan)*Math.cos(hinge)+Math.sin(tilt)*Math.sin(hinge)
const eyeY=Math.cos(tilt)*Math.sin(pan)*Math.sin(hinge)+Math.sin(tilt)*Math.cos(hinge)
const wristView=new Face(Math.atan2(-eyeX,eyeZ)/rad,-Math.asin(eyeY)/rad)
const projected=view.toScreen([-Math.sin(hinge),Math.cos(hinge)])
const phi=Math.atan2(-projected[0],projected[1])
const s=eyeY,c=Math.sqrt(1-s*s),pivot=view.toScreen([0,-length])
const articulated=(v:P)=>add(pivot,turn(add(v,[0,length*c]),phi))
function aroundPin(p:Burin,fn:()=>void){
  p.at(...pivot,()=>p.at(0,length*c,fn),phi)
}

function sleeves(angle:number){
  const s=Math.sin(angle),c=Math.cos(angle)
  const v=(y:number,r:number,t:number):P=>[r*Math.sin(t),c*y-r*s*Math.cos(t)]
  const rim=(y:number,r:number,a=-Math.PI/2,b=Math.PI/2)=>samples(150,t=>v(y,r,lerp(a,b,t)))
  const belt=(y:number,Y:number,r:number,R=r)=>poly([...rim(y,r),...rim(Y,R).reverse()])
  const ellipse=(y:number,r:number)=>oval(0,y*c,r,r*s)
  return {v,rim,belt,ellipse}
}
const {v,rim,belt,ellipse}=sleeves(Math.asin(eyeY))
const bolt=sleeves(tilt)
const interval=(a:number,b:number,n:number,fn:(val:number,i:number)=>void)=>{
  for(let i=0;i<n;i++)fn(lerp(a,b,(i+.5)/n),i)
}

/** Each line follows a cylindrical generator. Leave the light band as
 * unmarked metal instead of painting a white highlight across the hatch. */
function skirt(p:Burin,y:number,Y:number,r:number,R=r,depth=.66){
  const shell=belt(y,Y,r,R)
  const fill=p.gradient([-r,0],[r,0],[
    '#BAB7AD',[.09,'#E5E1D8'],[.25,paper],[.43,ivory],[.60,paper],
    [.77,wash],[.88,'#DEDAD3'],[.968,'#B6B1A5'],paper
  ])
  p.fill(shell,fill,1.01,dark)
  const rnd=series((y+500)*64)
  const count=Math.ceil(Math.PI*r/1.84)
  interval(-Math.PI/2,Math.PI/2,count,(theta,i)=>{
    const x=Math.sin(theta)
    const a=v(y,r,theta),b=v(Y,R,theta)
    const shade=cap(.028+1.25*(x+.11)**2)
    const w=.217+.52*shade*depth
    const j=cap(.45-.9*shade+.12*rnd())
    if(.87*shade>.155){
      p.cut(between(a,b,.016+j+.07*(i%4)/3),between(a,b,1-.31*j),w,ink,.19,.08)
      if(i%3===0)p.cut(between(a,b,.11),between(a,b,.72),w*.74,ivory)
    }else{
      const u=.05+.15*rnd()
      p.cut(a,between(a,b,u),.36,graphite,.04,.78)
      p.cut(b,between(b,a,u*(.45+rnd())),.33,graphite,.05,.56)
      for(let j=0;j<3;j++)p.circle(...between(a,b,rnd()),.114+.13*rnd(),graphite)
    }
  })
  p.grain(shell,Math.ceil((Y-y)*r*.31),84+Math.round(Y*100),(x,h)=>{
    const t=cap((h+s*Math.sqrt(Math.max(0,r*r-x*x))-y*c)/((Y-y)*c))
    return .05+.19*Math.abs(x/r)+.23*Math.abs(2*t-1)**5
  },.203)
  p.lines(rim(y+.65,r),.43,ivory)
  p.lines(rim(Y-.52,R),.49,ivory)
  p.stroke(shell,.94,dark)
}

function compressionRing(p:Burin,y:number){
  const r=radius
  p.fill(belt(y-.25,y+3.63,r),ink,.64)
  p.fill(belt(y+.32,y+2.4,r+.4),p.gradient([-r,0],[r,0],[mid,ivory,paper,graphite,mid]),.49)
  p.lines(rim(y+.83,r+.39),.39,ivory)
  p.lines(rim(y+3.19,r),.27,mid)
  const rnd=series(400+y)
  interval(-Math.PI/2,Math.PI/2,92,t=>{
    if(rnd()>.51)p.cut(v(y+.29,r+.4,t),v(y+1.66,r+.4,t),.32,graphite)
  })
}

function oilControl(p:Burin,y:number){
  const r=radius
  p.fill(belt(y,y+4.43,r),dark,.55)
  for(const h of [y+.39,y+3.79]){
    p.fill(belt(h,h+.51,r+.3),wash,.21,ivory)
  }
  for(let i=0;i<53;i++){
    const a=lerp(-1.57,1.57,i/53),b=lerp(-1.57,1.57,(i+1)/53)
    p.lines([v(y+1.55,r,a),v(y+2.83,r,(a+b)/2),v(y+1.55,r,b)],.33,mid)
  }
}

/** The intersection of the transverse pin bore with the round skirt
 * is formed before projection. A hollow, retained pin sits below it. */
function wrist(p:Burin){
  const hole=(r:number)=>poly(samples(100,t=>{
    const [x,y]=polar(r,t*tau),z=Math.sqrt(radius*radius-x*x)
    return wristView.toScreen([x,y-length],z)
  }))
  p.fill(hole(11.49),ivory,.62,ink)
  const cut=hole(10.45)
  p.fill(cut,p.gradient([-18,-155],[-3,-148],[ink,graphite,wash]),1.07,ink)
  p.clip(cut,()=>{
    for(let i=0;i<46;i++){
      const a=i*tau/46
      const [x,y]=polar(10.6,a)
      p.cut(wristView.toScreen([x,y-length],43),wristView.toScreen([x,y-length],31),.44,ink)
    }
    const at=wristView.toScreen([0,-length],37)
    wristView.apply(p,...at,()=>{
      p.circle(0,0,10.24,paper,.55,ink)
      p.ring(0,0,9.3,.36,graphite)
      p.circle(0,0,7.86,ink,.53,mid)
      p.clip(disk(0,0,7.86),()=>{
        for(let i=1;i<9;i++){
          p.ring(...mul(wristView.forward,-1.57*i),7.54,.28,graphite,2.87,5.72)
        }
        for(const t of [1.5,2.3,3.1]){
          p.ring(...mul(wristView.forward,-t),7.59,.21,mid,2.99,5.51)
        }
      })
      p.ring(0,0,9.86,.76,dark,.55,5.9)
      p.ring(0,0,9.73,.33,ivory,.84,5.9)
    })
  })
  p.stroke(cut,.68,dark)
  p.stroke(hole(12.14),.34,graphite)
}

function piston(p:Burin){
  const r=radius
  // Turned crown, lands and skirt are adjacent sleeves on a single axis.
  skirt(p,top,top+5.35,r-.56,r)
  skirt(p,top+8.44,top+10.02,r)
  skirt(p,top+12.8,top+14.48,r)
  skirt(p,top+18.34,base-.46,r,r-.31)
  p.lines(rim(top+.88,r-.38),.39,ink)
  p.lines(rim(top+4.5,r),.39,graphite)
  p.lines(rim(top+19.65,r),.41,graphite)
  compressionRing(p,top+5.06)
  compressionRing(p,top+9.58)
  oilControl(p,top+14.34)
  wrist(p)

  // The viewer looks into the open, hollow skirt.
  const wall=ellipse(base,r-3.2)
  p.fill(ellipse(base,r-.35),p.gradient([-r,0],[r,0],[wash,ivory,paper,wash]),1.09,dark)
  p.stroke(ellipse(base,r-1.53),.34,graphite)
  p.fill(wall,p.gradient([0,c*base-r*s],[0,c*base+r*s],[dark,ink,graphite,mid]),.95)
  p.clip(wall,()=>{
    const rnd=series(133)
    interval(Math.PI/2,1.5*Math.PI,105,theta=>{
      const a=v(base,r-3.2,theta),b=v(base-34,r-3.2,theta)
      p.cut(a,b,.36+.19*rnd(),dark,.01,.21)
    })
    for(let i=0;i<8;i++)p.lines(rim(base-1-i*2.62,r-3.2,Math.PI/2+.14*i,1.5*Math.PI-.06*i),.21,graphite)
    // Interior boss and the wings joining it to the skirt.
    wristView.apply(p,0,0,()=>{
      for(const side of [-1,1]){
        const a=add([side*12,-length],wristView.forward,-22)
        const b=add([side*33,-length+8],wristView.forward,-14)
        const c=add([side*31,-length+13],wristView.forward,-14)
        const e=add([side*12,-length+7],wristView.forward,-22)
        const q=poly([a,b,c,e])
        p.fill(q,mid,.84)
        p.hatch(q,-1.48,1.3,.66)
      }
    })
    p.stroke(wall,2.94,dark)
  })
  p.stroke(wall,1.06)
  p.lines(rim(base,r-2.47),.47,ivory)
}

const quadCurve=(a:P,b:P,c:P)=>samples(24,t=>between(between(a,b,t),between(b,c,t),t))
const cubic=(a:P,b:P,c:P,d:P)=>samples(36,t=>{
  const B=between(b,c,t)
  return between(between(between(a,b,t),B,t),between(B,between(c,d,t),t),t)
})
const shift=(pts:P[],z:number)=>pts.map(q=>add(q,d,z))

/** A constant-depth forging with a milled relief either side of its web.
 * Cut away the actual crank bore so the paper is seen through the eye. */
function forging(){
  const left:P[]=[
    [-14,-length-8],[-14,-length+4],
    ...cubic([-14,-length+4],[-14,-138],[-7.3,-137],[-7.36,-119]),
    [-9.3,-58],
    ...cubic([-9.3,-58],[-9.8,-43],[-11.6,-36],[-20.9,-29]),
    ...quadCurve([-20.9,-29],[-25.9,-25],[-28.6,-21]),
    ...quadCurve([-28.6,-21],[-31.2,-18],[-37.2,-18]),
    [-38,-16],[-38,17],[-36,19],
    ...quadCurve([-36,19],[-30,19],[-26,23]),
    ...cubic([-26,23],[-19.1,30],[-11,33.8],[0,33.8])
  ]
  return [...left,...left.map(([x,y]):P=>[-x,y]).reverse()]
}

function flank(p:Burin,shape:P[],depth:number){
  const side=mul(d,depth)
  const rear=shift(shape,-depth*.5),front=shift(shape,depth*.5)
  p.fill(poly(rear),mid,1.1)
  let run:number[]=[]
  const finish=()=>{
    if(run.length<2){run=[];return}
    const q=poly([...run.map(i=>front[i]),...run.map(i=>rear[i]).reverse()])
    p.fill(q,p.gradient([-32,0],[32,0],[paper,mid,graphite,wash]),.85)
    p.hatch(q,Math.atan2(side[1],side[0]),1.2,t=>.52+.26*Math.cos(t*3.4))
    p.lines(run.map(i=>rear[i]),1.2,dark)
    p.lines(run.map(i=>between(rear[i],front[i],.15)),.41,mid)
    p.lines(run.map(i=>between(rear[i],front[i],.88)),.49,wash)
    run=[]
  }
  for(let i=1;i<shape.length;i++){
    const tangent=minus(shape[i],shape[i-1])
    if(mag(tangent)<.0001)continue
    if(dot(normal(tangent),side)<0){
      if(run.length===0)run.push(i-1)
      run.push(i)
    }else finish()
  }
  finish()
}

function channel(p:Burin){
  const q=new Path2D()
  q.moveTo(-3.8,-133)
  q.lineTo(-5.7,-54)
  q.quadraticCurveTo(-6.2,-43,-9.71,-37.8)
  q.quadraticCurveTo(-10.73,-35.28,-7.84,-35.75)
  q.quadraticCurveTo(0,-37.08,7.84,-35.75)
  q.quadraticCurveTo(10.73,-35.28,9.71,-37.8)
  q.quadraticCurveTo(6.2,-43,5.7,-54)
  q.lineTo(3.8,-133)
  q.closePath()
  p.stroke(q,3.31,graphite)
  p.stroke(q,2.43,ivory)
  p.fill(q,graphite,.94)
  p.hatch(q,Math.atan2(d[1],d[0]),.83,.45)
  p.clip(q,()=>{
    p.at(...mul(d,-6.1),()=>{
      p.fill(q,p.gradient([-5.8,0],[5.7,0],[graphite,mid,wash,paper,mid]),.59)
      p.clip(q,()=>{
        p.hatch(q,1.591,1.44,.36)
        p.grain(q,220,168,()=>.23,.25)
        p.stroke(q,1.27,ink)
      })
    })
  })
  p.stroke(q,.84,dark)
  for(const side of [-1,1]){
    p.cut([4.82*side,-123],[6.74*side,-51],.45,ivory)
    p.cut([6.8*side,-122],[8.8*side,-51],.36,graphite)
  }
}


function bigEnd(p:Burin,depth:number){
  const shell=21.7,pad=31.1,offset=mul(d,1.4)
  p.circle(0,0,pad+.79,wash,.82)
  p.at(...offset,()=>{
    const front=disk(0,0,pad)
    p.fill(front,p.gradient([-28,-21],[29,22],[ivory,wash,paper,ivory,wash]),.84,ink)
    p.ring(0,0,pad-.88,.38,graphite)
    p.ring(0,0,pad-1.57,.36,ivory)
    p.ring(0,0,shell+2.16,.43,graphite)
    p.ring(0,0,shell+1.21,.73,ink)
    p.grain(front,760,880,(x,y)=>.13+cap((Math.hypot(x,y)-28)/7),.204)
    const random=series(82)
    interval(0,tau,181,a=>{
      const r=pad-1.12
      p.cut(polar(r,a),polar(r-random()*1.21,a+.009),.23,graphite)
    })
    p.line([-pad,0],[pad,0],.52,ink)
    p.line([-pad,.43],[pad,.43],.32,ivory)
    const bore=disk(0,0,shell),back=mul(d,-depth-1.4)
    p.fill(bore,p.gradient([0,-shell],[0,0],[mid,graphite,dark]))
    p.clip(bore,()=>{
      interval(0,tau,132,a=>{
        const x=polar(shell,a),y=add(x,back)
        p.line(x,y,.65,ink)
      })
      for(const t of [.06,.13,.87,.93]){
        p.ring(...mul(back,t),shell,.27,t<.1?ivory:ink)
      }
      // Preserve the through-opening, including on an enlarged drawing.
      p.save(()=>{
        p.c.globalCompositeOperation='destination-out'
        p.circle(...back,shell,ink)
      })
      p.ring(...back,shell,1.05,dark)
      p.stroke(bore,1.31,dark)
    })
    p.stroke(bore,.83,dark)
  })
}

/** Cylinder axis parallel to the rod. Bolt heads bear against the cap
 * rather than against either of the two bearing shells. */
function fastener(p:Burin,x:number,head=false){
  const {v,belt,ellipse}=bolt
  const center=view.toScreen([x,0])
  p.at(...center,()=>{
    const sleeve=(a:number,b:number,r:number,fluted=false)=>{
      const band=belt(a,b,r)
      p.fill(band,p.gradient([-r,0],[r,0],[mid,paper,ivory,wash,graphite]),.92)
      interval(-1.51,1.51,fluted?24:16,(t,i)=>{
        if(t>-.1||i%2===0)p.cut(v(a,r,t),v(b,r,t),fluted?.48:.36,ink,.04,.13)
      })
      p.fill(ellipse(b,r),wash,.79)
    }
    if(!head){
      sleeve(-25.1,-22.81,4.4)
      sleeve(-23.1,-18.1,6.86,true)
      sleeve(-18.7,0,7.1)
      sleeve(.1,19.4,7.1)
      return
    }
    sleeve(19,21,7.65)
    sleeve(21,28.2,6.89,true)
    p.fill(ellipse(28.26,6.26),paper,.58)
    p.stroke(ellipse(28.25,5.31),.33)
    p.fill(poly(Array.from({length:6},(_,i)=>v(28.35,3.62,.2+i*tau/6))),ink,.36)
  })
}

function rod(p:Burin){
  const thickness=21
  const visible=poly([articulated([-73,base*c]),...rim(base,radius-3.29).map(articulated),articulated([73,base*c]),[73,66],[-73,66]])
  p.clip(visible,()=>{
    for(const sign of [-1,1])fastener(p,sign*33.55)
    view.apply(p,0,0,()=>{
      const shape=forging(),face=poly(shape)
      flank(p,shape,thickness)
      p.at(...mul(d,thickness*.5),()=>{
        p.fill(face,p.gradient([-28,0],[29,0],[wash,paper,ivory,paper,wash]),1.17)
        p.clip(face,()=>{
          p.stroke(face,2.91,graphite)
          p.stroke(face,2.25,ivory)
          p.grain(face,3670,582,(_x,y)=>.16+.11*cap((y+9)/47),.25)
          p.line([-41,0],[41,0],1,ink)
          p.line([-41,.93],[41,.93],.38,mid)
          for(const side of [-1,1]){
            p.cut([side*34,-16],[side*34,-.7],.55,graphite)
            p.cut([side*33,.8],[side*33,15.61],.39,ink)
            for(let i=0;i<4;i++)p.cut([side*(31+i*1.35),16.4],[side*(32+i*1.35),9.6],.38,graphite)
          }
        })
        p.stroke(face,.99,dark)
        channel(p)
        bigEnd(p,thickness)
      })
    })
    for(const sign of [-1,1])fastener(p,sign*33.55,true)
  })
}

export function renderPiston(){
  const canvas=plate(1450,1450,p=>{
    const origin:P=[405,1046]
    p.at(...origin,()=>{
      p.c.scale(scale,scale)
      aroundPin(p,()=>piston(p))
      rod(p)
      aroundPin(p,()=>{
        p.lines(rim(base,radius-3.14),1,dark)
        p.lines(rim(base,radius-2.28),.48,ivory)
      })
    },stance)
    const support=add(view.toScreen([33.55,0]),bolt.v(28.26,6.89,1.15))
    const [x,y]=add(origin,mul(turn(support,stance),scale))
    p.save(()=>{
      p.c.globalCompositeOperation='destination-over'
      p.ground(x-20,y+5,214,24,-.064,150,.86)
      p.ground(x+2,y+3,97,13,-.064,151,.95)
    })
  })
  return trim(canvas,1024)
}
