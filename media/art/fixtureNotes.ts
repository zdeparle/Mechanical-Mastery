/** Matched elevations of the supports, track and lamp in the statics films. */
import {section} from './engravedSection'
import {
  arrow,colors as C,dot,gradient,label,path,shape,value,withState,
  type Pen,type Point
} from './pen'

export function pinEnd(c:Pen,x:number,y:number,r=13){
  dot(c,x,y,r,C.ink)
  dot(c,x,y,r*.79,C.paper)
  dot(c,x,y,r*.47,C.grey)
  dot(c,x,y,r*.27,C.paper)
}

export function pedestal(c:Pen,x:number,y:number,roller=false,scale=1){
  withState(c,()=>{
    c.translate(x,y)
    c.scale(scale,scale)
    const h=roller?42:62
    shape(c,[[-36,h],[-14,-10],[14,-10],[36,h]],gradient(c,-36,0,72,0,'#afa898',C.paper,'#ccc8bb'),C.ink,2.5)
    path(c,[[-21,h-7],[-9,16],[9,16],[21,h-7],[-21,h-7]],C.grey,1.6)
    section(c,[[-46,h],[46,h],[46,h+10],[-46,h+10]],'#e1ddd3',9,.8,C.grey,C.ink,2)
    if(roller){
      for(const x of [-25,25]){
        dot(c,x,h+20,10,C.ink)
        dot(c,x,h+20,7.6,C.paper)
        dot(c,x,h+20,3.5,C.grey)
      }
    }
    path(c,[[-57,72],[57,72]],C.ink,3)
    for(let i=-51;i<=52;i+=11)path(c,[[i,72],[i-10,84]],C.grey,1.6)
    pinEnd(c,0,0,14)
  })
}

export function trackStock(c:Pen,left:number,right:number,y:number){
  shape(c,[[left,y-14],[right,y-14],[right,y+14],[left,y+14]],gradient(c,0,y-14,0,28,'#f6f0e3','#b8b6ae','#f6f0e3'),C.ink,2.5)
  for(const h of [-7,7])path(c,[[left,y+h],[right,y+h]],C.grey,1.7)
  for(let x=left+24;x<right-12;x+=43)dot(c,x,y,2.8,C.grey)
}

export function trackLight(c:Pen,x:number,y:number,scale=1){
  withState(c,()=>{
    c.translate(x,y)
    c.scale(scale,scale)
    for(const j of [-25,25])pinEnd(c,j,-10,10)
    section(c,[[-46,-29],[46,-29],[46,-20],[-46,-20]],'#e1ddd3',8,-1,C.grey,C.ink,2.2)
    shape(c,[[-39,-29],[-39,-87],[-32,-95],[32,-95],[39,-87],[39,-29]],gradient(c,0,-95,0,66,'#ff9458',C.action,'#ae3017'),C.ink,2.4)
    for(const q of [-1,1])for(let i=0;i<6;i++){
      path(c,[[q*29,-78+i*6],[q*34,-78+i*6]],C.ink,1.6)
    }
    for(const [r,tone] of [[26,C.ink],[23,C.paper],[20,C.grey],[17,C.ink],[13,'#deddd4'],[11,C.ink]] as const)dot(c,0,-61,r,tone)
    dot(c,-5,-65,4,C.paper)
    dot(c,5,-58,1.7,C.paper)
  })
}

/** Screen y increases downward, so counterclockwise angles decrease. */
export function turning(c:Pen,x:number,y:number,r:number,ccw:boolean,tone:string,sweep=1){
  if(!sweep)return
  const pts:Point[]=Array.from({length:41},(_,i)=>{
    const angle=-Math.PI/2+(ccw?-1:1)*i/40*sweep*1.62*Math.PI
    return [x+r*Math.cos(angle),y+r*Math.sin(angle)]
  })
  const [u,v]=pts[40]
  const [a,b]=pts[36]
  const dx=u-a,dy=v-b
  path(c,pts.slice(0,38),tone,3.5)
  shape(c,[[a-dy*.49,b+dx*.49],[u,v],[a+dy*.49,b-dx*.49]],tone)
}

export function extent(c:Pen,a:number,b:number,y:number,meters:number,tone=C.ink){
  arrow(c,[a,y],[b,y],tone,'dimension',2.5,16)
  for(const x of [a,b])path(c,[[x,y-9],[x,y+9]],tone,1.8)
  label(c,value(meters)+' m',(a+b)/2,y-28,31,tone,'center','mono')
}
