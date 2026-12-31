import { Axon } from './axon'
import { carriage, extent, tongue, view } from './judgment-carriage'
import { accent, gold, ink, mint, muted, paper, part, Plate, wash } from './plate'
import { fmt } from './factory'
import type { Point, Values } from './types'
import type { printBudget, carriageTrial } from './judgment'

type Budget=ReturnType<typeof printBudget>
type Trial=ReturnType<typeof carriageTrial>
const mm=(x:number,n=5)=>fmt(x*1000,n).replace('-','−')+' mm'
const lines='#D5D0C5'
const band='#DBEAE4'

/** Pitches are transverse design allocations. The thin marks on the
 * top face indicate their centre lines, not extruder width or a slicing
 * prescription. The removable print head is above the outermost path.
 */
function printBed(p:Plate,v:Values,width:number){
  const e=p.explode,z=3+9*e,h=z+13,x=(width-v.bead)/2,y=-4,tip=h+.28+7*e
  const a=view(p,[...extent(30,32,-3,3),...extent(21,23,z,h),[x+6,y-4,tip+23],[x-6,y+4,tip+23]],{x:274,y:250,w:490,h:371},30)
  p.shadow(...a.q(0,-2,-3),38*a.s,15*a.s)
  for(const i of [-24,24])for(const j of [-26,26])a.tube([i,j,-3],[i,j,0],3.3,'hatched')
  a.block(-30,-32,0,60,64,3)
  a.plane([0,0,3],'top',()=>{
    for(let i=-20;i<=20;i+=5){
      p.line(i,-29,i,29,lines,.17)
      p.line(-27,i,27,i,lines,.17)
    }
    p.box(-22,-25,44,50,'transparent',muted,1,.18)
  })
  for(const i of [-24,24])for(const j of [-26,26])a.screw(i,j,3,2)
  if(e)for(const i of [-width/2,width/2])for(const j of [-23,23])a.witness([i,j,3],[i,j,z])
  tongue(a,0,z,{width,pocket:v.pocket})
  for(const side of [-1,1])for(let i=0;i<v.paths;i++){
    const u=side*(width/2-(i+.5)*v.bead)
    if(Math.abs(u)>=v.pocket/2)a.line([u,-14,h],[u,14,h],ink,1.1)
  }
  if(e)a.witness([x,y,h],[x,y,tip])
  nozzle(a,x,y,tip)
  return a.q(width/2,-11,h)
}

function nozzle(a:Axon,x:number,y:number,z:number){
  const p=a.p
  const [u,w]=a.q(x,y,z),Y=a.q(x,y,z+4.5)[1]
  const R=3.2*a.s,r=.48*a.s
  p.face([[u-R,Y],[u+R,Y],[u+r,w],[u-r,w]],wash,3.6,-1.31,1.7)
  a.tube([x,y,z+4.5],[x,y,z+7],4)
  a.block(x-6,y-4,z+7,12,8,6)
  a.tube([x,y,z+13],[x,y,z+15],3,'dark')
  for(let k=0;k<3;k++)a.tube([x,y,z+15+k*1.7],[x,y,z+16+k*1.7],5)
  a.tube([x,y,z+19.4],[x,y,z+23],2.4)
  a.plane([x,y,z+23],'top',()=>p.circle(0,0,.87,part,ink,.25))
  for(const j of [-3.5,3.5])a.plane([x+j,y-4,z+10],'front',()=>{
    p.circle(0,0,1.5,wash,ink,.25)
    p.circle(0,0,.8,ink)
  })
  for(const j of [-.8,.8])a.line([x+6,y+j,z+10],[x+9,y+j,z+10],ink,1.8)
}

function pitches(p:Plate,v:Values,z:Budget,corner:Point,base?:Budget) {
  // One fixed scale for the whole control range, including six pitches
  // at 0.60 mm and the narrowest allowed finished wall.
  const right=920,y=176,scale=99
  const wall=right-z.wall*1000*scale,need=right-z.required*1000*scale
  const pitch=v.bead*scale
  p.path([corner,[525,239],[wall-10,239]],paper,6)
  p.path([corner,[525,239],[wall-10,239]],muted,1.7)
  p.circle(...corner,7,paper,accent,2)
  p.value('Pocket',541,117,muted,23,'left')
  p.value('Edge',right,117,ink,23,'right')
  p.face([[wall,y-23],[right,y-23],[right,y+155],[wall,y+155]],wash,6,-1.2,2.5)
  for(let i=0;i<v.paths;i++){
    const u=right-(i+1)*pitch
    p.box(u,y,pitch,129,u>=wall-1e-7?'#FBB7A1':paper,ink,0,1.5)
    p.line(u+pitch*.5,y+8,u+pitch*.5,y+120,accent,2.3,[10,4])
  }
  if(need<wall)p.hatch([[need,y],[wall,y],[wall,y+129],[need,y+129]],5,1.16,accent,1.25)
  if(base){
    const d=right-base.wall*1000*scale
    p.ghost([[d,y-43],[d,y+176]])
  }
  p.line(wall,y-33,wall,y+181,ink,3.3)
  p.line(right,y-33,right,y+181,ink,3.3)
  p.dim(need,y+178,right,y+178,'',accent)
  p.value(v.paths+' × '+fmt(v.bead)+' mm',729,397,accent,29)
}

function budgetDiagram(p:Plate,v:Values,z:Budget,prior?:Budget){
  // The outline above is a true transverse section. The lower comparison
  // enlarges ONE wall, preserving the ratio of wall width to pitch.
  const end=480+6*(v.pocket+2*z.wall*1000),start=960-end
  const a=480-6*v.pocket,b=960-a
  const corners:Point[]=[[start,66],[a,66],[a,186],[b,186],[b,66],[end,66],[end,222],[start,222]]
  p.face(corners,'#F9A487',6,-1.2,2.4)
  p.line(480,62,480,235,muted,1.7,[14,6,3,6])
  for(const u of [start,end])p.line(u,37,u,66,muted,1.5)
  p.dim(start,36,end,36,'Minimum body   '+mm(2*z.wall+v.pocket/1000))
  p.dim(a,129,b,129,'Pocket   '+fmt(v.pocket)+' mm')
  const k=147,right=895,wall=right-z.wall*1000*k,required=right-z.required*1000*k
  const h=293
  p.path([[b,225],[b,235],[wall,255]],muted,1.2)
  p.path([[end,225],[end,235],[right,255]],muted,1.2)
  p.box(wall,h-33,right-wall,39,wash,ink,0,2)
  for(let i=0;i<v.paths;i++){
    const u=right-k*(i+1)*v.bead
    p.box(u,h+30,k*v.bead,39,u>=wall-1e-7?'#F49B7C':paper,accent,0,2)
  }
  if(required<wall)p.hatch([[required,h+30],[wall,h+30],[wall,h+69],[required,h+69]],5,1.1,accent,1.2)
  p.line(wall,h-45,wall,h+87,ink,2.3,[8,4])
  if(prior){
    const x=right-prior.wall*1000*k
    p.ghost([[x,h-47],[x,h+82]])
  }
  p.text('Wall',34,h-13,ink,23,'left')
  p.value(mm(z.wall),286,h-13,ink,24,'right')
  p.text('Paths',34,h+48,accent,23,'left')
  p.value(mm(z.required),286,h+48,accent,24,'right')
  p.line(29,404,923,404,ink,1.5)
  p.text('Wall margin',36,436,muted,23,'left')
  p.value(mm(z.margin),36,485,z.margin< -1e-12?accent:mint,29,'left')
  p.text('Full gap range',912,436,muted,23,'right')
  p.value(mm(z.gap.min)+' to '+mm(z.gap.max),912,485,ink,26,'right')
}

export function drawBudget(p:Plate,v:Values,z:Budget,t:number,prior?:Budget){
  if(p.diagram)return budgetDiagram(p,v,z,prior)
  const minWidth=v.pocket+2*z.wall*1000
  const corner=printBed(p,v,minWidth)
  p.label('Smallest body',274,36,ink,24)
  p.label('Right wall',729,36,ink,24)
  pitches(p,v,z,corner,prior)
  p.value(fmt(minWidth,5)+' mm',274,474,ink,29)
  p.value(fmt(v.shrink*t,3)+'% shrinkage',729,474,muted,24)
}

/** Four synthetic measurements with hard error bars. Only the model
 * gets a continuous trace. It applies to this 39.74 mm reference body,
 * not to the proposed printed carriage on the other side of the sheet.
 */
function fixture(p:Plate,z:Trial,left:number,right:number,prior?:Trial){
  const q=z.evidence
  const X=(T:number)=>left+(right-left)*(T-20)/40,Y=(d:number)=>118-d*2e6
  p.text('Fixture change (mm)',(left+right)/2,37,ink,25)
  for(const T of [20,30,40,50,60]){
    p.line(X(T),Y(0),X(T),Y(-.00013),T===20?ink:lines,T===20?2:1.25)
    p.value(String(T),X(T),408,muted,21)
  }
  p.value('°C',right+23,408,muted,21,'left')
  for(const v of [0,-.04,-.08,-.12]){
    const y=Y(v/1000)
    p.line(left,y,right,y,v?lines:ink,v?1.25:2)
    p.value(fmt(v).replace('-','−'),left-16,y,muted,20,'right')
  }
  if(prior)p.ghost([[X(20),Y(0)],[X(60),Y(prior.evidence.pred(60))]])
  p.line(X(20),Y(0),X(60),Y(q.pred(60)),accent,4.3)
  const bar=(x:number,y:number)=>{
    p.line(x,y-10,x,y+10,mint,2.4)
    for(const s of [-10,10])p.line(x-8,y+s,x+8,y+s,mint,2.4)
    p.circle(x,y,5,paper,mint,2.4)
  }
  for(const row of q.rows)bar(X(row.T),Y(row.reading))
  const u=(left+right)/2
  p.line(u-177,79,u-147,79,accent,3.6)
  p.text('Model',u-135,79,accent,22,'left')
  bar(u-17,79)
  p.text('Simulated',u+2,79,mint,22,'left')
  p.value('Bound ±0.005 mm',(left+right)/2,473,muted,23)
}

function envelope(p:Plate,z:Trial,prior?:Trial){
  const left=588,right=898
  const min=Math.min(-.0001,Math.floor(Math.min(z.min,prior?.min??0)*5000)/5000)
  const max=Math.max(.0006,Math.ceil(Math.max(z.max,prior?.max??0)*5000)/5000)
  const X=(T:number)=>left+(right-left)*(T-20)/60
  const Y=(gap:number)=>372-251*(gap-min)/(max-min)
  const point=(row:Trial['hot'],key:'min'|'max'):Point=>[X(row.T),Y(row[key])]
  p.text('Service gap (mm)',(left+right)/2,37,ink,25)
  p.text(z.hot.T>60?'Above 60 °C is extrapolated':'Production limits',(left+right)/2,79,z.hot.T>60?gold:muted,22)
  p.box(left,Y(.00042),right-left,Y(.00010)-Y(.00042),band)
  for(const T of [20,40,60,80]){
    p.line(X(T),121,X(T),372,T===20?ink:lines,T===20?2.2:1.4)
    p.value(String(T),X(T),408,muted,21)
  }
  p.value('°C',right+23,408,muted,21,'left')
  for(const v of [min,.00010,.00042,max]){
    const limit=v===.00010||v===.00042
    p.line(left,Y(v),right,Y(v),limit?mint:lines,limit?2:1.4)
    p.value(v===.00010?'0.10':fmt(v*1000).replace('-','−'),left-12,Y(v),limit?mint:muted,21,'right')
  }
  if(prior)for(const key of ['min','max'] as const)p.ghost([point(prior.cold,key),point(prior.hot,key)])
  const zone=(a:Trial['hot'],b:Trial['hot']):Point[]=>[point(a,'min'),point(b,'min'),point(b,'max'),point(a,'max')]
  const last=z.hot.T>60?z.at(60):z.hot
  p.face(zone(z.cold,last),'#EC482420',0,0,0)
  if(last!==z.hot)p.hatch(zone(last,z.hot),7,-1.12,gold,1.05)
  for(const key of ['min','max'] as const){
    p.line(...point(z.cold,key),...point(last,key),accent,3)
    if(last!==z.hot)p.line(...point(last,key),...point(z.hot,key),accent,3,[5,4])
  }
  p.line(...point(z.current,'min'),...point(z.current,'max'),ink,2)
  for(const key of ['min','max'] as const)p.circle(...point(z.current,key),6,paper,ink,2.4)
  p.text('Tight pair',560,465,muted,22,'left')
  p.value(mm(z.current.min),922,465,(z.current.min<.0001-1e-12||z.current.min>.00042+1e-12)?accent:ink,24,'right')
  p.value(fmt(z.current.T,1)+' °C',743,508,ink,23)
}

export function drawTrial(p:Plate,v:Values,z:Trial,prior?:Trial){
  if(p.diagram){
    fixture(p,z,97,400,prior)
    envelope(p,z,prior)
    return
  }
  // Depict the tight production pair at this temperature. The measured
  // dimensions of the simulated comparison fixture stay on the right.
  const T=z.current.T,alpha=z.evidence.alpha+(v.model?3e-6:0)
  const slot=39.98*(1+23e-6*(T-20)),width=slot-z.current.min*1000
  const pocket=36.2*(1+alpha*(T-20))
  carriage(p,{x:258,y:247,w:452,h:328},{slot},{width,pocket})
  p.label('Tight production pair',258,37,ink,23)
  p.text(T>60?'Extrapolated gap':'Full gap',262,446,T>60?gold:muted,24)
  p.value(mm(z.current.min),33,494,(z.current.min<.0001-1e-12||z.current.min>.00042+1e-12)?accent:ink,28,'left')
  p.value(fmt(T,2)+' °C',484,494,ink,28,'right')
  fixture(p,z,583,891,prior)
}
