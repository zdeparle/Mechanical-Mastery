import {mast} from '../../src/rigs/beams'
import {ix} from '../../src/rigs/physics'
import type {Illustration} from '../storyboard'
import {section} from './engravedSection'
import {pinEnd,turning} from './fixtureNotes'
import {
  arrow,colors as C,dot,field,header,label,mix,opacity,path,
  phase,smooth,value,withState,type Point,type Pen
} from './pen'

const E=200e9
const format=(x:number,digits=0)=>x.toLocaleString('en-US',{maximumFractionDigits:digits})
const cantilever=(u:number)=>1-Math.cos(Math.PI*u/2)
const pinned=(u:number)=>Math.sin(Math.PI*u)
function clamp(c:Pen,x:number,y:number){
  section(c,[[x-75,y],[x+75,y],[x+75,y+33],[x-75,y+33]],'#d3d2ca',11,-1,'#979889')
  for(const u of [-50,50])pinEnd(c,x+u,y+16.5,9)
}
function shaft(c:Pen,points:Point[]){
  path(c,points,C.ink,21)
  path(c,points,'#cccbc2',16)
  path(c,points.map(([x,y]):Point=>[x-4,y]),C.white,2)
}

/** Rotate the material axes as a rigid pair. The weak bending axis is
 * perpendicular to the corresponding lateral bow, not parallel to it. */
export const weakDirection:Illustration=(c,p,_,v)=>{
  field(c)
  header(c,'End view   /   unbraced in both directions','The weak direction turns with the section')
  const {h,b,I,critical}=mast(v)
  const angle=smooth(p,.27,.49)*Math.PI/2
  const w=h*3800,d=b*3800,x=297,y=378
  function outline(fill:boolean){
    const corners:Point[]=[[-w,-d],[w,-d],[w,d],[-w,d]]
    if(fill)section(c,corners,'#efd7c4',12,1,'#b78768')
    else path(c,[...corners,corners[0]],C.grey,2.3,[8,9])
  }
  withState(c,()=>{
    c.translate(x,y)
    if(angle>0)outline(false)
    c.rotate(angle)
    outline(true)
    opacity(c,smooth(p,.14,.24),()=>{
      path(c,[[-197,0],[197,0]],C.violet,4,[13,7])
      for(const dir of [-1,1])arrow(c,[0,dir*(d+6)],[0,dir*190],C.gold,'motion',4.5,21)
      dot(c,0,0,7,C.violet)
    })
  })
  opacity(c,1-smooth(p,.125,.20),()=>{
    arrow(c,[x,197],[x,y-d-6],C.warm,'load',6,24)
    label(c,'Camera load',x+37,226,33,C.warm)
  })
  const l=642,r=1214
  label(c,'Original',l,207,34,C.ink)
  label(c,value(h*1000)+' × '+value(b*1000)+' mm',r,207,36,C.ink,'right','mono')
  opacity(c,smooth(p,.26,.39),()=>{
    label(c,'Turned',l,273,34,C.ink)
    label(c,value(b*1000)+' × '+value(h*1000)+' mm',r,273,36,C.ink,'right','mono')
  })
  opacity(c,smooth(p,.14,.22),()=>{
    path(c,[[l,327],[r,327]],C.rule,2)
    path(c,[[l,370],[l+83,370]],C.violet,4,[13,7])
    label(c,'Weak bending axis',l+111,370,33,C.violet)
    arrow(c,[l,425],[l+83,425],C.gold,'motion',4.5,20)
    label(c,'Possible bow',l+111,425,33,C.gold)
  })
  opacity(c,smooth(p,.49,.61),()=>{
    label(c,'Smaller I',l,509,34,C.ink)
    label(c,format(I*1e12)+' mm⁴',r,509,38,C.ink,'right','mono')
  })
  opacity(c,smooth(p,.745,.85),()=>{
    label(c,'Either orientation',l,576,34,C.ink)
    label(c,(critical/1000).toFixed(3)+' kN',r,576,38,C.warm,'right','mono')
  })
}

export const offsetMoment:Illustration=(c,p)=>{
  field(c)
  header(c,'Pinned mast   /   bow enlarged','The load acts off the bowed centerline')
  const x=205,b=565,H=342
  const u=mix(32,172,smooth(p,.01,.25))
  const center=b-H/2
  const profile=Array.from({length:91},(_,i):Point=>[x+u*pinned(i/90),b-H*i/90])
  path(c,[[x,b-H],[x,b]],C.warm,2.7,[9,8])
  shaft(c,profile)
  for(const y of [b-H,b])pinEnd(c,x,y,16)
  arrow(c,[x,154],[x,b-H-19],C.warm,'load',5,21)
  label(c,'P',x+30,182,37,C.warm,'left','display')
  opacity(c,smooth(p,.16,.28),()=>{
    path(c,[[x-27,center],[x+u+47,center]],C.grey,2.2,[6,7])
    arrow(c,[x,center],[x+u,center],C.ink,'dimension',3,16)
    label(c,'u',x+u/2,center-38,40,C.ink,'center','display')
    dot(c,x+u,center,6,C.warm)
  })
  const l=525
  label(c,'Upper half of the mast',l,210,39,C.ink,'left','display')
  opacity(c,smooth(p,.22,.33),()=>{
    turning(c,l+28,301,26,true,C.warm)
    label(c,'Load moment',l+83,301,35,C.warm)
    label(c,'P u',1195,301,42,C.warm,'right','display')
  })
  opacity(c,smooth(p,.43,.57),()=>{
    turning(c,l+28,390,26,false,C.violet)
    label(c,'Elastic resistance',l+83,390,35,C.violet)
    label(c,'EI |u″|',1195,390,42,C.violet,'right','display')
  })
  opacity(c,smooth(p,.67,.81),()=>{
    path(c,[[l,452],[1209,452]],C.rule,2)
    label(c,'First mode',l,507,35,C.ink)
    label(c,'u = A sin(π z / L)',1195,507,35,C.ink,'right','mono')
    label(c,'Measure z from the bottom pin.',l,574,31,C.grey)
    const n=1+Math.round(89*phase(p,.71,.91))
    path(c,profile.slice(0,n+1),C.violet,4)
  })
}

export const eulerBalance:Illustration=(c,p,_,v)=>{
  field(c)
  header(c,'Pinned ends   /   first mode','Balance the two moment magnitudes')
  const {I,critical}=mast(v)
  label(c,'At the critical load',64,218,36,C.ink,'left','display')
  label(c,'P u',158,320,46,C.warm,'center','display')
  label(c,'=',254,320,39,C.ink,'center','mono')
  label(c,'EI (π / L)² u',422,320,46,C.violet,'center','display')
  opacity(c,smooth(p,.13,.23),()=>{
    path(c,[[161,344],[205,297]],C.warm,3)
    path(c,[[519,344],[563,297]],C.warm,3)
    label(c,'At midspan, u ≠ 0. Cancel u.',64,413,34,C.ink)
  })
  path(c,[[617,187],[617,581]],C.rule)
  opacity(c,smooth(p,.21,.34),()=>{
    label(c,'Weak-axis EI',666,219,34,C.ink)
    label(c,format(E*I,1)+' N·m²',1216,219,35,C.ink,'right','mono')
    label(c,'Length squared',666,293,34,C.ink)
    label(c,value(v.length**2)+' m²',1216,293,35,C.ink,'right','mono')
  })
  opacity(c,smooth(p,.55,.70),()=>{
    label(c,'P',720,441,53,C.warm,'left','display')
    label(c,'=',810,441,42,C.ink,'center','mono')
    label(c,'π² EI',972,394,48,C.violet,'center','display')
    path(c,[[884,441],[1060,441]],C.ink,3)
    label(c,'L²',972,485,46,C.ink,'center','display')
    opacity(c,smooth(p,.72,.83),()=>label(c,'≈ '+(critical/1000).toFixed(3)+' kN',938,567,43,C.warm,'center','mono'))
  })
}

/** Draw both principal bending stiffnesses at constant solid area, and use
 * the smaller value in each frame. Only the lower envelope controls onset. */
export const fixedArea:Illustration=(c,p,_,v)=>{
  field(c)
  header(c,'Solid rectangle   /   fixed area','Which bending stiffness is smaller?')
  const H=10+30*smooth(p,.18,.52)-20*smooth(p,.54,.82)
  const column=mast({...v,height:H})
  const w=column.b*3210,h=column.h*3210,x=273,y=373
  section(c,[[x-w,y-h],[x+w,y-h],[x+w,y+h],[x-w,y+h]],'#efdbc8',12,1,'#b89078')
  path(c,[[x-177,y],[x+177,y]],C.violet,2.8,[8,6])
  path(c,[[x,y-163],[x,y+163]],C.teal,2.8,[6,8])
  label(c,'Area   '+value(column.b*column.h*1e6)+' mm²',x,182,34,C.ink,'center','mono')
  label(c,value(column.b*1000,1)+' × '+value(H,1)+' mm',x,579,34,C.ink,'center','mono')
  const X=(z:number)=>684+(z-10)*17.1,Y=(k:number)=>500-.025*k
  label(c,'EI  /  N·m²',668,182,31,C.ink,'left','mono')
  path(c,[[X(10),219],[X(10),500],[X(40),500]],C.ink,2.5)
  for(const f of [0,5000,10000]){
    label(c,format(f),X(10)-20,Y(f),26,C.grey,'right','mono')
    path(c,[[X(10),Y(f)],[X(40),Y(f)]],C.rule,1.4,[6,8])
  }
  for(const z of [10,20,30,40])label(c,value(z),X(z),535,29,C.grey,'center','mono')
  label(c,'Height  /  mm',938,590,32,C.ink,'center')
  const rows=Array.from({length:121},(_,i)=>{
    const z=10+.25*i,b=.0004/(z/1000)
    return {x:X(z),horizontal:ix(b,z/1000)*E,vertical:ix(z/1000,b)*E}
  })
  opacity(c,smooth(p,.11,.22),()=>{
    path(c,rows.map(t=>[t.x,Y(t.horizontal)]),C.violet,3.5)
    path(c,rows.map(t=>[t.x,Y(t.vertical)]),C.teal,3.5,[9,7])
  })
  opacity(c,smooth(p,.39,.54),()=>{
    const p:Point=[X(H),Y(column.I*E)]
    path(c,rows.map(t=>[t.x,Y(Math.min(t.horizontal,t.vertical))]),C.warm,5.8)
    path(c,[p,[p[0],500]],C.warm,2.4,[6,6])
    dot(c,...p,8,C.warm)
    path(c,[[936,182],[996,182]],C.warm,5)
    label(c,'Smaller EI',1014,182,30,C.warm)
  })
}

/** Mirror the clamped-free mode around the clamp. The resulting half sine
 * has two nodes at the height of the tip and its image, separated by 2L. */
export const mirrorMode:Illustration=(c,p,_,v)=>{
  field(c)
  header(c,'Ideal cantilever   /   mode enlarged','Mirror the shape across the fixed base')
  const x=231,H=178,y=382,a=111
  const point=(u:number):Point=>[x+a*cantilever(u),y-u*H]
  const line=Array.from({length:61},(_,i)=>point(i/60))
  shaft(c,line)
  label(c,'Free tip',390,y-H,35,C.ink)
  label(c,'Fixed base',347,y+9,34,C.ink)
  arrow(c,[96,y-H],[96,y],C.ink,'dimension',2.5,16)
  label(c,'L',129,y-H/2,40,C.ink,'left','display')
  const q=smooth(p,.24,.55)
  opacity(c,q,()=>{
    path(c,Array.from({length:61},(_,i)=>point(-q*i/60)),C.violet,4,[9,7])
    label(c,'Mirror image',391,y+H,31,C.violet)
  })
  clamp(c,x,y)
  opacity(c,smooth(p,.35,.53),()=>{
    const mid=821
    const full=Array.from({length:113},(_,i):Point=>[mid-a*pinned(i/112),y+H-2*H*i/112])
    path(c,[[mid,y-H],[mid,y+H]],C.grey,2.5,[8,7])
    path(c,full,C.violet,5)
    for(const h of [y-H,y+H]){
      pinEnd(c,mid,h,12)
      path(c,[[mid+21,h],[985,h]],C.grey,1.7)
    }
    arrow(c,[950,y-H],[950,y+H],C.ink,'dimension',2.8,17)
    label(c,'2 L',1010,335,46,C.ink,'left','display')
    label(c,'= '+value(2*v.length)+' m',1010,409,39,C.ink,'left','mono')
    label(c,'Effective length',1219,492,31,C.ink,'right')
  })
}

export const quarterLoad:Illustration=(c,p,_,v)=>{
  field(c)
  header(c,'Euler load   /   unchanged bending stiffness','Square the effective length')
  const pinned=mast({...v,ends:0}),free=mast(v)
  const x=99,side=132,y=377
  function cell(x:number,y:number){
    section(c,[[x,y],[x+side,y],[x+side,y+side],[x,y+side]],'#ecddce',14,1,'#cdb29c',C.ink,2)
    label(c,'L²',x+side/2,y+side/2,36,C.ink,'center','display')
  }
  cell(x,y-side/2)
  label(c,'L',x+side/2,y-side/2-38,33,C.ink,'center','display')
  const g=smooth(p,.03,.32)
  arrow(c,[260,y],[343,y],C.ink,'load',3.6,16)
  opacity(c,g,()=>{
    for(const i of [0,1])for(const j of [0,1])cell(378+side*i,y-side+side*j)
    label(c,'2 L',378+side,y-side-35,34,C.ink,'center','display')
    label(c,'4 L²',378+side,y+side+54,39,C.warm,'center','mono')
  })
  const l=759,r=1213
  label(c,'Two pins',l,217,34,C.ink)
  label(c,(pinned.critical/1000).toFixed(2)+' kN',r,217,38,C.ink,'right','mono')
  opacity(c,smooth(p,.28,.43),()=>{
    path(c,[[l,280],[r,280]],C.rule)
    label(c,'Fixed base, free tip',l,345,37,C.ink,'left','display')
    label(c,'¼ of the pinned limit',l,414,33,C.ink)
  })
  opacity(c,smooth(p,.52,.70),()=>label(c,'≈ '+(free.critical/1000).toFixed(3)+' kN',l,510,50,C.warm,'left','mono'))
}

export const arbitraryScale:Illustration=(c,p)=>{
  field(c)
  header(c,'Fixed base   /   same mast','The mode has no prescribed amplitude')
  const x=180,H=318,y=534
  path(c,[[x,y],[x,y-H]],C.grey,2,[8,7])
  const curve=(a:number)=>Array.from({length:81},(_,i):Point=>[x+a*cantilever(i/80),y-H*i/80])
  path(c,curve(143),C.violet,5,[10,7])
  path(c,curve(mix(143,286,smooth(p,.05,.61))),C.warm,5)
  clamp(c,x,y)
  label(c,'One possible drawing',660,235,38,C.violet,'left','display')
  opacity(c,smooth(p,.19,.46),()=>{
    label(c,'Twice the plotted amplitude',660,318,37,C.warm,'left','display')
  })
  opacity(c,smooth(p,.50,.72),()=>{
    path(c,[[661,396],[1214,396]],C.rule)
    label(c,'Actual deflection is unknown.',660,478,36,C.ink)
  })
}
