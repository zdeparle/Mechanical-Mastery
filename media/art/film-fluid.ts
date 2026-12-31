import { accent, gold, ink, mint, muted, paper, part, type Plate, tau, wash } from '../../src/rigs/plate'
import { coolant, depthProbe, flowSplit, pipeLeg } from '../../src/rigs/fluids'
import { gravity } from '../../src/rigs/physics'
import type { Point, Values } from '../../src/rigs/types'
import type { Illustration } from '../storyboard'
import { mix, opacity, phase, smooth, value } from './pen'
import { sheet } from './film-bench'

const water='#DCE9E3',liquid='#ACD1C5'
const pressure=(pa:number)=>value(pa*.001,2)+' kPa'
const rate=(m3s:number)=>value(m3s*60000,2)+' L/min'

/** The dial is calibrated in the physical quantity shown below it.
 * Its thin dashed hand is a witness to the original setting.
 */
function dial(p:Plate,x:number,y:number,v:number,start:number,max:number,unit:string){
  const rotate=(q:number)=>tau*(-.61+.72*q/max)
  p.at(x,y,0,()=>{
    p.circle(0,0,155,wash,ink,3.8)
    p.circle(0,0,147,paper,ink,1.7)
    p.circle(0,0,137,paper,ink,4.6)
    for(let i=0;i<=50;i++){
      const q=max*i/50
      p.at(0,0,rotate(q),()=>p.line(i%10?i%5?122:115:107,0,130,0,ink,i%10?1.3:3))
      if(!(i%10))p.value(value(q,1),82*Math.cos(rotate(q)),82*Math.sin(rotate(q)),ink,25)
    }
    p.value(unit,0,93,muted,26)
    p.at(0,0,rotate(start),()=>p.ghost([[0,0],[129,0]]))
    p.at(0,0,rotate(v),()=>p.face([[-24,-6],[8,-5],[125,0],[8,5],[-24,6]],part,0,0,1.4,accent))
    p.circle(0,0,14,paper,ink,2)
    p.bolt(0,0,8)
  })
}

function shell(p:Plate,left:number,right:number,top:number,bottom:number){
  p.face([[left-16,top],[left,top],[left,bottom],[right,bottom],[right,top],[right+16,top],[right+16,bottom+16],[left-16,bottom+16]],wash,6,-1,2.4)
  for(const u of [left-8,right+8])p.box(u-17,top-9,34,9,paper,ink,1,2)
}
function port(p:Plate,x:number,y:number){
  p.box(x-12,y-12,63,24,paper,ink,0,2)
  p.box(x+22,y-18,14,36,wash,ink,1,2.3)
  p.line(x-12,y,x+48,y,ink,3)
  p.circle(x+51,y,9,part,ink,2)
}

/** The opener's first live shot establishes a stationary tap. The next
 * shot begins exactly with the line about adding air. The witness value
 * and the pressure after the change are both held at the same depth.
 */
function underLid(p:Plate,v:Values,cover:number,lift:number){
  const old=depthProbe(v),z=depthProbe({...v,cover})
  const x=213,X=572,h=334,Y=h+v.depth*82
  p.box(x,h,X-x,548-h,water)
  shell(p,x,X,232,548)
  p.line(x,h,X,h,mint,3.4)
  p.line(x-86,h,x,h,muted,1.6,[7,5])
  p.line(x-86,Y,X,Y,muted,1.6,[7,5])
  p.dim(x-55,h,x-55,Y,'')
  p.value(value(v.depth)+' m',70,(h+Y)/2,ink,29,'left')
  port(p,X,Y)
  const y=207-lift
  p.box(x-24,y,X-x+48,16,wash,ink,1,2.5)
  for(const u of [x-8,X+8])p.bolt(u,y+8,6)
  p.box(368,y-29,47,29,paper,ink,1,2)
  p.box(361,y-29,61,8,wash,ink,1,2)
  if(cover>0)for(const u of [249,331,413,495])p.arrow(u,330-cover*4.1,u,330,'load',3.5)
  p.value(pressure(cover*1000)+' above room',392,258,ink,27)
  p.path([[X+62,Y],[717,Y],[780,415]],muted,2.2)
  dial(p,936,355,z.gauge/1000,old.gauge/1000,40,'kPa')
  p.value(pressure(z.gauge)+' gauge',936,581,accent,38)
}

export const depthCuts:Record<string,Illustration>={
  lid(c,t,_rig,v){
    const p=sheet(c,'One fixed tap','Seal the lid and raise the surface pressure')
    underLid(p,v,10*smooth(t,.39,.97),18*(1-smooth(t,.03,.34)))
  },
  witness(c,t,_rig,v){
    const p=sheet(c,'One fixed tap','The water surface stays at the same mark')
    underLid(p,v,10,0)
    const length=126*smooth(t,.04,.53)
    p.line(559,334,559+length,334,mint,3)
    opacity(c,smooth(t,.47,.69),()=>p.circle(685,334,8,paper,mint,3))
  },
  subtract(c,t,_rig,v){
    const p=sheet(c,'Differential measurement','Read above and below the water')
    const z=depthProbe(v)
    const l=118,r=523,top=336
    p.box(l,top,r-l,188,water)
    shell(p,l,r,236,524)
    p.box(l-24,210,r-l+48,17,wash,ink,0,2)
    p.line(l,top,r,top,mint,3.5)
    p.text('Gas',320,277,ink,33)
    p.text('Water',320,424,mint,33)
    port(p,r,487)
    p.value(pressure(z.gauge),830,249,ink,40,'left')
    p.path([[r+58,487],[640,487],[733,249],[794,249]],muted,2)
    opacity(c,smooth(t,.05,.34),()=>{
      port(p,r,271)
      p.path([[r+58,271],[648,271],[730,354],[793,354]],paper,10)
      p.path([[r+58,271],[648,271],[730,354],[793,354]],muted,2)
      p.value('− '+pressure(v.cover*1000),829,354,ink,40,'left')
    })
    opacity(c,smooth(t,.47,.73),()=>{
      p.line(810,413,1138,413,ink,3)
      p.value(pressure(z.column),830,475,mint,41,'left')
    })
    p.text('Subtract the gas reading to isolate the liquid column.',640,597,muted,29)
  },
  layers(c,t,_rig,v){
    const p=sheet(c,'Two uniform layers','One pressure difference can fit several depths')
    const d0=v.density,d1=1000,head=depthProbe(v).column
    const h1=1.2*smooth(t,.05,.84),h0=(head/gravity-d1*h1)/d0
    const Y=(h:number)=>499-123*h
    const l=220,r=635,h=h0+h1
    p.box(l,Y(h),r-l,h0*123,water)
    p.box(l,Y(h1),r-l,h1*123+50,liquid)
    shell(p,l,r,215,549)
    p.line(l,Y(h),r,Y(h),mint,3)
    if(h1>0)p.line(l,Y(h1),r,Y(h1),ink,1.8)
    p.line(151,Y(h),l,Y(h),muted,1.6,[8,6])
    p.line(151,Y(0),r,Y(0),muted,1.6,[8,6])
    p.dim(172,Y(h),172,Y(0),'',ink)
    p.value(value(h,2)+' m',91,(Y(h)+Y(0))/2,ink,31)
    p.value(d0+' kg/m³',429,(Y(h)+Y(h1))/2,mint,30)
    if(h1>.29)p.value(d1+' kg/m³',429,(Y(0)+Y(h1))/2,ink,30)
    port(p,r,Y(0))
    p.text('Top layer',774,203,muted,27,'left')
    p.value(value((head-Math.round(d1*gravity*h1))/1000,3)+' kPa',774,251,mint,37,'left')
    p.text('Bottom layer',774,333,muted,27,'left')
    p.value(value(Math.round(d1*gravity*h1)/1000,3)+' kPa',774,381,ink,37,'left')
    p.line(774,438,1126,438,ink,2)
    p.value(value(head/1000,3)+' kPa',774,502,accent,44,'left')
  }
}

function collector(p:Plate,x:number,bore:number,ml:number){
  const y=539,h=ml*1.64,r=1.55*bore
  p.box(x-148,y-h,296,h,water)
  p.line(x-148,y-h,x+148,y-h,mint,3)
  shell(p,x-148,x+148,y-191,y)
  for(let i=0;i<=10;i++){
    const Y=y-i*16.4
    p.line(x+148,Y,x+148-(i%5?20:38),Y,muted,i%5?1.5:2.5)
  }
  for(const s of [-1,1]){
    const u=x+s*r
    p.face([[u,200],[u+s*11,200],[u+s*11,283],[u,283]],wash,5,-1.12)
  }
  p.box(x-r,200,2*r,83,water)
  p.box(x-r-18,213,2*r+36,16,wash,ink,1,2)
  p.line(x-r-14,221,x+r+14,221,ink,1.5)
  p.arrow(x,291,x,336,'reaction',4.3)
  p.value('Ø'+value(bore)+' mm',x+67,269,ink,28,'left')
  p.value(value(ml,1)+' mL',x-15,452,ink,35)
}

export const hoseCuts:Record<string,Illustration>={
  buckets(c,t,_rig,v){
    const p=sheet(c,'Two identical collectors','Catch one second of the flow')
    const q=flowSplit(v),s=phase(t,.05,.80)
    collector(p,314,v.boreA,s*q.A*1e6)
    collector(p,963,v.boreB,s*q.B*1e6)
    p.text('A',237,251,accent,38)
    p.text('B',888,251,mint,38)
    p.value(value(s,2)+' s',640,441,ink,31)
    p.value(rate(q.A),314,596,ink,34)
    p.value(rate(q.B),963,596,ink,34)
  },
  junction(c,t,_rig,v){
    const p=sheet(c,'Continuity','All the incoming water leaves through A or B')
    const z=flowSplit(v)
    const x=530,y=371
    const runs:Point[][]=[[[117,y],[x,y]],[[x,y],[x,256],[853,256]],[[x,y],[x,485],[853,485]]]
    for(const [material,add] of [[ink,16],[paper,11],[water,0]] as const)
      for(const [i,piece] of runs.entries())p.path(piece,material,(i?33:66)+add)
    p.path([[424,182],[677,182],[677,555],[424,555],[424,182]],gold,2.5,undefined,[13,7])
    p.arrow(130,y,338,y,'reaction',5)
    for(const h of [256,485])p.arrow(684,h,821,h,'reaction',5)
    for(let i=0;i<8;i++){
      const u=(i/8+t*1.6)%1,s=i%2?-1:1
      // A marker identifies a parcel's route only. The indicator pulse
      // does not purport to resolve the junction velocity field.
      if(u<.5)p.circle(mix(113,x,2*u),y+17*s,8,part)
      else if(u<.65)p.circle(x,y+s*mix(17,114,(u-.5)/.15),8,part)
      else p.circle(mix(x,850,(u-.65)/.35),y+114*s,8,part)
    }
    p.value(rate(z.supply),78,289,ink,35,'left')
    p.value('A   '+rate(z.A),925,256,ink,33,'left')
    p.value('B   '+rate(z.B),925,485,ink,33,'left')
    opacity(c,smooth(t,.4,.78),()=>p.value(rate(z.supply)+'   =   '+z.mass.toFixed(2)+' kg/s for water',640,600,ink,32))
  },
  area(c,t,_rig,v){
    const p=sheet(c,'One second in the hose','Double the bore at the same volume flow')
    const D=mix(v.boreA,v.boreB,smooth(t,.03,.51))
    const a=flowSplit({...v,boreA:D}),b=flowSplit(v)
    const bore=(x:number,y:number,d:number,length:number,key:string)=>{
      const r=d*3.9
      p.value(key,75,y,ink,36)
      p.circle(x,y,r+7,wash,ink,2.5)
      p.circle(x,y,r,water,mint,2)
      p.line(x-r,y,x+r,y,ink,1.9)
      p.value(value(d,1)+' mm',x,y+96,ink,27)
      const w=length*384
      p.box(353,y-r,w,2*r,water,mint,1,2.4)
      p.line(353+w,y-r,353+w,y+r,part,4.5)
      p.arrow(360,y,346+w,y,'reaction',4)
      p.value(value(length,3)+' m',359,y+96,accent,29,'left')
    }
    bore(197,249,v.boreA,b.a,'A')
    bore(197,478,D,a.a,'B')
    opacity(c,smooth(t,.20,.32),()=>{
      p.value('B / A',988,406,muted,27)
      p.value('Area  '+value((D/v.boreA)**2)+'×',988,466,ink,32)
      p.value('Length  '+value(a.a/b.a,3)+'×',988,533,ink,32)
    })
  },
  fifths(c,t,_rig,v){
    const p=sheet(c,'Equal mean speeds','Divide the supply into five parts')
    const q=flowSplit(v),rise=smooth(t,.2,.56),shift=smooth(t,.45,.8)
    for(let i=0;i<5;i++){
      const a=i===0,y=mix(306,a?233:408,rise),x=mix(118+210*i,a?404:175+205*(i-1),shift)
      p.box(x,y,188,99,a?warmBlock:water,ink,0,2.4)
      p.value(value(q.supply*60000/5),x+94,y+50,a?accent:mint,41)
    }
    opacity(c,smooth(t,.74,.95),()=>{
      p.value('A',112,282,accent,34)
      p.value('B',112,457,mint,34)
      p.value(rate(q.A),1006,282,ink,32,'left')
      p.value(rate(q.B),1006,457,ink,32,'left')
    })
    p.value('Each part carries '+rate(q.supply/5)+'.',646,589,muted,31)
  }
}
const warmBlock='#F9C1A7'

/** A wall enlargement conveys scale separation. The input roughness is
 * an equivalent sand-grain height, not a measured peak-to-valley depth.
 */
function wallSlice(p:Plate){
  const rough:Point[]=[]
  for(let i=0;i<=55;i++)rough.push([745+8*i,251-10*Math.sin(i*1.3)-5*Math.sin(i*2.7)-7*Math.cos(i*3.8)])
  p.box(745,227,440,81,water)
  p.face([[745,181],...rough,[1185,181]],wash,7,-.96,2.2)
  p.path([[745,181],[745,308],[1185,308],[1185,181]],ink,2.4)
  p.line(778,284,1145,284,mint,1.7,[14,9])
  p.arrow(946,284,1079,284,'reaction',3.6)
}

export const pipeCuts:Record<string,Illustration>={
  surfaces(c,t,_rig,v){
    const p=sheet(c,'Vented tanks','Start and finish at the water surfaces')
    const left=320,right=959,y1=444,y2=y1-93*v.lift,u=smooth(t,.23,.53)
    for(const [i,x] of [left,right].entries()){
      const h=i?y2:y1,y=h+109
      p.box(x-178,h,356,y-h,water)
      shell(p,x-178,x+178,h-42,y)
      p.line(x-178,h,x+178,h,mint,3.9)
      p.face([[x-14,h-24],[x+14,h-24],[x,h]],paper,0,0,2.4)
      for(let a=0;a<3;a++)p.line(x-20+5*a,h+6+5*a,x+20-5*a,h+6+5*a,mint,1.8)
      p.value('Station '+(i+1),x,h+66,ink,31)
      opacity(c,u,()=>{
        p.text('Room pressure',x,h-73,muted,31)
        for(const j of [-1,1])p.arrow(x+79*j,h-44,x+79*j,h-6,'load',3.4)
      })
    }
    p.line(left+178,y1,right-179,y1,muted,1.6,[9,6])
    p.line(left+178,y2,right-179,y2,muted,1.6,[9,6])
    p.dim(636,y2,636,y1,value(v.lift)+' m')
    opacity(c,smooth(t,.46,.69),()=>{
      p.value('Δp = 0',319,231,accent,36)
    })
    opacity(c,smooth(t,.68,.90),()=>{
      p.text('Neglect both surface speeds.',962,481,muted,29)
    })
  },
  wall(c,t,_rig,v){
    const p=sheet(c,'Turbulent flow','Velocity, bore and the pipe wall')
    const z=pipeLeg(v),d=v.bore*1e-3
    p.box(90,256,494,114,water)
    for(const y of [228,370])p.face([[90,y],[584,y],[584,y+28],[90,y+28]],wash,6,-.95,2.3)
    p.line(90,256,90,370,ink,1.8)
    p.line(584,256,584,370,ink,1.8)
    p.dim(133,256,133,370,'')
    p.value(value(v.bore)+' mm',176,313,ink,30,'left')
    p.arrow(358,313,548,313,'reaction',5.6)
    p.value(value(z.V,3)+' m/s',431,441,mint,29)
    const circles=smooth(t,.19,.4)
    opacity(c,circles,()=>{
      p.circle(509,251,35,'#FAF7EF33',accent,2.8)
      p.line(524,219,745,181,accent,2)
      p.line(524,283,745,308,accent,2)
      wallSlice(p)
      p.text('Enlarged wall profile',965,349,muted,28)
    })
    p.value('Re = V D / ν',84,492,ink,30,'left')
    opacity(c,smooth(t,.07,.22),()=>p.value('= '+Math.round(z.reynolds).toLocaleString('en-US'),134,550,accent,37,'left'))
    opacity(c,smooth(t,.35,.62),()=>{
      p.value('ε = '+v.roughness+' µm',541,492,ink,30)
      p.value('ε/D = '+value(v.roughness*1e-6/d,6),541,550,mint,33)
    })
    opacity(c,smooth(t,.62,.80),()=>{
      p.text('Darcy factor',969,492,ink,30)
      p.value('f = '+value(z.f!,4),969,550,accent,36)
    })
    opacity(c,smooth(t,.83,.98),()=>p.value('ΣK = '+v.fittings,967,418,ink,29))
  },
  losses(c,t,_rig,v){
    const p=sheet(c,'Energy per unit weight','Count the losses and the lift separately')
    const z=pipeLeg(v),hv=z.V**2/(2*gravity)
    p.value('V² / (2g) = '+value(hv,4)+' m',89,198,ink,35,'left')
    p.value('L / D = '+value(v.length*1000/v.bore),1187,198,ink,32,'right')
    p.line(86,246,1191,246,ink,2.2)
    p.line(525,274,525,593,ink,2.2)
    const item=(i:number,text:string,coef:string,head:number,color:string)=>{
      const u=smooth(t,[0,.30,.62][i],[.31,.58,.84][i]),y=311+i*111
      opacity(c,Math.min(1,u*4),()=>{
        p.text(text,87,y,ink,33,'left')
        p.value(coef,489,y,muted,31,'right')
        const w=216*u*head
        p.box(526,y-26,w,52,color,ink,0,2.3)
        if(i===2&&w>4)p.hatch([[526,y-26],[526+w,y-26],[526+w,y+26],[526,y+26]],8,-.92,muted,1.5)
        opacity(c,u,()=>p.value(value(head,2)+' m',1186,y,ink,35,'right'))
      })
    }
    item(0,'Straight pipe','× f L/D',z.major,warmBlock)
    item(1,'Fittings','× '+v.fittings,z.minor,water)
    item(2,'Elevation','Δz',v.lift,wash)
  },
  power(c,t,_rig,v){
    const p=sheet(c,'Hydraulic power','How much work reaches the water?')
    const z=pipeLeg(v),force=1000*gravity*z.Q,u=smooth(t,.17,.62)
    // Work in one second is the area of a weight–equivalent-height
    // rectangle. Its height measures pump head, not the tank spacing.
    const left=309,bottom=516,w=force*191,h=z.head*62
    p.box(left,bottom-h,w*u,h,water)
    p.path([[left,bottom],[left,bottom-h],[left+w,bottom-h],[left+w,bottom],[left,bottom]],ink,2.9)
    p.line(left+w*u,bottom,left+w*u,bottom-h,part,4.4)
    p.dim(left-45,bottom-h,left-45,bottom,'')
    p.text('Pump head',142,bottom-h/2-26,muted,29)
    p.value(value(z.head,2)+' m',142,bottom-h/2+28,ink,35)
    p.dim(left,bottom+34,left+w,bottom+34,'')
    opacity(c,u,()=>{
      p.value(value(force,3)+' N in one second',left+w/2,595,ink,31)
      p.value(value(z.Q*1e6)+' mL',923,238,ink,39)
      p.text('per second',923,290,muted,29)
    })
    opacity(c,smooth(t,.58,.83),()=>{
      p.value(value(z.power,2)+' J',left+w/2,bottom-h/2,mint,45)
      p.line(791,343,1060,343,ink,2)
      p.value('P = ρgQH',923,407,ink,35)
      p.value(value(z.power,2)+' W',923,477,accent,46)
    })
  }
}


/** The valve shows the two states of the bypass. Intermediate frames
 * interpolate the specified conductance, without claiming a calibrated
 * valve stroke. Only the upstream meter is visible before the prediction.
 */
function opening(p:Plate,v:Values,u:number,watch:number){
  const z=coolant({...v,bypass:100*u}),before=coolant(v),x=359,y=417
  const closed=before.flow*60000,current=z.flow*60000
  p.at(x,y,0,()=>{
    // Pipe, body and bonnet section
    p.box(-256,-45,512,90,water)
    p.box(-49,-118,98,169,water)
    for(const side of [-1,1])p.at(0,0,0,()=>{
      p.c.scale(side,1)
      p.face([[31,-123],[79,-123],[79,-75],[92,-67],[256,-67],[256,-45],[42,-45],[42,-105],[31,-105]],wash,6,-.92,2.4)
      p.face([[42,45],[256,45],[256,67],[82,67],[65,84],[42,84]],wash,6,-.92,2.4)
      p.face([[112,-67],[112,-86],[142,-86],[142,-67]],paper,0,0,2.4)
      p.face([[112,67],[112,86],[142,86],[142,67]],paper,0,0,2.4)
      for(const s of [-1,1]){
        p.box(104,77*s-4,45,8,wash,ink,0,2)
        p.box(97,77*s-6,10,12,paper,ink,0,2)
        p.box(149,77*s-6,12,12,paper,ink,0,2)
      }
      p.face([[13,-158],[46,-158],[46,-138],[86,-138],[86,-123],[31,-123],[31,-105],[13,-105]],paper,7,.92,2.1)
      p.bolt(62,-132,7)
      p.box(30,-60,13,15,p.graphite(30,0,13,true),ink,0,2)
      p.box(30,45,13,15,p.graphite(30,0,13,true),ink,0,2)
    })
    p.face([[-42,45],[42,45],[42,84],[-42,84]],wash,6,-.92,2.4)
    const yy=-91*u
    p.box(-11,-174,22,164+yy,p.steel(-11,0,22,true),ink,0,2)
    for(let k=0;k<11;k++){
      const Y=-110-(k*5+u*15)%47
      p.line(-10,Y+2,10,Y-2,muted,1.2)
    }
    p.face([[-29,1+yy],[-18,-13+yy],[18,-13+yy],[29,1+yy],[29,45+yy],[-29,45+yy]],p.steel(-29,0,58,true),5,1,2.2)
    p.box(-89,-198,178,18,p.brass(0,-198,18),ink,7,2.4)
    p.box(-22,-206,44,34,wash,ink,4,2.2)
    p.bolt(0,-190,9,u*5.4)
    for(const a of [-1,1]){
      const f=a*68*Math.cos(u*2*tau)
      if(Math.abs(f)>28)p.line(f,-196,f,-182,ink,2)
    }
    // A path cue indicates connection, with no quantitative velocity.
    if(u>.18)p.alpha(smooth(u,.18,.56),()=>{
      p.arrow(-218,45+yy/2,214,45+yy/2,'reaction',4.5)
    })
  })
  p.text('Bypass conductance',x,550,muted,28)
  p.value(value(u*100,0)+'%',x,591,ink,35)
  dial(p,931,347,current,closed,20,'L/min')
  p.text('Meter upstream of the split',931,543,muted,28)
  p.value(rate(z.flow),931,590,accent,39)
  if(watch>0){
    const start=tau*(-.61+.72*closed/20),end=tau*(-.61+.72*current/20)
    p.arc(931,347,166,start,mix(start,end,watch),part,6.2)
    p.alpha(watch,()=>{
      p.line(556,207,605,207,muted,2,[10,6])
      p.text('Before',624,207,muted,27,'left')
      p.value(rate(before.flow),638,252,ink,28)
    })
  }
}

function branchPath(p:Plate,x:number,y:number){
  p.box(x-121,y-38,242,76,wash,ink,5,3)
  p.box(x-112,y-30,224,60,water,ink,2,2)
  for(let i=-9;i<=9;i++){
    const u=x+i*11
    p.line(u-3,y-30,u+3,y+30,muted,1.4)
  }
  for(const s of [-1,1])p.box(x+128*s-6,y-23,12,46,paper,ink,0,2)
}

export const loopCuts:Record<string,Illustration>={
  opening(c,t,_rig,v){
    const p=sheet(c,'Pump at rated speed','Open a third path back to the pump')
    opening(p,v,smooth(t,.09,.98),0)
  },
  meter(c,t,_rig,v){
    const p=sheet(c,'Pump at rated speed','Whose flow does this meter measure?')
    opening(p,v,1,smooth(t,.06,.44))
  },
  drops(c,t,_rig,v){
    const p=sheet(c,'Parallel cooling paths','Two coolers share the same head drop')
    const z=coolant(v),x=158,X=657,y=365
    const paths:Point[][]=[[[77,y],[x,y]],[[X,y],[744,y]]]
    for(const h of [264,471])paths.push([[x,y],[x,h],[X,h],[X,y]])
    for(const [paint,width] of [[ink,28],[paper,23],[water,14]] as const)
      for(const run of paths)p.path(run,paint,width)
    for(const u of [x,X])p.circle(u,y,16,paper,ink,2.9)
    p.dim(x,188,X,188,value(z.splitHead)+' m of head',mint)
    for(const u of [x,X])p.line(u,198,u,238,muted,1.7,[8,5])
    for(const [i,h] of [264,471].entries()){
      branchPath(p,407,h)
      const color=i?mint:accent,k=i?v.lossB:v.lossA
      p.value(i?'B':'A',407,h+70,color,32)
      p.arrow(555,h,622,h,'reaction',4)
      const a=smooth(t,i?.23:.01,i?.45:.22)
      for(const u of [x,X])p.alpha(a,()=>p.circle(u,y,8,part))
      opacity(c,a,()=>{
        p.value('ΔH = '+value(k)+' Q²',806,h,ink,35,'left')
        p.text('Flow in '+(i?'B':'A')+' in L/min',806,h+53,color,27,'left')
      })
    }
    opacity(c,smooth(t,.55,.84),()=>{
      p.line(810,361,1175,361,ink,1.8)
      p.value(value(v.lossB)+' / '+value(v.lossA)+' = '+value(v.lossB/v.lossA),806,404,ink,33,'left')
    })
    p.text('The resistance coefficients use meters of head and liters per minute.',640,597,muted,27)
  },
  crossing(c,t,_rig,v){
    const p=sheet(c,'Operating point','The system curve falls as the bypass opens')
    const u=smooth(t,.04,.57),old=coolant({...v,bypass:0}),z=coolant({...v,bypass:u*v.bypass})
    const x=(q:number)=>113+q*60000*32.6,y=(h:number)=>540-27*h
    for(let i=0;i<=12;i+=4){
      p.line(x(0),y(i),x(20/60000),y(i),i?wash:ink,2)
      p.value(String(i),84,y(i),ink,25,'right')
    }
    for(let i=0;i<=20;i+=5){
      p.line(x(i/60000),y(0),x(i/60000),y(12),i?wash:ink,2)
      p.value(String(i),x(i/60000),y(0)+30,ink,25)
    }
    const pts=(q:number,H:(n:number)=>number)=>Array.from({length:102},(_,i):Point=>{
      const flow=i*q/101
      return [x(flow),y(H(flow))]
    })
    const system=(k:number)=>pts(Math.sqrt(12/k),q=>k*q*q)
    p.ghost(system(old.system))
    p.path(pts(Math.sqrt(z.shutoff/z.fall),q=>z.shutoff-z.fall*q*q),accent,5)
    p.path(system(z.system),mint,5,undefined,[16,8])
    p.value('H (m)',74,172,muted,24,'left')
    p.line(287,172,355,172,accent,5)
    p.text('Pump',368,172,accent,28,'left')
    p.line(519,172,585,172,mint,5,[17,7])
    p.text('System',598,172,mint,28,'left')
    p.path([[x(z.flow),y(0)],[x(z.flow),y(z.head)],[x(0),y(z.head)]],ink,1.8,undefined,[7,6])
    p.circle(x(old.flow),y(old.head),10,paper,muted,2.1)
    p.circle(x(z.flow),y(z.head),10,part,ink,2.6)
    p.value(rate(z.flow),441,605,ink,30)
    p.text('Pump head',1021,182,muted,29)
    p.value(value(z.head)+' m',1021,233,ink,38)
    const h=(q:number)=>551-29*q
    p.box(898,h(z.head),94,h(z.commonHead)-h(z.head),water,ink,0,2)
    p.box(898,h(z.commonHead),94,h(0)-h(z.commonHead),warmBlock,ink,0,2)
    for(const [label,n,level,col] of [
      ['Branches',z.splitHead,z.commonHead+z.splitHead/2,mint],
      ['Common',z.commonHead,z.commonHead/2,accent]
    ] as const){
      p.text(label,1027,h(level)-18,muted,27,'left')
      p.value(value(n)+' m',1027,h(level)+18,col,31,'left')
    }
    p.value('Bypass '+value(v.bypass*u,0)+'%',1021,605,ink,27)
  },
  account(c,t,_rig,v){
    const p=sheet(c,'Flow balance','Account for every liter at the pump')
    const z=coolant(v),k=15.6*60000,start=379-z.flow*k/2
    let top=start
    const branches=[
      ['Cooler A',z.A,230,water,mint,0],
      ['Cooler B',z.B,379,wash,ink,0],
      ['Bypass',z.diverted,530,warmBlock,accent,.29]
    ] as const
    for(const [name,q,y,fill,col,at] of branches){
      const height=q*k,center=top+height/2
      const Y=(a:number)=>mix(center,y,smooth(a,.32,.90))
      const points=(offset:number)=>Array.from({length:78},(_,i):Point=>[84+i*9,Y(i/77)+offset])
      opacity(c,smooth(t,at,at+.18),()=>{
        p.face([...points(-height/2),...points(height/2).reverse()],fill,0,0,2.4)
        p.text(name,848,y-23,col,30,'left')
        p.value(rate(q),848,y+22,ink,35,'left')
        const a=(t*1.44+.11)%1
        p.circle(84+693*a,Y(a),7,col,paper,1.5)
        p.arrow(724,y,769,y,'reaction',3.6)
      })
      top+=height
    }
    opacity(c,smooth(t,.59,.89),()=>{
      p.dim(65,start,65,top,'')
      p.text('Upstream meter',85,205,muted,29,'left')
      p.value(rate(z.flow),85,252,ink,34,'left')
    })
  }
}

