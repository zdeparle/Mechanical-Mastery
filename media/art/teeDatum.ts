import {tee} from '../../src/rigs/beams'
import type {Illustration,Values} from '../storyboard'
import {section} from './engravedSection'
import {arrow,colors as C,dot,field,header,label,mix,opacity,path,smooth,value,type Pen,type Point} from './pen'

/** One millimeter scale on both axes. The stem stops at the underside
 * of the flange. All areas and moments come back from tee in SI. */
function profile(c:Pen,v:Values,x:number,b:number,s:number){
  const F=v.flange*s/2,S=v.web*s/2
  const y=(mm:number)=>b-s*mm,foot=y(0),joint=y(v.depth),top=y(v.depth+v.thickness)
  section(c,[[x-S,joint],[x+S,joint],[x+S,foot],[x-S,foot]],'#dcece6',11,1,'#81aea3',C.ink,2.5)
  section(c,[[x-F,top],[x+F,top],[x+F,joint],[x-F,joint]],'#f3c5ad',12,-1,'#cf8a6b',C.ink,2.5)
  const model=tee(v)
  const fg=model.yf*1000,st=model.yw*1000,G=model.y*1000
  const mark=(height:number,tone:string,span:number)=>{
    path(c,[[x-span,y(height)],[x+span,y(height)]],tone,2.7,[10,7])
    dot(c,x,y(height),8,tone)
    dot(c,x,y(height),3,C.paper)
  }
  return {model,y,fg,st,G,S,F,top,joint,mark}
}
const moment=(n:number)=>n.toLocaleString('en-US',{maximumFractionDigits:1,minimumFractionDigits:1})

export const widerTop:Illustration=(c,p,_,v)=>{
  field(c)
  header(c,'Uniform material   /   same stem','Change only the top strip')
  const b=541,s=6.2
  const a=profile(c,v,318,b,s)
  a.mark(a.G,C.violet,169)
  label(c,value(a.G)+' mm',399,a.y(a.G)-35,34,C.violet,'left','mono')
  label(c,'Rectangle',318,589,34,C.ink,'center','display')
  opacity(c,smooth(p,.34,.48),()=>{
    profile(c,{...v,flange:mix(v.flange,40,smooth(p,.45,.81))},914,b,s)
    label(c,'Wider flange',914,589,34,C.ink,'center','display')
  })
}

export const splitSection:Illustration=(c,p,_,v)=>{
  field(c)
  header(c,'Section dimensions   /   millimeters','Measure from the foot of the stem')
  const x=318,b=526,s=5.6
  const web=mix(10,v.web,smooth(p,.02,.17))
  const a=profile(c,{...v,web},x,b,s)
  const t=smooth(p,.53,.63)
  opacity(c,1-t,()=>{
    opacity(c,smooth(p,.17,.27),()=>{
      const z=127
      path(c,[[z-10,b],[x-a.S-5,b]],C.grey,1.8)
      path(c,[[z-10,a.joint],[x-a.F-5,a.joint]],C.grey,1.8)
      arrow(c,[z,a.joint],[z,b],C.ink,'dimension',2.7,15)
      label(c,value(v.depth),z-23,(a.joint+b)/2,33,C.ink,'right','mono')
      for(const d of [-1,1]){
        const u=x+d*a.S
        path(c,[[u,b+5],[u,b+64]],C.grey,1.7)
        arrow(c,[x+d*85,b+48],[u,b+48],C.ink,'load',2.5,14)
      }
      label(c,value(v.web),x+100,b+48,34,C.ink,'left','mono')
    })
    opacity(c,smooth(p,.36,.46),()=>{
      const z=x+a.F+76
      for(const y of [a.top,a.joint])path(c,[[x+a.F+8,y],[z+13,y]],C.grey,1.7)
      arrow(c,[z,a.top-41],[z,a.top],C.ink,'load',2.7,14)
      arrow(c,[z,a.joint+41],[z,a.joint],C.ink,'load',2.7,14)
      label(c,value(v.thickness),z+25,a.top+(a.joint-a.top)/2,34,C.ink,'left','mono')
      arrow(c,[x-a.F,a.top-30],[x+a.F,a.top-30],C.ink,'dimension',2.5,14)
      for(const u of [x-a.F,x+a.F])path(c,[[u,a.top-8],[u,a.top-39]],C.grey,1.5)
      label(c,value(v.flange),x,a.top-61,33,C.ink,'center','mono')
    })
  })
  const r=1217
  opacity(c,smooth(p,.19,.28),()=>{
    label(c,'Stem',734,234,36,C.teal,'left','display')
    label(c,value(v.web)+' × '+value(v.depth)+' mm',r,234,36,C.ink,'right','mono')
  })
  opacity(c,smooth(p,.36,.45),()=>{
    label(c,'Flange',734,305,36,C.warm,'left','display')
    label(c,value(v.flange)+' × '+value(v.thickness)+' mm',r,305,36,C.ink,'right','mono')
  })
  opacity(c,t,()=>{
    path(c,[[67,b],[656,b]],C.ink,2.4)
    label(c,'0',69,b+37,34,C.ink,'left','mono')
    path(c,[[728,366],[r,366]],C.rule,2)
    label(c,'Centers above the foot',734,418,34,C.ink,'left','display')
    for(const [j,height,z,col] of [[0,a.st,400,C.teal],[1,a.fg,571,C.warm]] as const){
      opacity(c,smooth(p,.64+.13*j,.75+.13*j),()=>{
        dot(c,x,a.y(height),8,col)
        path(c,[[x,a.y(height)],[z+13,a.y(height)]],col,2.3,[7,7])
        arrow(c,[z,b],[z,a.y(height)],col,'dimension',2.6,16)
        label(c,value(height),z+12,(b+a.y(height))/2,32,col,'left','mono')
        label(c,j?'Flange':'Stem',734,483+67*j,31,col)
        label(c,value(height)+' mm',r,483+67*j,35,col,'right','mono')
      })
    }
  })
}

export const equalAreas:Illustration=(c,p,_,v)=>{
  field(c)
  header(c,'Centroid   /   two equal areas','The balance line lies between the centers')
  const x=350,b=559,s=6.8,a=profile(c,v,x,b,s)
  const z=532,h=a.y(a.G)
  a.mark(a.fg,C.warm,182)
  a.mark(a.st,C.teal,182)
  const row=(name:string,height:number,area:number,col:string,y:number)=>{
    label(c,name,682,y,35,col,'left','display')
    label(c,value(area*1e6)+' mm²',1205,y,37,C.ink,'right','mono')
    label(c,value(height)+' mm',149,a.y(height),28,col,'right','mono')
  }
  row('Flange',a.fg,a.model.Af,C.warm,220)
  row('Stem',a.st,a.model.Aw,C.teal,295)
  const q=smooth(p,.22,.45)
  opacity(c,q,()=>{
    for(const y of [a.y(a.fg),a.y(a.st)])arrow(c,[z,y],[z,mix(y,h,q)],C.violet,'dimension',2.5,13)
    path(c,[[100,h],[z+73,h]],C.violet,3.7)
    dot(c,x,h,8,C.violet)
  })
  opacity(c,smooth(p,.46,.57),()=>{
    path(c,[[678,351],[1212,351]],C.rule)
    const x=944
    label(c,'('+value(a.fg)+' + '+value(a.st)+') mm',x,410,37,C.ink,'center','mono')
    path(c,[[768,448],[1120,448]],C.ink,2.5)
    label(c,'2',x,481,36,C.ink,'center','mono')
  })
  opacity(c,smooth(p,.69,.80),()=>label(c,'= '+value(a.G)+' mm',944,567,45,C.violet,'center','mono'))
}

export const parallelAxes:Illustration=(c,p,_,v)=>{
  field(c)
  header(c,'Parallel axis theorem   /   horizontal axes','Shift each axis to the centroid')
  const x=224,b=563,s=6.85,a=profile(c,v,x,b,s)
  const g=a.y(a.G)
  const left=674,right=1215
  label(c,'I = I₀ + A d²',left,189,43,C.ink,'left','display')
  opacity(c,smooth(p,.16,.25),()=>{
    label(c,'At each part center',left,259,32,C.ink)
    label(c,'b h³ / 12',right,259,32,C.ink,'right','mono')
  })
  const q=smooth(p,.36,.56)
  const d=Math.abs(a.G-a.st)
  for(const [i,height,area,I,col] of [
    [0,a.fg,a.model.Af,a.model.If,C.warm],[1,a.st,a.model.Aw,a.model.Iw,C.teal]
  ] as const){
    const y=a.y(height),z=mix(y,g,q)
    const local=I*1e12-area*1e6*(height-a.G)**2
    a.mark(height,col,167)
    opacity(c,smooth(p,.19+.06*i,.27+.06*i),()=>{
      label(c,i?'Stem':'Flange',left,317+57*i,32,col)
      label(c,'≈ '+moment(local)+' mm⁴',right,317+57*i,33,col,'right','mono')
    })
    if(q>0){
      path(c,[[x-167,z],[x+198,z]],C.violet,3.4)
      arrow(c,[x+167,y],[x+167,z],C.violet,'dimension',2.6,14)
    }
    opacity(c,smooth(p,.55,.66),()=>label(c,value(d)+' mm',x+196,(g+y)/2,31,C.violet,'left','mono'))
  }
  opacity(c,smooth(p,.45,.57),()=>{
    path(c,[[left,420],[right,420]],C.rule)
    label(c,'Shift for each part',left,462,34,C.violet,'left','display')
  })
  opacity(c,smooth(p,.60,.72),()=>{
    label(c,value(a.model.Af*1e6)+' × '+value(d)+'²',left,521,34,C.ink,'left','mono')
    label(c,'= '+moment(a.model.Af*1e6*d*d)+' mm⁴',left,580,36,C.violet,'left','mono')
  })
  opacity(c,smooth(p,.74,.85),()=>{
    label(c,'About the shared line',277,476,31,C.ink)
    label(c,'I ≈ '+moment(a.model.I*1e12)+' mm⁴',277,536,32,C.violet,'left','mono')
  })
}

/** Move a second, parallel reference axis. The centroidal axis stays fixed. */
export const minimumI:Illustration=(c,p,_,v)=>{
  field(c)
  header(c,'Same section   /   parallel lines','The centroid gives the smallest second moment')
  const a=profile(c,v,229,551,6.4),total=v.depth+v.thickness
  const I=(mm:number)=>a.model.I*1e12+(a.model.Af+a.model.Aw)*1e6*(mm-a.G)**2
  const X=(mm:number)=>610+571*mm/total,Y=(mm:number)=>507-257*I(mm)/I(0)
  const cursor=a.G*smooth(p,.015,.58)
  a.mark(a.G,C.violet,172)
  path(c,[[53,a.y(cursor)],[425,a.y(cursor)]],C.warm,3.5,[11,7])
  label(c,value(cursor,2)+' mm',244,595,32,C.warm,'center','mono')
  label(c,'I  /  mm⁴',588,187,32,C.ink,'left','mono')
  label(c,'Height from foot  /  mm',889,594,30,C.ink,'center')
  path(c,[[X(0),230],[X(0),507],[X(total),507]],C.ink,2.5)
  for(const n of [0,a.G,total])label(c,value(n),X(n),545,29,C.grey,'center','mono')
  path(c,Array.from({length:111},(_,i):Point=>[X(i*total/110),Y(i*total/110)]),C.violet,5)
  path(c,[[X(cursor),Y(cursor)],[X(cursor),507]],C.warm,2.5,[7,8])
  dot(c,X(cursor),Y(cursor),9,C.warm)
  label(c,moment(I(cursor))+' mm⁴',1196,266,34,C.warm,'right','mono')
}

function stemWeight(c:Pen,p:number,v:Values,solve:boolean){
  field(c)
  header(c,'Area weights   /   same center heights',solve?'Divide the weighted sum by three':'What changes when the stem doubles?')
  const x=282,web=solve?v.web:mix(v.web,2*v.web,smooth(p,.01,.31))
  const a=profile(c,{...v,web},x,558,6.58)
  a.mark(a.fg,C.warm,178)
  a.mark(a.st,C.teal,178)
  const l=621,r=1205
  for(const [i,height,col,area] of [[0,a.fg,C.warm,a.model.Af],[1,a.st,C.teal,a.model.Aw]] as const){
    label(c,i?'Stem':'Flange',l,214+i*78,34,col,'left','display')
    label(c,value(height)+' mm',947,214+i*78,33,col,'right','mono')
    label(c,value(area*1e6,0)+' mm²',r,214+i*78,33,C.ink,'right','mono')
  }
  opacity(c,solve?1:smooth(p,.34,.56),()=>{
    path(c,[[l,357],[r,357]],C.rule)
    label(c,'(2 × '+value(a.st)+' + '+value(a.fg)+') mm',905,421,37,C.ink,'center','mono')
    path(c,[[678,459],[1133,459]],C.ink,2.6)
    label(c,'3',905,496,36,C.ink,'center','mono')
  })
  if(solve)opacity(c,smooth(p,.23,.50),()=>{
    a.mark(a.G,C.violet,226)
    label(c,'≈ '+value(a.G)+' mm',905,572,46,C.violet,'center','mono')
  })
}
export const doubleStem:Illustration=(c,p,_,v)=>stemWeight(c,p,v,false)
export const weightedStem:Illustration=(c,p,_,v)=>stemWeight(c,p,v,true)

/** At a given height the two slices have the same differential thickness
 * and lever arm. Only their widths differ, including above the web joint. */
export const sameStrip:Illustration=(c,p,_,v)=>{
  field(c)
  header(c,'Same material   /   same section height','Compare a strip at the same height')
  const narrow:Values={...v,flange:v.flange/2,web:v.web/2}
  const b=533,s=6.12,at=mix(8,v.depth+v.thickness/2,smooth(p,.20,.49))
  const h=mix(at,19,smooth(p,.71,.91))
  const y=b-h*s
  for(const [x,t] of [[309,narrow],[960,v]] as const){
    const a=profile(c,t,x,b,s)
    opacity(c,smooth(p,.36,.47),()=>a.mark(a.G,C.violet,212))
    const width=h>=t.depth?t.flange:t.web
    const r=width*s/2
    opacity(c,smooth(p,.12,.25),()=>{
      path(c,[[x-214,y],[x+214,y]],C.grey,1.8,[6,8])
      path(c,[[x-r,y],[x+r,y]],C.warm,8)
      for(const u of [x-r,x+r])path(c,[[u,y-13],[u,y+13]],C.warm,2.5)
      label(c,'Width   '+value(width)+' mm',x,584,33,C.warm,'center','mono')
    })
  }
  opacity(c,smooth(p,.38,.49),()=>{
    label(c,value(tee(v).y*1000)+' mm',637,b-tee(v).y*1e3*s,29,C.violet,'center','mono')
  })
}
