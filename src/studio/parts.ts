import * as T from 'three'
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js'
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js'
import {rng} from '../rail/paint'

export const rad=Math.PI/180
export const tau=Math.PI*2
export const sat=(x:number)=>Math.max(0,Math.min(x,1))
type Parent=T.Object3D
type Axis='x'|'y'|'z'
export function group(parent:Parent,x=0,y=0,z=0,name=''){
  const g=new T.Group();g.position.set(x,y,z);g.name=name;parent.add(g);return g
}
export function place<TMesh extends T.Mesh>(parent:Parent,obj:TMesh,x=0,y=0,z=0){
  parent.add(obj);obj.position.set(x,y,z);obj.castShadow=true;obj.receiveShadow=true
  return obj
}
export const mesh=(owner:Parent,geo:T.BufferGeometry,mat:T.Material,x=0,y=0,z=0)=>place(owner,new T.Mesh(geo,mat),x,y,z)

export function box(owner:Parent,w:number,h:number,d:number,x:number,y:number,z:number,mat:T.Material,r=0){
  const geo=r?new RoundedBoxGeometry(w,h,d,r>=4?3:1,r):new T.BoxGeometry(w,h,d)
  return mesh(owner,geo,mat,x,y,z)
}
export function disc(owner:Parent,r:number,length:number,x:number,y:number,z:number,mat:T.Material,axis:Axis='z',sides?:number,backRadius=r){
  const m=mesh(owner,new T.CylinderGeometry(r,backRadius,length,sides??(r<8?20:r<35?40:72)),mat,x,y,z)
  if(axis==='z')m.rotation.x=Math.PI/2
  if(axis==='x')m.rotation.z=-Math.PI/2
  return m
}
export function ring(owner:Parent,r:number,t:number,x:number,y:number,z:number,mat:T.Material,axis:Axis='z'){
  const m=mesh(owner,new T.TorusGeometry(r,t,8,r<6?24:r<25?48:88),mat,x,y,z)
  if(axis==='y')m.rotation.x=-Math.PI/2
  if(axis==='x')m.rotation.y=Math.PI/2
  return m
}
/** A line turned about z. Each point is [radius, axial position]. */
export function turned(owner:Parent,points:[number,number][],mat:T.Material,segments=88) {
  const geo=new T.LatheGeometry(points.map(p=>new T.Vector2(...p)),segments)
  const m=mesh(owner,geo,mat);m.rotation.x=Math.PI/2
  return m
}
export function extrusion(owner:Parent,shape:T.Shape,depth:number,mat:T.Material,bevel=1){
  const geo=new T.ExtrudeGeometry(shape,{depth,bevelEnabled:bevel>0,bevelSize:bevel,bevelThickness:bevel,bevelSegments:3,curveSegments:12})
  geo.translate(0,0,-depth/2)
  return mesh(owner,geo,mat)
}
export function tube(owner:Parent,pts:number[][],radius:number,mat:T.Material,segments=24,closed=false){
  const curve=new T.CatmullRomCurve3(pts.map(([x,y,z])=>new T.Vector3(x,y,z)),closed,'centripetal')
  return mesh(owner,new T.TubeGeometry(curve,segments,radius,10,closed),mat)
}
export function print(owner:Parent,str:string,w:number,h:number,x:number,y:number,z:number,color='#dce2e2',bg='',mono=true){
  const c=document.createElement('canvas')
  c.width=512;c.height=Math.max(16,Math.round(512*h/w))
  const ctx=c.getContext('2d')!
  if(bg){ctx.fillStyle=bg;ctx.fillRect(0,0,c.width,c.height)}
  ctx.font='600 '+c.height*.85+'px '+(mono?'"IBM Plex Mono",monospace':'Inter,Arial,sans-serif')
  ctx.fillStyle=color;ctx.textAlign='center';ctx.textBaseline='middle'
  ctx.fillText(str,c.width*.5,c.height*.52,510)
  const tex=new T.CanvasTexture(c)
  tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=4
  const mat=new T.MeshBasicMaterial({map:tex,transparent:true,toneMapped:false,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2})
  const m=mesh(owner,new T.PlaneGeometry(w,h),mat,x,y,z);m.castShadow=false;return m
}
export function metal(color:string,metalness=.7,roughness=.31){
  return new T.MeshStandardMaterial({color,metalness,roughness})
}
/** Procedural rolled and bead-blasted finishes. Variation in height and roughness only. */
function surface(seed:number,rolled:boolean){
  const r=rng(seed),n=256,data=new Uint8Array(n*n*4)
  for(let j=0;j<n;j++){
    const row=r()
    for(let i=0;i<n;i++){
      const offset=(j*n+i)*4
      const channel=Math.floor(255*(rolled?.09*r()+.30*row+.609:.18+.82*r()))
      data.set([channel,channel,channel,255],offset)
    }
  }
  const tex=new T.DataTexture(data,n,n)
  tex.wrapS=tex.wrapT=T.RepeatWrapping;tex.generateMipmaps=true
  tex.magFilter=T.LinearFilter;tex.minFilter=T.LinearMipMapLinearFilter;tex.needsUpdate=true
  return tex
}
export function finishes(){
  const blast=surface(344,false),rolled=surface(778,true)
  const graphite=metal('#303135',.79,.47)
  const gun=metal('#515358',.83,.43)
  const ash=metal('#6a6b72',.85,.48)
  const steel=metal('#afb0b7',.88,.3)
  for(const m of [graphite,gun,ash]){
    m.roughnessMap=blast;m.bumpMap=blast;m.bumpScale=.029
  }
  const rail=metal('#dc4019',.53,.41);rail.roughnessMap=rolled;rail.bumpMap=rolled;rail.bumpScale=.025
  const fastener=metal('#eb4824',.36,.38)
  const materials={graphite,gun,ash,steel,rail,fastener,
    rubber:metal('#16171b',.18,.62),black:metal('#17181b',.7,.33),matte:metal('#26282b',.35,.56),
    socket:metal('#06070a',.32,.41),white:metal('#dedfd9',.16,.52),
    glass:metal('#112f34',.78,.11),copper:metal('#cb7b48',.7,.34),
    highlight:new T.MeshBasicMaterial({color:'#eb4824',toneMapped:false}),
    light:new T.MeshBasicMaterial({color:'#f4f6f7',toneMapped:false})}
  const grades: Record<keyof typeof materials,number>={graphite:.27,gun:.13,ash:.12,steel:.04,rail:0,fastener:.25,rubber:.74,black:.62,matte:.36,socket:.96,white:.01,glass:.84,copper:.27,highlight:.4,light:.1}
  for (const [name,mat] of Object.entries(materials)){
    mat.userData.ink=grades[name as keyof typeof grades];mat.name=name
  }
  rail.userData.study=true;fastener.userData.study=true
  return materials
}
export type Metals=ReturnType<typeof finishes>
export function bolt(owner:Parent,m:Metals,x:number,y:number,z:number,r=4,side:'top'|'front'|'left'|'right'|'back'='front',finish=m.gun){
  const g=group(owner,x,y,z,'M socket')
  if(side==='left')g.rotation.y=-Math.PI/2
  if(side==='right')g.rotation.y=Math.PI/2
  if(side==='back')g.rotation.y=Math.PI
  if(side==='top')g.rotation.x=-Math.PI/2
  disc(g,r*1.22,.65,0,0,.14,m.socket,'z',20)
  disc(g,r,.6*r,0,0,.3*r,finish,'z',20)
  disc(g,r*.88,.15*r,0,0,.66*r,finish,'z',20,r)
  disc(g,r*.52,.08*r,0,0,.72*r,m.socket,'z',6)
  disc(g,r*.34,.05*r,0,0,.755*r,m.black,'z',6)
  return g
}
/** Collapse static pieces by alloy. Only independent moving assemblies keep transforms. */
export function batch(parent:T.Group){
  const bins=new Map<T.Material,T.BufferGeometry[]>(),remove:T.Mesh[]=[]
  parent.updateWorldMatrix(true,true)
  const inv=parent.matrixWorld.clone().invert()
  parent.traverse(child=>{
    if(!(child instanceof T.Mesh) || child.material.transparent || Array.isArray(child.material))return
    const geometry=child.geometry.index ? child.geometry.toNonIndexed():child.geometry.clone()
    geometry.applyMatrix4(inv.clone().multiply(child.matrixWorld))
    const bin=bins.get(child.material)??[]
    bin.push(geometry);bins.set(child.material,bin)
    remove.push(child)
  })
  for(const obj of remove){obj.removeFromParent();obj.geometry.dispose()}
  for(const [mat,list] of bins){
    if(list.length){
      mesh(parent,mergeGeometries(list),mat)
      for(const geo of list)geo.dispose()
    }
  }
  return parent
}
export function disposeTree(obj:T.Object3D){
  const mats=new Set<T.Material>()
  obj.traverse(o=>{
    if(o instanceof T.Mesh||o instanceof T.Line||o instanceof T.Points){
      o.geometry.dispose()
      for(const m of Array.isArray(o.material)?o.material:[o.material])mats.add(m)
    }
    if(o instanceof T.Light) o.dispose()
  })
  for(const m of mats){
    for(const value of Object.values(m))if(value instanceof T.Texture)value.dispose()
    m.dispose()
  }
}
