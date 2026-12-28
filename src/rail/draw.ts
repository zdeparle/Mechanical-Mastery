import {city} from './city'
import {nightFrame} from './night'
import {camera, screw} from './camera'
import {paint, type Ctx} from './paint'
import {beam} from './model'

export type RailOptions={edge?:boolean,position?:number,ghost?:boolean,magnification?:number,flip?:boolean,view?:'wide'|'camera'|'diagram',time?:number,height?:number,width?:number,clean?:boolean,unloaded?:boolean}
function support(c:Ctx,x:number,y:number,roller:boolean,end:string,H:number){
  const {box,disc,poly,line,horiz,vert,label}=paint(c)
  c.save();c.translate(x,y)
  const silver=horiz(-28,56,'#687b83','#d4deda','#9da8aa','#3b525f','#899ca1')
  const leg=H-y
  // Paired adjustable trestle.
  for(const dir of [-1,1]){
    c.save();c.scale(dir,1)
    poly([1,54,24,54,53,leg+5,32,leg+5],horiz(10,45,'#111f29','#465a62','#2a3a46','#111c29'),'#0d1b24',2)
    line([22,65,49,leg+5],'#8b9b9b',1.5)
    line([17,93,35,leg-6],'#0c1823',3)
    c.restore()
  }
  box(-20,44,40,leg,silver,0)
  box(-14,65,28,leg,'#192e3c',2)
  box(-11,66,9,leg,'#425862',1)
  for(let i=75;i<leg;i+=8)box(-8,i,i%16===11?8:4,1,'#a4b5b8')
  box(-31,42,62,36,horiz(-31,62,'#354b5a','#7c8e93','#314855','#192b3b'),4,'#0d1a22',2)
  box(-31,45,62,6,horiz(-31,62,'#ffc497','#ff763f','#ab3d20'))
  box(-27,58,54,15,'#213038',2,'#748688',1)
  label(end,0,65.5,12,'#e6ece5')
  for (const dx of [-20,20])screw(c,dx,65,3)
  box(-35,36,70,10,vert(36,10,'#aac0c2','#4b6675','#1c3544'),2,'#14212a',1.6)
  if(roller){
    for(const dx of [-17,0,17]){
      disc(dx,29,7.6,silver,'#17242e',1.2)
      disc(dx,29,3,'#274456')
    }
    box(-31,13,62,9,vert(13,9,'#e5ebd9','#8a9a9f','#3b505e'),1,'#192732',1.4)
  } else {
    poly([-32,35,-10,3,10,3,32,35],silver,'#0b171f',1.8)
    poly([-18,34,0,9,18,34],'#273b49')
    disc(0,15,14,silver,'#0b171f',1.8)
    disc(0,15,10,'#20333e')
    screw(c,0,15,6)
  }
  box(-24,0,48,7,vert(0,7,'#627987','#0b1924'),2)
  if(roller)box(-8,6,16,7,silver)
  c.restore()
}

function diagram(c:Ctx,w:number,h:number,position:number,b:number,bh:number,mag:number){
  const m=beam(b,bh,position)
  const {label,box,line,poly,disc}=paint(c)
  box(0,0,w,h,'#17252d')
  const x=w*.12,span=w*.76,y=h*.51,f=Math.min(22,Math.max(12,w/41))
  for(let xx=0;xx<w;xx+=32)line([xx,0,xx,h],'#49606b42')
  for(let yy=0;yy<h;yy+=32)line([0,yy,w,yy],'#49606b42')
  box(x,y-bh*span/2000,span,bh*span/1000,'#cad4d7')
  line([x,y,x+span,y],'#2d4a55',1,[8,4])
  const shape:number[]=[]
  for(let i=0;i<=100;i++)shape.push(x+span*i/100,y+m.deflection(i/100)*span*mag/1000)
  line(shape,'#bbb5ff',2.4,[6,4])
  const load=x+position*span,top=y-bh*span/2000-3
  line([load,h*.26,load,top],'#ff9676',2.6)
  poly([load,top,load-6,top-14,load+6,top-14],'#ff9676')
  label('100 N',load,h*.22,f,'#ffae92')
  for(const [i,force] of [m.left,m.right].entries()){
    const sx=x+span*i, base=y+bh*span/2000
    line([sx,h*.77,sx,base,sx-6,base+12,sx,base,sx+6,base+12],'#71d8ca',2.5)
    label(+force.toFixed(2)+' N',sx,h*.83,f,'#8ce3d5')
  }
  disc(x,y,3,'#152730');disc(x+span,y,3,'#152730')
  label('1.000 m',w/2,h*.74,f)
  line([x+12,h*.74,w/2-f*3,h*.74],'#b5c7cb',1.3)
  line([x+span-12,h*.74,w/2+f*3,h*.74],'#b5c7cb',1.3)
  label('Pin',x,h*.33,f*.9,'#d3dddd')
  label('Roller',x+span,h*.33,f*.9,'#d3dddd')
}

/** Orthographic educational cut. Exact elastic axis, stylized carriage and supports.
 * No extra forces or rotations implied by the three-quarter illustration. */
export function drawRail(c:Ctx,w:number,h:number,opt:RailOptions={}){
  if (!(w>0&&h>0))return
  const {position=.5,edge=false,magnification=10,flip=false,ghost=false,view='wide',height=edge?40:10,width=edge?10:40,unloaded=false}=opt
  const m=beam(width,height,position,unloaded?0:100)
  const {vert,box,disc,line,label,poly}=paint(c)
  c.save();c.beginPath();c.rect(0,0,w,h);c.clip()
  if(view==='diagram'){
    diagram(c,w,h,position,width,height,magnification)
    c.restore();return
  }
  if(view==='camera'){
    nightFrame(c,w,h,m.sag,position,magnification,ghost,opt.clean)
    c.restore();return
  }

  city(c,w,h)
  const k=w/1200,H=h/k
  c.scale(k,k)
  const left=100,right=1100,span=1000
  const cy=H*.49,thick=height,top=cy-thick/2,depth=width*.24
  const guide=cy
  const x=left+position*span
  const scale=Math.min(1.14,H/438,Math.max(.62,Math.min(x-3,1200-x)/155))
  const move= (model:ReturnType<typeof beam>,u:number)=>model.deflection(u)*magnification
  // Fine reticle ticks on the neutral reference line, dark backing under the rail.
  line([43,guide,1157,guide],'#e7ebdd9c',1.7,[7,6])
  for(const end of [left,right]){
    line([end,cy-45,end,cy+thick/2+48],'#e9f1e057',1,[4,4])
    for(let i=-3;i<=3;i++)line([end+i*10,cy-16,end+i*10,cy-(i===0?29:21)],'#ecdebc88',1.2)
  }
  support(c,left,cy+thick/2,false,flip?'B':'A',H)
  support(c,right,cy+thick/2,true,flip?'A':'B',H)
  const path=(model:ReturnType<typeof beam>,offset:number,dx=0)=>{
    const pts=[]
    for(let i=0;i<=100;i++)pts.push(left+i*10+dx,top+offset+move(model,i/100))
    return pts
  }
  const back=(pts:number[])=>{
    const pairs=[]
    for(let i=pts.length-2;i>=0;i-=2)pairs.push(pts[i],pts[i+1])
    return pairs
  }
  const surface=path(m,0),bottom=path(m,thick)
  poly([...surface,...back(path(m,-depth,depth*1.7))],'#ecede1','#e9efe9',1.3)
  if(width>22)line(path(m,-depth*.58,depth*.95),'#9ba9a8',1.8)
  poly([...surface,...back(bottom)],vert(top,thick+move(m,position),'#94aab1','#627f91','#87a1ad','#3e586c'),'#253e4a',1)
  line(surface,'#f9f1da',2)
  line(path(m,thick*.33),'#c5d6d996',1.5)
  line(path(m,thick-.8),'#425868',2)
  if(height>16)line(path(m,thick*.77),'#536d7b',1.5)
  poly([right,top,right+depth*1.7,top-depth,right+depth*1.7,top+thick-depth,right,top+thick],'#435660','#829599',1)
  for(const ex of [left,right]){
    const start=ex===left?ex-6:ex-8
    box(start,top-2,14,thick+3,vert(top,thick,'#fde6bf','#ff8e4a','#bc592c'),1.5,'#553325',1)
    screw(c,start+7,cy,3)
  }
  if(ghost) {
    const base=beam(40,10,position)
    line(path(base,thick/2+5),'#ffab90',2.6,[10,7])
    c.save();c.translate(x,cy-5+move(base,position));camera(c,scale,true);c.restore()
  }
  if(!unloaded){
    c.save();c.translate(x,top+move(m,position)-depth*.16)
    camera(c,scale)
    c.restore()
  }
  if(!opt.clean){
    const size=Math.min(35,Math.max(16,14/k)),dim=cy+thick/2+Math.min(104,H*.19)
    const width=size*5.9
    const center=600
    line([left+48,dim,center-width*.52,dim],'#fbefd5aa',1.5)
    line([right-48,dim,center+width*.52,dim],'#fbefd5aa',1.5)
    for(const [dx,dir] of [[left+48,1],[right-48,-1]]){
      line([dx+dir*10,dim-4,dx,dim,dx+dir*10,dim+4],'#fdedd6bb',1.5)
    }
    box(center-width/2,dim-size*.84,width,size*1.68,'#0c1a23bc',size*.35)
    label('1.000 m',center,dim,size,'#e3ebe4')
  }
  c.restore()
}
