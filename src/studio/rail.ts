import * as T from 'three'
import {beam} from '../rail/model'
import type {RailOptions} from '../rail/draw'
import {batch,bolt,box,disc,extrusion,finishes,group,mesh,print,rad,ring,tube,type Metals} from './parts'
import {cine} from './cine'
import {contact,studio,type StudioSettings} from './room'
import type {PlateView} from './press'

export type RailView=RailOptions & PlateView & {
  lift?:number
  profile?:boolean
  swivel?:number
  probe?:number
  /** About the rail axis, in radians. Only animate while unloaded. */
  rotation?:number
  arrows?:boolean
  neutral?:boolean
  jig?:boolean
}
const centerHeight=165

function pedestal(owner:T.Group,m:Metals,s:number){
  const root=group(owner,500*s,0,0,s===-1?'Pin • left':'Roller • right')
  const base=group(root)
  // Feet are machined from a mounting plate. Gussets terminate inside the
  // caps. Two rows of cap screws tie the foot down to the table.
  box(base,190,17,171,0,9,0,m.gun,4.2)
  box(base,181,3,161,0,1.5,0,m.rubber,1)
  box(base,153,6,121,0,20,0,m.graphite,2)
  for(const z of [-66,66])for(const x of [-74,74]){
    disc(base,14,2.6,x,18.2,z,m.ash,'y')
    bolt(base,m,x,19.6,z,10.1,'top',m.gun)
  }
  for(const side of [-1,1]){
    const u=side*44
    const shape=new T.Shape()
    shape.moveTo(-46,23);shape.lineTo(-28,40);shape.lineTo(-24,112)
    shape.bezierCurveTo(-23,142,23,142,24,112)
    shape.lineTo(28,40);shape.lineTo(46,23);shape.closePath()
    const leg=extrusion(base,shape,24,m.gun,2)
    leg.position.z=u
    for(const q of [-1,1]){
      const rib=new T.Shape()
      rib.moveTo(22*q,23);rib.lineTo(22*q,100);rib.lineTo(32*q,96)
      rib.lineTo(54*q,40);rib.lineTo(69*q,23);rib.closePath()
      const flange=extrusion(base,rib,14,m.ash,1.5)
      flange.position.z=u
    }
    for(let j=-3;j<=3;j++)box(base,2.4,64,2,j*5.35,61,u+side*14,m.graphite,.79)
    disc(base,17,8,0,110,58*side,m.ash)
    ring(base,14,1.8,0,110,62*side,m.graphite)
    bolt(base,m,0,110,62.1*side,9,side>0?'front':'back',m.steel)
  }
  box(base,42,12,75,0,44,0,m.black,1.5)
  disc(base,11,116,0,110,0,m.ash)
  // Left saddle pivots on a pin. The right shoe can also translate.
  if(s===1){
    box(base,62,8,60,0,120,0,m.graphite,1.2)
    for(const x of [-16,16])disc(base,7.5,57,x,131.5,0,m.steel)
  }else{
    disc(base,21,57,0,110,0,m.gun)
    box(base,37,16,56,0,131,0,m.gun,2.2)
  }
  box(base,65,6,57,0,142,0,m.ash,1.2)
  batch(base)
  const jaw=group(root)
  box(jaw,56,5,54,0,-2.5,0,m.graphite,1.2)
  box(jaw,30,31,42,0,-19,0,m.black,2)
  for(let i=0;i<4;i++)box(jaw,32,1,43,0,-6-i*3,0,m.gun)
  batch(jaw)
  contact(root,0,0,236,232,.92)
  contact(root,0,0,306,284,.38)
  return {root,jaw}
}
/** Vertices along the span are evaluated at the same load position as the dial. */
function section(parent:T.Group,m:Metals){
  const source=new T.BoxGeometry(1220,1,1,244,1,1)
  const initial=source.getAttribute('position').clone()
  const pos=source.getAttribute('position')
  if(pos instanceof T.BufferAttribute)pos.setUsage(T.DynamicDrawUsage)
  const uv=source.getAttribute('uv')
  for(let j=0;j<uv.count;j++)uv.setXY(j,uv.getX(j)*3,uv.getY(j)*.91)
  const shape=mesh(parent,source,m.rail)
  shape.name='Steel • neutral surface reference'
  shape.frustumCulled=false
  const endMarks=[-1,1].map(s=>{
    const label=print(parent,s===1?'B':'A',8,7,0,0,0,'#2b2d32')
    return label
  })
  function adjust(model:ReturnType<typeof beam>,mag:number,angle:number,width:number,height:number,rise:number,flip:boolean){
    const co=Math.cos(angle),si=Math.sin(angle)
    const offsets=new Map<number,number>()
    for(let j=0;j<initial.count;j++){
      const x=initial.getX(j),y=initial.getY(j)*height,z=initial.getZ(j)*width
      let dy=offsets.get(x)
      if(dy===undefined){
        const fraction=(x+500)/1000
        // Free unloaded ends carry neither shear nor moment. Continue the
        // tangent of the deflected span to the end of each extension.
        const e=1e-5
        const displacement=fraction<0 ? model.deflection(e)*fraction/e
          :fraction>1? model.deflection(1-e)*(1-fraction)/e
          :model.deflection(fraction)
        dy=rise-displacement*mag
        offsets.set(x,dy)
      }
      pos.setXYZ(j,x,dy+y*co-z*si,y*si+z*co)
    }
    pos.needsUpdate=true
    source.computeVertexNormals()
    for(const [i,label] of endMarks.entries()){
      label.position.set((i===0?-1:1)*(flip?-591:591),rise,(Math.abs(width*co)+Math.abs(height*si))/2+.12)
      label.visible=Math.abs(si*co)<.01
    }
  }
  return {adjust,shape}
}

function arrow(parent:T.Group,m:Metals){
  const root=group(parent,316,centerHeight,0,'Rotate around x')
  const pts:number[][]=[]
  for(let i=0;i<=32;i++){
    const a=(-32+171*i/32)*rad
    pts.push([0,54*Math.sin(a),54*Math.cos(a)])
  }
  tube(root,pts,3.2,m.highlight,44)
  for(const [end,near] of [[0,1],[32,31]]){
    const dir=new T.Vector3(...pts[end]).sub(new T.Vector3(...pts[near])).normalize()
    const head=mesh(root,new T.ConeGeometry(10,19,8),m.highlight)
    head.position.set(pts[end][0],pts[end][1],pts[end][2]).addScaledVector(dir,6)
    head.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),dir)
  }
  batch(root)
  root.traverse(o=>{o.castShadow=false})
  return root
}
function guide(parent:T.Group,color:string){
  const geometry=new T.BufferGeometry().setFromPoints(Array.from({length:101},()=>new T.Vector3()))
  const mat=new T.LineDashedMaterial({color,transparent:true,opacity:.88,dashSize:11,gapSize:8,depthWrite:false,toneMapped:false})
  const line=new T.Line(geometry,mat)
  line.frustumCulled=false
  parent.add(line)
  function curve(fn:(x:number)=>number,z:number){
    const pts=geometry.getAttribute('position')
    for(let i=0;i<101;i++)pts.setXYZ(i,i*10-500,fn(i/100),z)
    pts.needsUpdate=true;line.computeLineDistances()
  }
  return {line,curve}
}

export function createRailStudio(canvas:HTMLCanvasElement,{preserve=true,quality='film'}:StudioSettings={}){
  const room=studio(canvas,{preserve,quality})
  const {model}=room,m=finishes()
  const {frame,carriage,level,block,objective,update}=cine(model,m)
  const left=pedestal(model,m,-1),right=pedestal(model,m,1)
  const rail=section(model,m),pointer=arrow(model,m)
  const old=guide(model,'#ff9676'),datum=guide(model,'#f5f6f8')
  datum.curve(()=>centerHeight-49,32)
  const carriageShade=contact(model,0,0,390,272,.46)
  contact(model,0,0,1190,180,.32)
  const midpoint=box(model,1.45,15,1.45,0,centerHeight-49,32,m.light)
  midpoint.castShadow=false
  function render(opts:RailView={}){
    const {position=.5,magnification=10,edge=false,unloaded=false,ghost=false,arrows=false,explode=0,flip=false,lift=0}=opts
    const rot=opts.rotation??(edge?Math.PI/2:0)
    const width=opts.width??40,height=opts.height??10
    const h=Math.abs(height*Math.cos(rot))+Math.abs(width*Math.sin(rot))
    const b=Math.abs(width*Math.cos(rot))+Math.abs(height*Math.sin(rot))
    const load=beam(b,h,position,unloaded||lift>0||explode>0?0:100)
    const rise=centerHeight+explode*58
    for(const p of [left,right]){
      p.jaw.position.y=centerHeight-h*.5+explode*22
    }
    rail.adjust(load,magnification,rot,width,height,rise,flip)
    frame.visible=!unloaded
    frame.position.set((position-.5)*1000,rise-load.sag*magnification+h/2+lift*105,0)
    const dx=.0001
    const hi=Math.min(1,position+dx),lo=Math.max(0,position-dx)
    const slope=(load.deflection(hi)-load.deflection(lo))/((hi-lo)*1000)
    // Carriage follows the rail. The leveling joint keeps the optical frame fixed.
    carriage.rotation.z=-Math.atan(slope*magnification)
    update(explode,opts.swivel??(opts.profile?90:0),Math.max(0,(40-h)/2))
    carriageShade.visible=!unloaded;carriageShade.position.x=frame.position.x
    pointer.visible=arrows && !explode && opts.style==='night'
    pointer.position.y=rise-load.deflection(.8)*magnification
    datum.line.visible=midpoint.visible=opts.style==='night'&&(opts.neutral??true)&&!explode
    old.line.visible=ghost
    if(ghost){
      const start=beam(40,10,position)
      old.curve(u=>rise-start.deflection(u)*magnification,32)
    }
    const night=opts.style==='night'
    const target=new T.Vector3(0,(night?249:256)+explode*113+lift*44,0)
    const view={offsetX:night&&!opts.profile?.043:0,offsetY:night&&!opts.profile?-.026:0,...opts}
    if(opts.profile)target.y=251+explode*112+lift*48
    room.draw(view,target,opts.profile?[1325,583+explode*260+lift*112]:night?[1200+explode*110,819+explode*298+lift*150]:[1160+explode*18,742+explode*208+lift*90])
    const project=night?(pt:T.Vector3)=>{const v=pt.clone().project(room.cam);return [(1+v.x)/2,(1-v.y)/2] as const}:room.artwork.project
    return {
      wheel:project(carriage.localToWorld(new T.Vector3(108,24,51))),
      cut:project(new T.Vector3(frame.position.x,rise-load.sag*magnification,b/2)),
      camera:project(block.localToWorld(new T.Vector3(-72,62,-20))),
      carriage:project(carriage.localToWorld(new T.Vector3(51,8,47))),
      rail:project(new T.Vector3(360,rise-load.deflection(.86)*magnification+h/2,b/2)),
      probe:project(new T.Vector3(-127,rise-load.deflection(.373)*magnification+h*(opts.probe??0)/2,b/2)),
      lens:project(objective.localToWorld(new T.Vector3(0,0,119))),
      assembly:[-24,24].flatMap(x=>[-24,24].map(z=>[
        project(level.localToWorld(new T.Vector3(x,70,z))),
        project(block.localToWorld(new T.Vector3(x/1.46,0,(z+2)/1.46)))
      ])),
      feet:[-500,500].map(x=>[
        project(new T.Vector3(x,centerHeight-h/2+explode*22,0)),
        project(new T.Vector3(x,rise-h/2,0))
      ]),
      rollers:[-108,108].map(x=>[
        project(carriage.localToWorld(new T.Vector3(x,0,0))),
        project(new T.Vector3(frame.position.x+x,rise+h/2,0))
      ])
    }
  }
  return {render,dispose:room.dispose}
}
