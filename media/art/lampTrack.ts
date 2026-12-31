import type {Illustration} from '../storyboard'
import {result} from './general'
import {section} from './engravedSection'
import {extent,pedestal,pinEnd,trackLight,trackStock,turning} from './fixtureNotes'
import {
  arrow,colors as C,dot,field,gradient,header,label,mix,opacity,path,
  shape,smooth,value
} from './pen'

export const freeTrack:Illustration=(c,p,_,v)=>{
  field(c)
  header(c,'Free body   /   weightless track','Replace the hardware with forces')
  const A=182,B=A+150*v.span,P=A+150*v.position,end=A+150*6,y=341
  const clear=smooth(p,.03,.21)
  opacity(c,1-clear,()=>{
    pedestal(c,A,y)
    pedestal(c,B,y,true)
    trackStock(c,A-31,end,y)
    for(const x of [A,B])pinEnd(c,x,y)
    trackLight(c,P,y-14,1.21)
  })
  opacity(c,clear,()=>{
    path(c,[[A,y],[end,y]],C.ink,8)
    for(const [x,s] of [[A,'A'],[B,'B']] as const){
      dot(c,x,y,12,C.ink)
      dot(c,x,y,8,C.paper)
      label(c,s,x+(s==='A'?-23:25),y-42,36,C.ink,'center','display')
    }
    extent(c,A,P,212,v.position)
    extent(c,A,B,574,v.span)
    for(const x of [A,B])path(c,[[x,477],[x,554]],C.grey,1.6)
    opacity(c,smooth(p,.22,.34),()=>{
      arrow(c,[P,226],[P,y-6],C.warm,'load',6,24)
      label(c,value(v.load)+' N',P+32,266,39,C.warm,'left','mono')
    })
    opacity(c,smooth(p,.40,.50),()=>{
      for(const [x,s] of [[A,'Pin'],[B,'Roller']] as const){
        arrow(c,[x,473],[x,y+18],C.teal,'reaction',5.5,22)
        label(c,s,x+34,430,36,C.teal)
      }
      opacity(c,1-smooth(p,.72,.84),()=>{
        path(c,[[A+17,y],[A+179,y]],C.paper,15)
        arrow(c,[A+17,y],[A+178,y],C.teal,'reaction',5.5,22)
        label(c,'Horizontal',A+133,280,30,C.teal,'center')
      })
    })
    opacity(c,smooth(p,.75,.88),()=>{
      label(c,'Horizontal at A',933,236,31,C.teal)
      label(c,'= 0 N',933,293,41,C.teal,'left','mono')
    })
  })
}

export const lampPivot:Illustration=(c,p,rig,v)=>{
  field(c)
  header(c,'Moment balance   /   weightless track','Which force has no lever arm?')
  const A=135,B=A+v.span*96,P=A+v.position*96,y=331
  const R=result(rig,v,'right').value,L=result(rig,v,'left').value
  const q=smooth(p,.79,.86)
  const turn=(x:number,n:number)=>{
    opacity(c,n,()=>{
      dot(c,x,y,30,'#eed4b7')
      dot(c,x,y,23,C.paper)
    })
  }
  path(c,[[A,y],[A+6*96,y]],C.ink,8)
  turn(A,1-q);turn(B,q)
  for(const [x,s] of [[A,'A'],[B,'B']] as const){
    dot(c,x,y,12,C.ink)
    dot(c,x,y,7,C.paper)
    label(c,s,x-39,y-35,34,C.ink,'center','display')
  }
  arrow(c,[P,213],[P,y-8],C.warm,'load',5.7,22)
  label(c,value(v.load)+' N',P,178,37,C.warm,'center','mono')
  for(const [x,f,pivot] of [[A,L,1-q],[B,R,q]]){
    opacity(c,1-.75*pivot,()=>{
      arrow(c,[x,y+24+f*.24],[x,y+15],C.teal,'reaction',5.4,20)
    })
    opacity(c,smooth(p,x===A?.64:.50,x===A?.72:.57),()=>{
      label(c,value(f)+' N',x+31,y+64,34,C.teal,'left','mono')
    })
  }
  for(const x of [A,B])path(c,[[x,486],[x,567]],C.grey,1.7)
  path(c,[[P,y+15],[P,479]],C.grey,1.7,[5,7])
  if(q<1)opacity(c,1-q,()=>extent(c,A,P,482,v.position,C.warm))
  if(q>0)opacity(c,q,()=>extent(c,P,B,482,v.span-v.position,C.warm))
  extent(c,A,B,572,v.span,C.teal)
  path(c,[[749,180],[749,585]],C.rule,2)
  opacity(c,1-smooth(p,.78,.814),()=>{
    label(c,'About A',796,196,39,C.ink,'left','display')
    const m=v.load*v.position
    opacity(c,smooth(p,.18,.24),()=>{
      turning(c,822,284,31,false,C.warm,smooth(p,.17,.29))
      label(c,value(v.load)+' N × '+v.position+' m',885,256,33,C.warm,'left','mono')
      label(c,'= '+value(m)+' N·m',885,306,33,C.warm,'left','mono')
    })
    opacity(c,smooth(p,.34,.41),()=>{
      turning(c,822,402,31,true,C.teal,smooth(p,.34,.46))
      label(c,'B × '+v.span+' m',885,375,34,C.teal,'left','mono')
      label(c,'= '+value(m)+' N·m',885,425,33,C.teal,'left','mono')
    })
    opacity(c,smooth(p,.49,.58),()=>label(c,'B = '+value(R)+' N',793,500,41,C.teal,'left','mono'))
    opacity(c,smooth(p,.64,.72),()=>label(c,'A = '+value(L)+' N',793,560,41,C.teal,'left','mono'))
  })
  opacity(c,smooth(p,.818,.86),()=>{
    label(c,'Check about B',796,196,39,C.ink,'left','display')
    turning(c,822,298,31,true,C.warm)
    label(c,value(v.load)+' N × '+(v.span-v.position)+' m',881,298,33,C.warm,'left','mono')
    turning(c,822,407,31,false,C.teal)
    label(c,value(L)+' N × '+v.span+' m',881,407,33,C.teal,'left','mono')
    label(c,value(L*v.span)+' N·m each',792,524,40,C.ink,'left','mono')
  })
}

/** The solver remains parked over the roller until the learner predicts. */
export const plannedStation:Illustration=(c,p,_,v)=>{
  field(c)
  header(c,'Planned move   /   lamp moment only','Take the light one meter farther')
  const A=126,B=A+v.span*170,P=A+v.position*170,y=337
  pedestal(c,A,y)
  pedestal(c,B,y,true)
  trackStock(c,A-34,A+6*170,y)
  for(const x of [A,B])pinEnd(c,x,y)
  opacity(c,.23,()=>trackLight(c,B,y-14))
  trackLight(c,mix(B,P,smooth(p,.03,.34)),y-14)
  label(c,'A',A,245,36,C.ink,'center','display')
  label(c,'B',B-61,392,36,C.ink,'right','display')
  opacity(c,smooth(p,.31,.46),()=>{
    path(c,[[B,220],[B-50,183],[B-85,183]],C.grey,2)
    label(c,'4 m stop',B-98,183,30,C.grey,'right','mono')
  })
  opacity(c,smooth(p,.32,.45),()=>{
    arrow(c,[P,164],[P,224],C.warm,'load',5,18)
    label(c,value(v.load)+' N',P+27,184,34,C.warm,'left','mono')
    path(c,[[P,y+15],[P,486]],C.grey,1.8,[6,9])
    extent(c,A,P,498,v.position)
  })
  opacity(c,smooth(p,.56,.71),()=>{
    turning(c,A,580,29,false,C.warm)
    label(c,value(v.load)+' N × '+v.position+' m = '+value(v.load*v.position)+' N·m clockwise about A',189,578,35,C.warm,'left','mono')
  })
}

/** Separate contact sketches, not a prediction of post-lift travel. */
export const heldFoot:Illustration=(c,p,rig,v)=>{
  field(c)
  header(c,'Left support   /   gap exaggerated','A downward force needs an anchor')
  const L=result(rig,v,'left').value
  for(const [x,held] of [[290,true],[908,false]] as const){
    const q=held?1:smooth(p,.35,.50)
    const lift=held?0:49*smooth(p,.56,.83)
    const y=312-lift
    opacity(c,q,()=>{
      section(c,[[x-208,440],[x+278,440],[x+278,518],[x-208,518]],'#e4dccc',15,-1,'#b5aa96')
      section(c,[[x-149,y+98],[x+149,y+98],[x+149,y+128],[x-149,y+128]],'#d6d7d1',11,1,'#a2a397')
      trackStock(c,x-38,x+270,y)
      shape(c,[[x-73,y+98],[x-28,y-15],[x-17,y-25],[x+17,y-25],[x+28,y-15],[x+73,y+98]],gradient(c,x-74,0,148,0,'#d5d5ca','#fffaf0','#bfc3b9'),C.ink,3)
      pinEnd(c,x,y,22)
      path(c,[[x-37,y+82],[x-12,y+35],[x+12,y+35],[x+37,y+82],[x-37,y+82]],C.grey,2)
      if(held){
        for(const j of [-108,108]){
          const a=x+j
          shape(c,[[a-11,394],[a+11,394],[a+11,497],[a-11,497]],'#faf7ef',C.ink,2)
          shape(c,[[a-25,409],[a-25,391],[a-19,385],[a+19,385],[a+25,391],[a+25,409]],'#cfcdc2',C.ink,2)
          for(let k=0;k<7;k++)path(c,[[a-10,452+k*7],[a+10,448+k*7]],C.grey,1.6)
        }
        const a=smooth(p,.03,.19)
        arrow(c,[x,169],[x,169+109*a],C.teal,'reaction',5,20)
        label(c,value(L)+' N',x+40,212,40,C.teal,'left','mono')
        label(c,'Anchored pin',x+26,575,37,C.ink,'center','display')
      }else{
        path(c,[[x-150,439],[x+151,439]],C.warm,3.5)
        label(c,'Loose foot',x+25,575,37,C.ink,'center','display')
        opacity(c,smooth(p,.79,.87),()=>{
          arrow(c,[x+80,y+129],[x+80,438],C.warm,'dimension',2.5,12)
          label(c,'Gap',x+124,416,30,C.warm)
        })
      }
    })
  }
}

export const thirdSupport:Illustration=(c,p,_,v)=>{
  field(c)
  header(c,'Three vertical reactions   /   one lamp','What determines the load at the extra foot?')
  const A=133,B=A+4*171,P=A+v.position*171,Cx=A+v.span*171,y=277
  const insert=smooth(p,.01,.19)
  for(const [x,n] of [[A,'A'],[B,'B'],[Cx,'C']] as const){
    opacity(c,n==='B'?insert:1,()=>{
      pedestal(c,x,y,n!=='A')
      label(c,n,x-45,219,36,C.teal,'center','display')
    })
  }
  trackStock(c,A-34,Cx+34,y)
  for(const x of [A,B,Cx])opacity(c,x===B?insert:1,()=>pinEnd(c,x,y))
  arrow(c,[P,209],[P,y-16],C.warm,'load',5,18)
  label(c,value(v.load)+' N',P,177,34,C.warm,'center','mono')
  for(const [x,d] of [[A,0],[B,4],[P,v.position],[Cx,v.span]]){
    label(c,d+' m',x,398,29,C.grey,'center','mono')
  }
  const seek=smooth(p,.17,.28)
  opacity(c,seek,()=>{
    path(c,[[A-60,y+72],[Cx+62,y+72]],C.teal,2,[8,8])
    opacity(c,1-smooth(p,.64,.72),()=>{
      label(c,'How high is each foot?',106,492,36,C.ink,'left','display')
      opacity(c,smooth(p,.43,.54),()=>{
        label(c,'How stiff are the track and its supports?',106,558,36,C.ink,'left','display')
        path(c,[[A+94,y],[B-104,y]],C.violet,5)
      })
    })
  })
  opacity(c,smooth(p,.69,.78),()=>{
    for(const x of [A,B,Cx])arrow(c,[x,y-19],[x,y-102],C.teal,'reaction',4,17)
    label(c,'Vertical forces',105,487,34,C.ink)
    label(c,'A + B + C = '+value(v.load)+' N',497,487,37,C.teal,'left','mono')
    label(c,'Moments about A',105,565,34,C.ink)
    label(c,'4 m × B + 6 m × C = '+value(v.load*v.position)+' N·m',497,565,36,C.teal,'left','mono')
  })
}
