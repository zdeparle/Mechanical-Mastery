import {stage} from '../../src/rigs/statics'
import type {Illustration} from '../storyboard'
import {section} from './engravedSection'
import {extent,pinEnd,trackLight,trackStock,turning} from './fixtureNotes'
import {
  arrow,colors as C,dot,field,header,label,mix,opacity,path,
  shape,smooth,value,type Pen,type Point
} from './pen'

/** Orthographic elevation, four equal braced bays. All distances are in the
 * same drawing scale. The ground contact idealizations lie on the post axes. */
function deck(c:Pen,A:number,y:number,m:number,height:number,position:number){
  const B=A+4*m,top=y-height*m
  path(c,[[A-55,y],[B+55,y]],C.ink,2.5)
  for(let x=A-43;x<=B+55;x+=17)path(c,[[x,y],[x-10,y+11]],C.grey,1.5)
  for(const x of [A,B]){
    section(c,[[x-37,y-18],[x+37,y-18],[x+37,y],[x-37,y]],'#d7d6ce',9,1,C.grey,C.ink,2)
  }
  const lo=y-24,hi=top+15
  const brace=(a:Point,b:Point,w:number)=>{
    path(c,[a,b],C.ink,w+3.7)
    path(c,[a,b],'#e6e3d7',w)
  }
  for(let k=0;k<4;k++){
    const x=A+k*m
    brace([x,lo],[x+m,hi],7)
    brace([x+m,lo],[x,hi],7)
  }
  brace([A-11,lo],[B+11,lo],10)
  for(let k=0;k<=4;k++){
    const x=A+k*m
    brace([x,lo],[x,hi],11)
    for(const d of [lo,hi])pinEnd(c,x,d,7.5)
  }
  trackStock(c,A-35,B+35,top)
  trackLight(c,A+m*position,top-14,.82)
}

function pushHeight(c:Pen,x:number,y:number,m:number,h:number,push:string){
  const top=y-m*h
  arrow(c,[x,top],[x+125,top],C.warm,'load',5.5,22)
  if(push)label(c,push,x+55,top-39,33,C.warm,'center','mono')
  arrow(c,[x+24,top+6],[x+24,y],C.ink,'dimension',2.6,16)
  path(c,[[x+13,y],[x+115,y]],C.grey,1.8)
  label(c,value(h,1)+' m',x+41,(top+y)/2,29,C.ink,'left','mono')
}

export const stageLayout:Illustration=(c,p,_,v)=>{
  field(c)
  header(c,'Side elevation   /   feet on a level floor','A push on the deck')
  const A=238,y=509,m=120
  deck(c,A,y,m,v.height,v.position)
  extent(c,A,A+m*4,599,4)
  for(const x of [A,A+4*m])path(c,[[x,y+18],[x,578]],C.grey,1.6)
  label(c,'Frame',829,217,32,C.ink)
  label(c,'200 N',1215,217,36,C.ink,'right','mono')
  const x=A+2*m
  path(c,[[x,324],[x,432]],C.paper,15)
  arrow(c,[x,324],[x,432],C.warm,'load',5,22)
  opacity(c,smooth(p,.18,.28),()=>{
    label(c,'Lamp',829,295,32,C.ink)
    label(c,value(v.load)+' N',1215,295,36,C.ink,'right','mono')
    label(c,value(4-v.position)+' m inboard',1215,349,31,C.grey,'right')
    const P=A+v.position*m
    path(c,[[P,258],[P,421]],C.paper,12)
    arrow(c,[P,258],[P,421],C.warm,'load',5,22)
  })
  opacity(c,smooth(p,.43,.55),()=>{
    pushHeight(c,57,y,m,v.height,value(v.push)+' N')
    path(c,[[829,392],[1220,392]],C.rule,2)
    label(c,'Static friction',829,450,32,C.ink)
    label(c,'μ = '+v.mu.toFixed(2),829,520,42,C.ink,'left','mono')
  })
}

export const frictionBudget:Illustration=(c,p,_,v)=>{
  field(c)
  header(c,'Static friction   /   both feet on the floor','Available grip and actual friction')
  const {force,left,right,slide}=stage(v)
  const total=left+right
  const A=193,B=621,y=413,m=(B-A)/4
  const top=y-v.height*m
  const weightX=A+m*(200*2+v.load*v.position)/total
  // Only the resultant of the horizontal contact forces is prescribed.
  // Placing it along the common floor line avoids assigning a split.
  section(c,[[62,y],[667,y],[667,y+20],[62,y+20]],'#dbd8cd',13,-1,C.grey,C.ink,2)
  shape(c,[[A-17,top],[B+17,top],[B+17,378],[A-17,378]],'#eee8d9',C.ink,3)
  for(const [x,n] of [[A,left],[B,right]]){
    section(c,[[x-39,378],[x+39,378],[x+39,y],[x-39,y]],'#dcddd6',12,1,'#a6a395',C.ink,2)
    arrow(c,[x,y+n*.225],[x,y],C.teal,'reaction',5,20)
    label(c,value(n)+' N',x,586,33,C.teal,'center','mono')
  }
  // Put the combined weight on its true resultant line of action.
  label(c,value(total)+' N',weightX-29,284,37,C.warm,'right','mono')
  arrow(c,[weightX,top-18],[weightX,top+162],C.warm,'load',5.5,21)
  opacity(c,.48+.52*smooth(p,.62,.74),()=>{
    arrow(c,[57,top],[A-25,top],C.warm,'load',4.8,19)
    path(c,[[467,y],[343,y]],C.paper,13)
    arrow(c,[467,y],[343,y],C.teal,'reaction',5,21)
  })
  const x=740,r=1218
  label(c,'Total normal force',x,199,36,C.ink,'left','display')
  label(c,value(left)+' + '+value(right)+' = '+value(total)+' N',x,264,36,C.teal,'left','mono')
  opacity(c,smooth(p,.19,.31),()=>{
    label(c,'μ = '+v.mu.toFixed(2),x,343,36,C.ink,'left','mono')
  })
  opacity(c,smooth(p,.43,.54),()=>{
    label(c,v.mu.toFixed(2)+' × '+value(total)+' N = '+value(slide)+' N',x,421,35,C.ink,'left','mono')
    path(c,[[x,465],[r,465]],C.rule)
  })
  opacity(c,smooth(p,.67,.81),()=>{
    label(c,value(force)+' N',113,top+51,30,C.warm,'center','mono')
    label(c,'Total friction',405,483,31,C.teal,'center')
    label(c,'At this push',x,534,33,C.teal)
    label(c,value(force)+' N',r,534,41,C.teal,'right','mono')
  })
}

/** The 500 N calculation is a hypothetical lift condition. Never continue
 * the static model beyond the actual 320 N slip point. */
export const tippingMoment:Illustration=(c,p,_,v)=>{
  field(c)
  header(c,'Lift test   /   assuming enough grip','Take moments about the right foot')
  const {tip}=stage(v),A=223,m=115,B=A+4*m,P=A+v.position*m,G=A+2*m,y=478,top=y-v.height*m
  shape(c,[[A,top],[B,top],[B,y],[A,y]],'#eeeadd',C.ink,3)
  pushHeight(c,61,y,m,v.height,'Push')
  arrow(c,[P,166],[P,top+8],C.warm,'load',5,20)
  label(c,value(v.load)+' N',P+24,194,34,C.warm,'left','mono')
  arrow(c,[G,304],[G,401],C.warm,'load',5,20)
  label(c,'200 N',G-24,350,34,C.warm,'right','mono')
  label(c,'Left normal = 0 N',134,531,28,C.grey,'left','mono')
  opacity(c,smooth(p,.13,.23),()=>{
    dot(c,B,y,22,'#ddd1b9')
    pinEnd(c,B,y,16)
    label(c,'Pivot',B-18,y-54,30,C.ink,'right')
  })
  opacity(c,smooth(p,.28,.41),()=>{
    path(c,[[G,412],[G,585]],C.grey,1.8,[6,7])
    path(c,[[P,266],[P,524]],C.grey,1.8,[6,7])
    path(c,[[B,499],[B,586]],C.grey,1.8)
    extent(c,P,B,531,4-v.position)
    extent(c,G,B,597,2)
  })
  const x=784
  opacity(c,smooth(p,.26,.38),()=>{
    turning(c,x+27,204,27,true,C.teal)
    label(c,'Weights',x+82,204,39,C.teal,'left','display')
    label(c,'200 N × 2 m',x,271,34,C.ink,'left','mono')
    label(c,'+ '+value(v.load)+' N × '+(4-v.position)+' m',x,327,34,C.ink,'left','mono')
  })
  opacity(c,smooth(p,.51,.62),()=>{
    label(c,'= '+value(tip*v.height)+' N·m',x,392,40,C.teal,'left','mono')
  })
  opacity(c,smooth(p,.70,.81),()=>{
    turning(c,x+27,474,27,false,C.warm)
    label(c,'Push × '+v.height+' m',x+82,474,34,C.warm,'left','mono')
    label(c,'Needs '+value(tip)+' N',x,555,41,C.warm,'left','mono')
  })
}

export const lampAtEdge:Illustration=(c,p,_,v)=>{
  field(c)
  header(c,'Next test   /   keep the push height fixed','Move the lamp over the right foot')
  const A=232,m=120,y=509,B=A+4*m,top=y-v.height*m
  const position=mix(v.position,4,smooth(p,.015,.34)),x=A+m*position
  deck(c,A,y,m,v.height,position)
  pushHeight(c,55,y,m,v.height,value(v.push)+' N')
  opacity(c,.21,()=>trackLight(c,A+v.position*m,top-14,.82))
  path(c,[[x,top+14],[x,y-12]],C.paper,10)
  path(c,[[x,top+14],[x,y-12]],C.warm,3.5,[10,7])
  arrow(c,[x,top+14],[x,top+120],C.warm,'load',5,20)
  pinEnd(c,B,y,13)
  extent(c,A,B,597,4)
  const r=1215
  label(c,'Lamp',805,209,34,C.ink)
  label(c,value(v.load)+' N',r,209,38,C.ink,'right','mono')
  label(c,'Position',805,288,34,C.ink)
  label(c,value(position)+' m',r,288,38,C.ink,'right','mono')
  path(c,[[805,344],[1218,344]],C.rule,2)
  label(c,'Lamp arm',805,406,34,C.warm)
  label(c,value(4-position)+' m',r,406,38,C.warm,'right','mono')
  label(c,'Frame arm',805,486,34,C.ink)
  label(c,'2 m',r,486,38,C.ink,'right','mono')
}

/** A family of deck heights, not a telescoping frame. The graph shows two
 * competing thresholds. The assembly itself never plays past first onset. */
export const lowerDeck:Illustration=(c,p,_,v)=>{
  field(c)
  header(c,'Edge lamp   /   alternative deck heights','A shorter arm for the push')
  const h=mix(2,v.height,smooth(p,.02,.35)),state={...v,height:h}
  const {slide,tip}=stage(state)
  const A=214,m=88,y=468
  deck(c,A,y,m,h,v.position)
  pushHeight(c,44,y,m,h,'Push')
  const x=(u:number)=>763+431*(u-3)
  const Y=(f:number)=>511-.284*f
  label(c,'Push  /  N',752,184,31,C.ink)
  for(const n of [0,500,1000]){
    path(c,[[x(3),Y(n)],[x(4),Y(n)]],C.rule,2,[6,8])
    label(c,value(n),x(3)-23,Y(n),28,C.grey,'right','mono')
  }
  path(c,[[x(3),Y(1030)],[x(3),Y(0)],[x(4),Y(0)]],C.ink,2.3)
  for(const u of [3,3.5,4])label(c,value(u)+' m',x(u),546,28,C.grey,'center','mono')
  const liftAt=(position:number,height:number):Point=>[x(position),Y(stage({...v,position,height}).tip)]
  path(c,[liftAt(3,2),liftAt(4,2)],C.grey,2,[6,7])
  path(c,[[x(3),Y(slide)],[x(4),Y(slide)]],C.warm,4.8)
  path(c,[liftAt(3,h),liftAt(4,h)],C.teal,4.8,[12,8])
  dot(c,x(4),Y(slide),7,C.warm)
  dot(c,x(4),Y(tip),7,C.teal)
  label(c,'Lamp position',984,590,30,C.ink,'center')
  label(c,'Slip',130,205,33,C.warm)
  label(c,value(slide)+' N',458,205,37,C.warm,'right','mono')
  opacity(c,smooth(p,.45,.55),()=>{
    label(c,'Lift',130,262,33,C.teal)
    label(c,value(tip)+' N',458,262,37,C.teal,'right','mono')
  })
  opacity(c,smooth(p,.76,.88),()=>{
    label(c,slide<tip?'Sliding comes first.':'Lift comes first.',328,562,39,C.ink,'center','display')
  })
}
