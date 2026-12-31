import { createCanvas, type Canvas } from '@napi-rs/canvas'
import { inputShape, toolheadResponse } from '../../src/rigs/vibration'
import type { Illustration } from '../storyboard'
import { box, colors as C, field, gradient, label, mix, opacity, path, smooth, viewport, withState, type Pen, type Point } from './pen'
import { stud } from './mechanical-etch'

// Macro study of the same orthographic test wall as the live instrument.
// Positive lateral error points toward the operator. Only the tool path is
// predicted. The rounded bead section and finish illustrate a printed pass.
const yaw=Math.PI/30,elevation=14*Math.PI/180
const cy=Math.cos(yaw),sy=Math.sin(yaw),ce=Math.cos(elevation),se=Math.sin(elevation)
const unit=204,origin=313,top=414,W=2520,H=892
const feed=100
type Vertex={x:number,y:number,d:number,r:number,g:number,b:number}
type Strip={offset:number,slope:number,sun:number}
type Passage={time:number,at:(time:number)=>number}

function project(x:number,y:number,down:number):Point{
  return [origin+unit*(cy*x+sy*y),top+unit*(se*(-sy*x+cy*y)+ce*down)]
}

/** Rasterize one fixed lighting setup. A depth buffer resolves the rounded
 * returns, layer lips and shadowed creases without a screen-space warp. */
function specimen(d:Passage){
  const surface=createCanvas(W,H)
  const context=surface.getContext('2d')
  const pixels=context.createImageData(W,H)
  const buffer=pixels.data
  const depth=new Float32Array(W*H).fill(-Infinity)
  function triangle(a:Vertex,b:Vertex,k:Vertex){
    const ux=b.x-a.x,uy=b.y-a.y,vx=k.x-a.x,vy=k.y-a.y
    const det=ux*vy-vx*uy
    if(Math.abs(det)<1e-8)return
    const i0=Math.max(0,Math.ceil(Math.min(a.x,b.x,k.x))),i1=Math.min(W-1,Math.floor(Math.max(a.x,b.x,k.x)))
    const j0=Math.max(0,Math.ceil(Math.min(a.y,b.y,k.y))),j1=Math.min(H-1,Math.floor(Math.max(a.y,b.y,k.y)))
    const ds=vy/det,dt=-uy/det
    for(let j=j0;j<=j1;j++){
      let s=((i0-a.x)*vy-(j-a.y)*vx)/det
      let t=(ux*(j-a.y)-uy*(i0-a.x))/det
      for(let i=i0;i<=i1;i++,s+=ds,t+=dt){
        if(s< -1e-6||t< -1e-6||s+t>1.000001)continue
        const w=1-s-t,z=w*a.d+s*b.d+t*k.d,index=j*W+i
        if(depth[index]>=z)continue
        depth[index]=z
        const h=index*4
        buffer[h]=w*a.r+s*b.r+t*k.r
        buffer[h+1]=w*a.g+s*b.g+t*k.g
        buffer[h+2]=w*a.b+s*b.b+t*k.b
        buffer[h+3]=255
      }
    }
  }
  function mesh(columns:number,rows:number,vertex:(i:number,j:number)=>Vertex){
    let last:Vertex[]=[]
    for(let j=0;j<=rows;j++){
      const next:Vertex[]=[]
      for(let i=0;i<=columns;i++){
        next.push(vertex(i,j))
        if(i&&j){
          triangle(last[i-1],last[i],next[i-1])
          triangle(next[i-1],last[i],next[i])
        }
      }
      last=next
    }
  }
  function light(x:number,y:number,down:number,nx:number,ny:number,nz:number,sun:number,occlusion:number):Vertex{
    const scale=1/Math.sqrt(nx*nx+ny*ny+nz*nz)
    nx*=scale
    ny*=scale
    nz*=scale
    const sx=origin+unit*(cy*x+sy*y),sy1=top+unit*(se*(-sy*x+cy*y)+ce*down)
    const z=ce*(-sy*x+cy*y)-se*down
    const warm=Math.max(0,-.91*nx+.349*ny+.22*nz)
    const key=Math.max(0,-.579*nx+.768*ny+.271*nz)
    const gloss=key**42
    const blue=Math.max(0,.64*nx+.17*ny+.74*nz)
    const rim=Math.max(0,.328*nx+.747*ny+.578*nz)**41
    const fill=Math.max(0,ny*.47+nz*.43+.6)
    const keyLight=(warm*126+gloss*85)*sun
    const sky=blue*64+rim*48+fill*19
    const grain=Math.sin(167*x+43*y+314*down)*Math.sin(91*x-127*y+78*down)
    const a=occlusion*(1-.065*down)*(.999+.025*grain)
    return {x:sx,y:sy1,d:z,
      r:9+(keyLight+sky*.64)*a,
      g:13+(keyLight*.84+sky*.86)*a,
      b:17+(keyLight*.64+sky*1.18)*a}
  }
  // Sweep a rounded bead along the simulated lateral motion. Compute the
  // slope of the centerline and horizon facing a grazing key light once.
  const length=d.time*feed,n=Math.ceil(length*144)
  const data:Strip[]=[]
  let horizon=-Infinity
  for(let i=0;i<=n;i++){
    const step=length/n,x=step*i
    const offset=d.at(d.time*(i/n))
    const rate=i===0?0:(d.at((x+step*.2)/feed)-d.at((x-step*.2)/feed))/(step*.4)
    const h=offset+.3835*x
    horizon=Math.max(horizon,h)
    data.push({offset,slope:rate,sun:.07+.93*Math.exp(-7.8*(horizon-h))})
  }
  const rear=-4.4,corner=data[0].offset
  // A thin strip on top joins the two sides of the last pass.
  const crown=(i:number)=>.11*(i/8-1)
  const height=(w:number)=>.56*(w*w-.11**2)
  mesh(n,16,(i,j)=>{
    const r=data[i],x=length*i/n,w=crown(j)
    return light(x,r.offset+w,height(w),-1.12*r.slope*w,1.12*w,1,r.sun,.98)
  })
  mesh(16,14,(i,j)=>{
    const w=crown(i)
    return light(w,mix(rear,corner,j/14),height(w),1.12*w,0,1,1,.98)
  })
  mesh(22,8,(i,j)=>{
    const a=i/22*Math.PI*.5,w=.11*j/8,dx=-w*Math.cos(a),dy=w*Math.sin(a)
    return light(dx,corner+dy,height(w),1.12*dx,1.12*dy,1,1,.98)
  })
  const layers=10,rows=26
  for(let layer=0;layer<layers;layer++){
    const angles=Array.from({length:rows+1},(_,j)=>{
      const phi=Math.PI*(j/rows-.5),u=Math.cos(phi),v=Math.sin(phi)
      return {u,v,depth:.2*(layer+.5)+.1*v,extent:.11+.078*u,
        ao:.29+.71*Math.sqrt(Math.max(0,u))}
    })
    mesh(n,rows,(i,j)=>{
      const r=data[i],x=length*i/n
      const {u,v,depth,extent,ao}=angles[j]
      return light(x,r.offset+extent,depth,-u*r.slope,u,-.78*v,r.sun,ao)
    })
    // Both sides meet on a quarter-round corner. All test profiles begin
    // with zero lateral velocity, so the seam is tangent on either side.
    mesh(22,rows,(i,j)=>{
      const a=i/22*Math.PI*.5,dx=-Math.cos(a),dy=Math.sin(a)
      const {u,v,depth,extent,ao}=angles[j]
      return light(extent*dx,corner+extent*dy,depth,dx*u,dy*u,-.78*v,1,ao)
    })
    mesh(9,rows,(i,j)=>{
      const {u,v,depth,extent,ao}=angles[j]
      return light(-extent,mix(rear,corner,i/9),depth,-u,0,-.78*v,1,ao)
    })
  }
  context.putImageData(pixels,0,0)
  return surface
}

// Retain only one surface. Panning the orthographic camera does not alter
// the lighting or the model. The retuned take follows the same camera path.
let cached:{key:string,image:Canvas}|undefined
function lamp(c:Pen,x:number,y:number,r:number,color:string){
  const g=c.createRadialGradient(x,y,r*.12,x,y,r)
  g.addColorStop(0,color)
  g.addColorStop(.78,color)
  g.addColorStop(1,'rgba(10,20,29,0)')
  box(c,x-r,y-r,r*2,r*2,g)
}
function closeShot(c:Pen,p:number,settings:string,d:Passage){
  if(cached?.key!==settings)cached={key:settings,image:specimen(d)}
  const image=cached.image
  field(c)
  const phase=smooth(p,.01,.98)
  const s=mix(.805,.652,phase),left=mix(-69,-15,phase),y0=mix(-113,-44,phase)
  viewport(c,0,0,1280,624,()=>{
    box(c,0,0,1280,624,gradient(c,0,0,0,624,'#1E2731','#34414F','#23303B','#151F29'))
    opacity(c,.25,()=>{
      lamp(c,1073+phase*15,-4,134,'#546675')
      lamp(c,858+phase*15,87,67,'#B68458')
      lamp(c,741+phase*15,73,33,'#B28B5C')
      lamp(c,284+phase*15,14,92,'#657483')
      lamp(c,75+phase*15,188,118,'#AD7A58')
    })
    const floor=top+unit*ce*2
    const ground=floor*s+y0
    box(c,0,ground-134,1280,624-ground+134,gradient(c,0,ground-134,0,226,
      'rgba(22,29,34,0)','#3C4649','#2A3742','#1C2932'))
    const edge=project(0,d.at(0),0)
    const x=left+edge[0]*s,y=y0+edge[1]*s
    withState(c,()=>{
      c.translate(x+612,ground-4)
      c.rotate(-.021)
      c.scale(720,93)
      const contact=c.createRadialGradient(0,0,.04,0,0,1)
      contact.addColorStop(0,'rgba(2,5,9,.76)')
      contact.addColorStop(.74,'rgba(4,7,10,.59)')
      contact.addColorStop(1,'rgba(4,7,10,0)')
      box(c,-1,-1,2,2,contact)
    })
    c.drawImage(image as unknown as CanvasImageSource,left,y0,W*s,H*s)
    const veil=c.createRadialGradient(542,359,245,555,374,876)
    veil.addColorStop(0,'rgba(6,9,14,0)')
    veil.addColorStop(1,'rgba(3,6,10,.49)')
    box(c,0,0,1280,624,veil)
    opacity(c,smooth(p,.04,.23),()=>{
      const anchor:Point=[x-7,y+4]
      path(c,[anchor,[x+72,100],[x+121,100]],C.paper,1.7)
      stud(c,...anchor,C.action,5)
      label(c,'Printed corner',x+141,100,41,C.paper,'left','display')
    })
    const x1=1054,y1=571,dx=s*unit*cy,dy=-s*unit*sy*se
    path(c,[[x1,y1-8],[x1,y1+8],[x1,y1],[x1+dx,y1+dy],[x1+dx,y1+dy-8],[x1+dx,y1+dy+8]],C.paper,2.7)
    label(c,'1 mm',x1-18,571,28,C.paper,'right','mono')
  })
}

export const printRelease:Illustration=(c,p,_rig,v)=>{
  closeShot(c,p,'release'+JSON.stringify(v),{time:.12,at:s=>toolheadResponse(v,s).x*1000})
}

export const printStep:Illustration=(c,p,_rig,v)=>{
  const q=inputShape(v)
  closeShot(c,p,'corner'+JSON.stringify(v),{time:.1,at:s=>q.error(s)*1000})
}
