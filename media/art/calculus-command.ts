import { cameraPath, reach } from '../../src/rigs/calculus'
import { digits } from '../../src/rigs/format'
import type { Illustration } from '../storyboard'
import { box, colors as C, field, header, label, mix, opacity, path, shape, smooth, value, type Pen, type Point } from './pen'
import { at, hatch, indexTab, rule, span, stud, tape, upright } from './mechanical-etch'

const red='#F8E5DB',green='#DCEAE3'
function mark(c:Pen,x:number,y:number,text:string,color=C.ink){
  label(c,text,x,y,30,color,'center','mono')
}

export const signedAreas:Record<string,Illustration>={
  firstRamp(c,p,_rig,v){
    field(c)
    header(c,'Velocity against time','The first second makes a triangle')
    const q=cameraPath(v),X=(u:number)=>141+473*u,Y=(s:number)=>487-s*343
    const t=q.h*smooth(p,.05,.62),z=q.at(t)
    path(c,[[X(0),176],[X(0),Y(0)],[X(1)+57,Y(0)]],C.ink,3)
    path(c,[[X(0),Y(0)],[X(1),Y(v.v1)],[X(1),Y(0)]],C.grey,1.9,[7,6])
    path(c,[[X(0),Y(v.v1)],[X(1),Y(v.v1)]],C.grey,2,[7,6])
    label(c,'m/s',61,175,28,C.grey,'left','mono')
    mark(c,81,Y(v.v1),digits(v.v1,2))
    mark(c,98,Y(0),'0')
    if(t)hatch(c,[[X(0),Y(0)],[X(t),Y(z.velocity)],[X(t),Y(0)]],C.warm,13,1.15,red,3)
    stud(c,X(t),Y(z.velocity))
    span(c,X(0),X(1),530)
    mark(c,378,576,value(q.h)+' s')
    label(c,'Area so far',952,219,42,C.ink,'center','display')
    label(c,digits(z.x,3)+' m',952,306,60,C.warm,'center','mono')
    opacity(c,smooth(p,.58,.8),()=>{
      label(c,'½ × 1 s × 0.80 m/s',951,445,38,C.ink,'center','mono')
      label(c,'= '+digits(q.at(q.h).x,2)+' m',951,526,54,C.warm,'center','mono')
    })
  },
  crossing(c,p,_rig,v){
    field(c)
    header(c,'The third second','Split at the change of direction')
    const q=cameraPath(v),a=q.h*2,b=q.h*3
    const stop=a-v.v2/q.slopes[2]
    const X=(t:number)=>158+(t-a)/q.h*655,Y=(u:number)=>400-224*u
    const A:Point=[X(a),Y(v.v2)],B:Point=[X(b),Y(v.v3)],M:Point=[X(stop),Y(0)]
    const s=mix(a,b,smooth(p,.06,.74)),pivot=q.at(s)
    for(const u of [v.v2,0,v.v3]){
      label(c,(u>0?'+':'')+value(u),132,Y(u),32,C.ink,'right','mono')
      rule(c,X(a),X(b),Y(u),u?C.rule:C.ink,u?1.5:2.5)
    }
    upright(c,X(a),178,536)
    label(c,'m/s',102,178,25,C.grey,'right','mono')
    if(s>a)hatch(c,[A,[X(a),Y(0)],[X(Math.min(s,stop)),Y(0)],[X(Math.min(s,stop)),Y(Math.max(pivot.velocity,0))]],C.warm,12,-1.1,red)
    if(s>stop)hatch(c,[M,[X(s),Y(0)],[X(s),Y(pivot.velocity)]],C.teal,11,1.06,green)
    path(c,[A,B],C.ink,4)
    stud(c,...A,C.ink,7)
    stud(c,...B,C.ink,7)
    stud(c,X(s),Y(pivot.velocity),C.warm)
    if(s>=stop)stud(c,...M,C.teal)
    opacity(c,smooth(p,.51,.67),()=>{
      path(c,[M,[M[0],535]],C.grey,2,[6,6])
      span(c,X(a),X(stop),545,C.warm)
      span(c,X(stop),X(b),545,C.teal)
      mark(c,(M[0]+A[0])/2,586,'2/3 s',C.warm)
      mark(c,(M[0]+B[0])/2,586,'1/3 s',C.teal)
    })
    label(c,'Velocity',1040,201,40,C.ink,'center','display')
    label(c,digits(pivot.velocity,2)+' m/s',1040,272,42,C.ink,'center','mono')
    opacity(c,smooth(p,.52,.73),()=>{
      label(c,'Zero at',1040,405,40,C.ink,'center','display')
      label(c,digits(stop,3)+' s',1040,477,47,C.teal,'center','mono')
    })
  },
  balance(c,p,_rig,v){
    field(c)
    header(c,'Signed area','Fold the excess into the shortfall')
    const q=cameraPath(v)
    const u=v.v2,w=v.v3,mean=(u+w)/2
    const M=374,D=165,L=M-D,R=M+D,P=352,Y=(s:number)=>P+174*(mean-s)
    const theta=-Math.PI*smooth(p,.27,.76)
    const a=Y(u),b=Y(w),zero=Y(0)
    for(const i of [u,mean,w]){
      label(c,digits(i,2),148,Y(i),28,C.grey,'right','mono')
      rule(c,L,R,Y(i),C.grey,1.2)
    }
    label(c,'m/s',148,184,26,C.grey,'right','mono')
    upright(c,L,a-34,b+33)
    rule(c,L,R+39,zero,C.ink,2.5)
    label(c,'0',R+56,zero,27,C.ink,'left','mono')
    path(c,[[L,a],[R,b]],C.ink,3.5)
    path(c,[[R,P],[R,b]],C.grey,2,[7,6])
    opacity(c,1-smooth(p,.59,.82),()=>{
      hatch(c,[[M,P],[R,b],[R,P]],C.teal,9,-1.06,green)
    })
    opacity(c,1-smooth(p,.75,.88),()=>at(c,M,P,theta,()=>{
      hatch(c,[[-D,a-P],[-D,0],[0,0]],C.warm,9,1.1,red)
    }))
    opacity(c,smooth(p,.75,.9),()=>{
      box(c,L,P,R-L,zero-P,C.action)
      rule(c,L,R,P,C.warm,3.3)
      rule(c,L,R,zero,C.ink,2.6)
      path(c,[[L,a],[R,b]],C.grey,1.6,[5,6])
    })
    stud(c,M,P,C.ink,6)
    span(c,L,R,564)
    mark(c,M,601,value(q.h)+' s')
    label(c,'Mean velocity',935,205,43,C.ink,'center','display')
    label(c,digits(u,2)+' + ('+digits(w,2)+')',935,289,41,C.ink,'center','mono')
    rule(c,735,1135,336)
    label(c,'2',935,385,41,C.ink,'center','mono')
    opacity(c,smooth(p,.56,.75),()=>{
      label(c,'= '+digits(mean,2)+' m/s',935,474,43,C.warm,'center','mono')
    })
    opacity(c,smooth(p,.76,.92),()=>{
      label(c,'+'+digits(mean*q.h,2)+' m in '+value(q.h)+' s',935,568,41,C.ink,'center','mono')
    })
  }
}

function commandGrid(c:Pen,Y:(v:number)=>number,h:number){
  const x=(i:number)=>103+i*169
  label(c,'m/s',75,183,26,C.grey,'right','mono')
  for(let i=0;i<=4;i++){
    upright(c,x(i),183,Y(0),C.rule,1.4)
    label(c,value(h*i)+' s',x(i),Y(0)+48,28,C.ink,'center','mono')
  }
  rule(c,x(0),x(4),Y(0))
  upright(c,x(0),173,Y(0))
  label(c,'0',75,Y(0),26,C.grey,'right','mono')
  return x
}

export const markerCuts:Record<string,Illustration>={
  halves(c,p,_rig,v){
    field(c)
    header(c,'One-second intervals','One marker feeds two ramps')
    const q=cameraPath(v),Y=(u:number)=>502-u*328
    const X=commandGrid(c,Y,q.h)
    const knots=q.knots.map((u,i):Point=>[X(i),Y(u)])
    const t=smooth(p,.33,.8)
    const height=v.v2*t
    const center:Point=[X(2),Y(height)]
    // Split the piecewise-linear interpolant into its nodal hat functions.
    // Removing the central marker leaves the outer two contributions.
    for(const i of [1,3]){
      hatch(c,[[X(i-1),Y(0)],knots[i],[X(i+1),Y(0)]],C.grey,12,1.13,'#F1EDE5',2)
    }
    const P:Point=[X(2),Y(0)]
    if(height){
      hatch(c,[knots[1],P,center],C.warm,11,-1.08,red)
      hatch(c,[P,knots[3],center],C.teal,11,1.08,green)
    }
    path(c,knots,C.ink,2.5,[7,6])
    path(c,[knots[0],knots[1],center,knots[3],knots[4]],C.ink,3.3)
    for(const [i,u] of knots.entries())if(i!==2)stud(c,...u,C.ink)
    stud(c,...center,C.warm)
    label(c,digits(v.v2,2),X(2),Y(v.v2)-42,29,C.ink,'center','mono')
    label(c,'Middle marker',1029,212,40,C.ink,'center','display')
    label(c,digits(height,2)+' m/s',1029,277,46,C.ink,'center','mono')
    for(const [labelText,j,col] of [['Left half',0,C.warm],['Right half',1,C.teal]] as const){
      label(c,labelText,1029,354+130*j,32,C.ink,'center','display')
      label(c,digits(.5*height*q.h,2)+' m',1029,405+130*j,42,col,'center','mono')
    }
  },
  trim(c,p,_rig,v){
    field(c)
    header(c,'Dial back two markers','Share the extra distance')
    const q=cameraPath(v),Y=(u:number)=>525-u*425,X=commandGrid(c,Y,q.h)
    const original=[0,v.limit,v.limit,v.limit,0],t=smooth(p,.03,.7)
    const flow=original.map((u,i)=>mix(u,q.knots[i],t))
    const pos=flow.map((u,i):Point=>[X(i),Y(u)])
    path(c,original.map((u,i):Point=>[X(i),Y(u)]),C.grey,2.6,[7,6])
    for(const i of [1,3]){
      const A:Point=[X(i),Y(v.limit)],B=pos[i]
      if(t>0)shape(c,[pos[i-1],A,pos[i+1],B],red,C.warm,2)
      stud(c,...A,C.grey,5)
      label(c,digits(flow[i],3),X(i),191,29,C.warm,'center','mono')
    }
    label(c,digits(flow[2],2),X(2),191,29,C.ink,'center','mono')
    path(c,pos,C.ink,3.4)
    for(const [i,a] of pos.entries())stud(c,...a,i%2?C.warm:C.ink)
    const stop=cameraPath({...v,v1:flow[1],v2:flow[2],v3:flow[3]}).end.x
    const left=858,R=1178
    label(c,'Stop mark',1018,208,44,C.ink,'center','display')
    label(c,digits(stop,3)+' m',1018,287,48,C.warm,'center','mono')
    tape(c,left,R,416,2,i=>digits(2+i*.05,2))
    indexTab(c,left+(R-left)*(stop-2)/.1,416)
    label(c,'Meters',1018,558,28,C.grey,'center','mono')
  },
  limit(c,p,_rig,v){
    field(c)
    header(c,'A three-second take','The outer markers run out of time')
    const q=cameraPath(v),bound=reach(q.T,v.limit,v.accel)
    const Y=(u:number)=>495-u*357,X=commandGrid(c,Y,q.h)
    const amount=smooth(p,.03,.46)
    const outer=bound.outer*amount,inner=bound.middle*smooth(p,.31,.65)
    rule(c,X(0),X(4),Y(v.limit),C.grey,1.9)
    label(c,value(v.limit),75,Y(v.limit),26,C.grey,'right','mono')
    for(const [i,n] of [[0,1],[4,-1]]){
      const k=i+n
      hatch(c,[[X(i),Y(0)],[X(k),Y(0)],[X(k),Y(outer)]],C.teal,12,-n*1.11,green)
      if(outer)stud(c,X(k),Y(outer),C.teal)
    }
    opacity(c,smooth(p,.43,.61),()=>{
      for(const k of [1,3])mark(c,X(k),199,digits(bound.outer,3),C.teal)
    })
    if(inner)path(c,[[X(1),Y(outer)],[X(2),Y(inner)],[X(3),Y(outer)]],C.ink,3.5)
    stud(c,X(2),Y(inner),C.warm)
    label(c,'One outer ramp',1029,211,40,C.ink,'center','display')
    label(c,value(v.accel)+' m/s² × '+value(q.h*amount,3)+' s',1029,286,30,C.ink,'center','mono')
    label(c,digits(outer,3)+' m/s',1029,354,40,C.teal,'center','mono')
    opacity(c,smooth(p,.64,.82),()=>{
      label(c,'Farthest stop',1029,461,38,C.ink,'center','display')
      label(c,digits(bound.maximum,4)+' m',1029,541,50,C.warm,'center','mono')
    })
  }
}
