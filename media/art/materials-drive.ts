import { driveShaft, tiePair } from '../../src/rigs/materials'
import { digits } from '../../src/rigs/format'
import type { Illustration, Values } from '../storyboard'
import { arrow, box, colors as C, dot, field, header, label, mix, opacity, path, shape, smooth, value, withState, type Pen, type Point } from './pen'
import { at, circle, hatch, indexTab, rule, screw, span, stud, tape, upright } from './mechanical-etch'

const face='#E9E5D9'
function eye(c:Pen,cx:number,cy:number,run:number,pin:number){
  // The linkage eye belongs to tie B. The pin belongs to the moving plate.
  // Relative pin travel ends exactly at the shoulder, even at first contact.
  const r=64,h=112
  const L=cx-h,R=cx+run+h
  at(c,0,cy,0,()=>{
    const a=Math.max(41,L-205)
    hatch(c,[[a,-37],[L+28,-37],[L+28,37],[a,37]],C.ink,8,-1.16,face,2.5)
    box(c,L,-h,R-L,h*2,C.ink,h)
    box(c,L+3,3-h,R-L-6,h*2-6,C.paper,h-3)
    box(c,L+12,12-h,R-L-24,h*2-24,C.ink,h-12)
    box(c,L+14,14-h,R-L-28,h*2-28,face,h-14)
    box(c,cx-r,-r,run+2*r,2*r,C.ink,r)
    if(cx+run-pin>.02){
      rule(c,pin+r,cx+run+r,0,C.action,6)
      upright(c,cx+run+r,-13,13,C.action,2.6)
    }
    for(const dy of [-83,83]){
      rule(c,cx-15,cx+run+15,dy,C.grey,1.3)
      upright(c,cx+run,dy-9,dy+9,C.ink,2)
    }
    dot(c,pin,0,r,C.action)
    dot(c,pin,0,r-10,C.ink)
    dot(c,pin,0,r-13,C.paper)
    dot(c,pin,0,31,C.ink)
    dot(c,pin,0,29,face)
    screw(c,pin,0,19)
  })
}
function closeup(c:Pen,v:Values,z:ReturnType<typeof tiePair>,unit:number){
  const x=279,y=363
  const U=x+unit*1000*z.delta
  const bore=x+unit*z.b/z.kB*1000
  const gap=z.excess<0?v.slack-z.delta*1000:0
  // Reference centerlines stay fixed at the unstretched pin and shoulder.
  path(c,[[x,205],[x,y+132]],C.grey,1.5,[8,7])
  path(c,[[bore+unit*v.slack,205],[bore+unit*v.slack,y+132]],C.grey,1.5,[8,7])
  eye(c,bore,y,v.slack*unit,U)
  span(c,bore,bore+unit*v.slack,211)
  label(c,value(v.slack,4)+' mm',(bore*2+unit*v.slack)/2,174,27,C.ink,'center','mono')
  path(c,[[U,y+63],[U,y+129]],C.ink,2.2,[6,6])
  label(c,'Slot enlarged',442,568,29,C.grey,'center','mono')
  const right=1023
  const data=[['Applied pull',digits((z.a+z.b)/1000,3)+' kN',C.ink],
    [z.engaged?'Tie B stretches':z.excess<0?'Gap left':'First contact',
      digits(z.engaged?1000*z.b/z.kB:gap,5)+' mm',C.warm],['Tie B',digits(z.b/1e3,3)+' kN',C.teal]]
  data.forEach(([name,text,color],i)=>{
    const top=200+i*147
    label(c,name,right,top,33,C.ink,'center','display')
    label(c,text,right,top+60,41,color,'center','mono')
  })
}

export const linkCuts:Record<string,Illustration>={
  stiffness(c,p,_rig,v){
    field(c)
    header(c,'Axial stiffness','Length, section and elastic modulus')
    const z=tiePair(v),x=133,X=714
    span(c,x,X,206)
    label(c,value(v.length)+' mm',423,175,29,C.ink,'center','mono')
    for(const [idx,[tag,area,modulus,k]] of ([['A',v.areaA,200,z.kA],['B',v.areaB,70,z.kB]] as const).entries()){
      const y=306+187*idx,r=2.52*Math.sqrt(area)
      const color=idx?C.teal:C.violet
      label(c,tag,67,y,39,color,'center','mono')
      hatch(c,[[x,y-r],[X,y-r],[X,y+r],[x,y+r]],C.ink,8,1.14)
      box(c,x+2,y-r*.88,X-x-5,r*1.21,C.paper)
      rule(c,x-7,X+5,y,C.grey,1.4)
      box(c,x-3,y-r-7,31,r*2+14,C.ink,4)
      box(c,x,y-r-5,25,r*2+10,face,3)
      box(c,X-43,y-r-7,32,r*2+14,C.ink,4)
      box(c,X-40,y-r-5,26,r*2+10,face,3)
      withState(c,()=>{
        c.translate(X-19,y)
        c.scale(.41,1)
        dot(c,0,0,r+1,C.ink)
        dot(c,0,0,r-2,color)
      })
      const q=smooth(p,idx*.13,.45+idx*.13)
      arrow(c,[X+2,y],[X+2+61*q,y],C.warm,'load',4,18)
      label(c,value(area)+' mm²',x+125,y+76,28,C.ink,'center','mono')
      label(c,value(modulus)+' GPa',X-128,y+76,28,C.ink,'center','mono')
      opacity(c,smooth(p,.42+idx*.18,.65+idx*.18),()=>{
        label(c,value(k/1e6)+' kN/mm',1010,y,44,color,'center','mono')
      })
    }
    label(c,'E × A / L',1010,200,32,C.ink,'center','mono')
  },
  seated(c,p,_rig,v){
    field(c)
    header(c,'The instant of contact','The gap closes before B takes load')
    closeup(c,v,tiePair(v,smooth(p,.01,.74)),4560)
  },
  increment(c,p,_rig,v){
    field(c)
    header(c,'Beyond contact','Both ties gain the same length')
    const stop=tiePair(v),t=mix(stop.threshold/(v.load*1000),1,smooth(p,.02,.81))
    const z=tiePair(v,t)
    const u=1000*z.b/z.kB
    const start=150,S=4230,contact=start+S*v.slack,end=contact+u*S
    for(const x of [start,contact])path(c,[[x,191],[x,477]],C.grey,1.6,[8,6])
    for(const [i,f] of [z.a,z.b].entries()){
      const y=i?393:256
      label(c,i?'B':'A',74,y,37,C.ink,'center','mono')
      const pts:Point[]=[[start,y-27],[contact,y-27],[contact,y+27],[start,y+27]]
      if(!i)hatch(c,pts,C.violet,9,1.12,'#ECEAF1')
      else path(c,[[start,y],[contact,y]],C.grey,2,[7,6])
      if(end>contact)hatch(c,[[contact,y-27],[end,y-27],[end,y+27],[contact,y+27]],C.teal,9,-1.12,'#DEEEE9')
      label(c,digits(f/1000,3)+' kN',987,y,43,C.ink,'center','mono')
    }
    upright(c,end,191,477,C.warm,3.7)
    stud(c,end,256)
    stud(c,end,393)
    if(end>contact)span(c,contact,end,478,C.teal)
    label(c,'First contact',254,517,27,C.violet,'center','mono')
    label(c,'Extra travel',601,517,27,C.teal,'center','mono')
    label(c,value(v.slack)+' mm',254,572,32,C.violet,'center','mono')
    label(c,digits(u,5)+' mm',601,572,32,C.teal,'center','mono')
    label(c,'Combined pull',987,517,31,C.ink,'center','display')
    label(c,digits((z.a+z.b)/1000,3)+' kN',987,572,35,C.warm,'center','mono')
  },
  longSlot(c,p,_rig,v){
    field(c)
    header(c,'Lengthen the slot','The pin can miss the shoulder')
    const state={...v,slack:mix(v.slack,.2,smooth(p,.08,.79))}
    closeup(c,state,tiePair(state),1820)
  }
}

function section(c:Pen,x:number,y:number,r:number,bore:number){
  dot(c,x,y,r+2,C.ink)
  dot(c,x,y,r,C.paper)
  withState(c,()=>{
    c.clip()
    for(let k=-2*r;k<=2*r;k+=10)path(c,[[x+k-r*.58,y+r],[x+k+r*.58,y-r]],C.grey,1.2)
  })
  if(bore>0){
    dot(c,x,y,bore+1.6,C.ink)
    dot(c,x,y,bore,C.paper)
  }
  path(c,[[x-r-17,y],[x+r+17,y]],C.grey,1.4,[12,6,2,6])
  path(c,[[x,y-r-16],[x,y+r+16]],C.grey,1.4,[12,6,2,6])
}

export const shaftCuts:Record<string,Illustration>={
  radius(c,p,_rig,v){
    field(c)
    header(c,'Circular shaft in elastic torsion','A longer radius sweeps a longer arc')
    const q=driveShaft(v,smooth(p,.01,.76)),theta=12*q.twist,x=330,y=379,R=175
    section(c,x,y,R,0)
    rule(c,x,x+R,y,C.ink,3.6)
    for(let i=1;i<=4;i++){
      const r=R*i/4
      if(theta>0){
        c.beginPath()
        c.arc(x,y,r,-theta,0)
        c.strokeStyle=C.paper
        c.lineWidth=7
        c.stroke()
        c.strokeStyle=C.warm
        c.lineWidth=3.4
        c.stroke()
      }
    }
    at(c,x,y,-theta,()=>{
      rule(c,0,R,0,C.action,5)
      for(let i=0;i<=4;i++)stud(c,R*i/4,0,C.warm,5.5)
    })
    label(c,'Rotation ×12',x,598,27,C.grey,'center','mono')
    const L=737,B=492,U=401
    path(c,[[L,238],[L,B],[L+U+12,B]],C.ink,2.5)
    label(c,'Shear  /  MPa',L,188,29,C.grey,'left','mono')
    for(let i=0;i<=4;i++){
      const u=i/4,at=L+U*u
      const v=230*q.stress*u/65e6
      if(i)arrow(c,[at,B],[at,B-v],C.violet,'internal',3.8,16)
      else stud(c,L,B,C.ink,5)
    }
    path(c,[[L,B],[L+U,B-230*q.stress/65e6]],C.violet,2.7)
    label(c,'0',L-19,B,28,C.ink,'right','mono')
    label(c,'Center',L,B+49,28,C.ink,'center','mono')
    label(c,'Rim',L+U,B+49,28,C.ink,'center','mono')
    label(c,digits(q.stress/1e6,2)+' MPa',L+U,B-230*q.stress/65e6-43,35,C.violet,'center','mono')
  },
  length(c,p,_rig,v){
    field(c)
    header(c,'A uniform shaft','Each length adds the same rotation')
    const L=145,R=1135,y=352,r=104
    const t=smooth(p,.02,.83),q=driveShaft(v),count=4
    const X=(z:number)=>mix(L,R,z)
    const point=(z:number,t:number):Point=>[X(z)-.51*r*Math.sin(z*q.twist*12*t),y-r*Math.cos(z*q.twist*12*t)]
    const lip=(x:number,fill:string)=>{
      withState(c,()=>{
        c.translate(x,y)
        c.scale(.51,1)
        dot(c,0,0,r+2,C.ink)
        dot(c,0,0,r,fill)
      })
    }
    lip(L,face)
    shape(c,[[L,y-r],[R,y-r],[R,y+r],[L,y+r]],C.paper)
    for(let i=0;i<23;i++){
      const z=Math.cos(i*Math.PI/22)*r
      if(i<8||i>18)rule(c,L,R,y+z,C.grey,1.25)
    }
    for(const d of [-1,1])rule(c,L,R,y+r*d,C.ink,2.7)
    for(let i=0;i<count;i++){
      const x=X(i/count)
      withState(c,()=>{
        c.translate(x,y)
        c.scale(.51,1)
        c.beginPath()
        c.arc(0,0,r,Math.PI/2,3*Math.PI/2)
        c.lineWidth=2.7
        c.strokeStyle=C.ink
        c.stroke()
      })
      span(c,X(i/count),X((i+1)/count),506)
      label(c,'0.25 m',X((i+.5)/count),548,29,C.ink,'center','mono')
    }
    lip(R,C.paper)
    upright(c,R,y-r,y,C.grey,2.1)
    path(c,[[R,y],point(1,t)],C.warm,3.7)
    path(c,Array.from({length:81},(_,i)=>point(i/80,t)),C.action,5)
    for(let i=0;i<=count;i++){
      const a=i/count,u=X(a)
      stud(c,...point(a,t),C.warm,6)
      label(c,digits(q.degrees*a*t,2)+'°',u,203,31,C.ink,'center','mono')
    }
    label(c,'Rotation ×12   ·   Diameter enlarged',640,601,26,C.grey,'center','mono')
  },
  area(c,p,_rig,v){
    field(c)
    header(c,'Same length and material','Keep the area as the bore grows')
    const bore=v.outer*v.bore*.01
    const original=Math.sqrt(v.outer**2-bore**2)
    const hole=bore*smooth(p,.05,.8)
    const outer=Math.sqrt(original**2+hole**2)
    const d=driveShaft({...v,outer,bore:100*hole/outer})
    const center=302,y=360
    section(c,center,y,outer*6.8,hole*6.8)
    opacity(c,smooth(p,.12,.33),()=>{
      c.beginPath()
      c.arc(center,y,original*6.8,0,circle)
      c.setLineDash([10,8])
      c.strokeStyle=C.warm
      c.lineWidth=3
      c.stroke()
      c.setLineDash([])
    })
    span(c,center-outer*6.8,center+outer*6.8,550)
    label(c,'D = '+digits(outer,2)+' mm',center,595,30,C.ink,'center','mono')
    const x=887
    label(c,'Section area',x,197,38,C.ink,'center','display')
    label(c,'π/4 × (D² − d²)',x,262,36,C.ink,'center','mono')
    label(c,'= 100π mm²',x,328,44,C.violet,'center','mono')
    label(c,'Mass  '+digits(d.mass,3)+' kg',x,418,34,C.ink,'center','mono')
    label(c,'d = '+digits(hole,2)+' mm',x,509,37,C.warm,'center','mono')
    opacity(c,smooth(p,.78,.94),()=>{
      label(c,value(v.bore)+'% of the outside diameter',x,568,27,C.ink,'center','mono')
    })
  },
  index(c,p,_rig,v){
    field(c)
    header(c,'At the coupling','Open the bore one more step')
    const u=mix(v.bore,65,smooth(p,.04,.83))
    const q=driveShaft({...v,bore:u})
    section(c,272,363,166,166*u/100)
    dot(c,272,363,86,C.paper)
    label(c,'Bore',272,344,32,C.ink,'center','display')
    label(c,digits(u,1)+' %',272,397,35,C.ink,'center','mono')
    const X=(a:number)=>599+(a-1.9)*2760
    const y=414
    tape(c,X(1.9),X(2.1),y,4,i=>digits(1.9+.05*i,2))
    const x=X(q.degrees),lim=X(2)
    indexTab(c,x,y)
    upright(c,lim,y+99,y+127,C.teal,3)
    label(c,'2° limit',lim,575,30,C.teal,'center','mono')
    label(c,'Angular lag',880,222,43,C.ink,'center','display')
    label(c,digits(q.degrees,4)+'°',880,297,51,q.degrees>2?C.warm:C.ink,'center','mono')
  }
}
