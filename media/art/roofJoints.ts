import {triangle} from '../../src/rigs/statics'
import type {Illustration} from '../storyboard'
import {pedestal,pinEnd,turning} from './fixtureNotes'
import {
  arrow,colors as C,field,gradient,header,label,mix,opacity,path,
  shape,smooth,value,withState,type Pen,type Point
} from './pen'

/** Front elevation of a pin-ended link, with the same centers as the ideal bar. */
function link(c:Pen,a:Point,b:Point,r:number){
  const length=Math.hypot(b[0]-a[0],b[1]-a[1])
  withState(c,()=>{
    c.translate(...a)
    c.rotate(Math.atan2(b[1]-a[1],b[0]-a[0]))
    const slope=gradient(c,0,-r,0,2*r,'#aaa89d','#f8f5ef','#d0cec4','#969688')
    shape(c,[[0,-r],[length,-r],[length,r],[0,r]],slope,C.ink,2.6)
    path(c,[[r,-.53*r],[length-r,-.53*r]],C.white,1.4)
    for(const x of [r*1.8,r*2.1,length-r*1.8,length-r*2.1]){
      path(c,[[x,-r],[x,r]],C.grey,1.5)
    }
  })
  pinEnd(c,...a,1.58*r)
  pinEnd(c,...b,1.58*r)
}

export const twoForce:Illustration=(c,p,_,v)=>{
  field(c)
  header(c,'Forces on one bar   /   weight neglected','Why must the forces line up?')
  const A:Point=[303,493],B:Point=[801,A[1]-498*2*v.height/v.span]
  link(c,A,B,19)
  opacity(c,smooth(p,.10,.18)*(1-smooth(p,.26,.34)),()=>{
    label(c,'Free to rotate',111,257,36,C.ink)
    path(c,[[174,302],[174,352],[278,462]],C.grey,2)
    path(c,[[369,276],[647,276],[766,B[1]]],C.grey,2)
  })
  const wrong=smooth(p,.51,.59)*(1-smooth(p,.72,.81))
  const angle=(1-wrong)*Math.atan2(A[1]-B[1],B[0]-A[0])
  const a=Math.cos(angle),b=Math.sin(angle)
  const show=smooth(p,.31,.39)
  opacity(c,show,()=>{
    for(const [point,d] of [[A,-1],[B,1]] as const){
      const at=(t:number):Point=>[point[0]+d*t*a,point[1]-d*t*b]
      path(c,[at(-370),at(177)],C.violet,2.4,[9,8])
      arrow(c,at(170),at(34),C.teal,'reaction',5.2,22)
      const [x,y]=at(198)
      label(c,'F',x,y,39,C.teal,'center','display')
    }
  })
  opacity(c,smooth(p,.31,.41)*(1-smooth(p,.48,.54)),()=>{
    label(c,'Equal and opposite',670,568,39,C.teal,'center','display')
  })
  opacity(c,smooth(p,.585,.63)*(1-smooth(p,.695,.73)),()=>{
    // Counterfactual equal horizontal forces at different elevations.
    for(const [x,y] of [A,B])path(c,[[x+230,y],[1101,y]],C.grey,2,[7,8])
    arrow(c,[1101,B[1]],[1101,A[1]],C.ink,'dimension',3,17)
    label(c,'d',1132,368,40,C.ink,'left','display')
    turning(c,839,385,55,true,C.warm,smooth(p,.57,.65))
    label(c,'Offset lines would turn the bar.',642,568,38,C.warm,'center','display')
  })
  opacity(c,smooth(p,.80,.89),()=>{
    label(c,'One line through both pins',681,565,39,C.teal,'center','display')
  })
}

export const topPin:Illustration=(c,p,_,v)=>{
  field(c)
  header(c,'Forces on the joint   /   symmetric rafters','Isolate the top pin')
  const O:Point=[640,272],q=triangle(v.load,v.span,v.height)
  const scale=.50,u=q.chord*scale,w=v.load/2*scale
  const isolate=smooth(p,.015,.17)
  const weight=smooth(p,.14,.24)
  const compression=smooth(p,.24,.38)
  const vertical=smooth(p,.54,.68),horizontal=smooth(p,.79,.92)
  for(const d of [-1,1]){
    const foot:Point=[O[0]+1.66*d*u,O[1]+1.66*w]
    const tail:Point=[O[0]+d*u,O[1]+w]
    opacity(c,1-isolate*.91,()=>link(c,foot,O,14))
    opacity(c,compression,()=>{
      arrow(c,tail,[O[0]+d*18,O[1]+18*w/u],C.violet,'internal',5.8,22)
    })
    opacity(c,vertical,()=>{
      arrow(c,tail,[tail[0],O[1]],C.teal,'reaction',5,20)
      label(c,value(v.load/2)+' N',tail[0]+28*d,O[1]+.5*w,35,C.teal,d<0?'right':'left','mono')
      path(c,[[tail[0],O[1]],[O[0],O[1]]],C.grey,2,[8,10])
    })
    opacity(c,horizontal,()=>{
      const y=O[1]-41
      path(c,[[tail[0],O[1]],[tail[0]+d*7,y]],C.grey,1.6,[4,5])
      arrow(c,[tail[0]+d*7,y],[O[0]+d*7,y],C.violet,'internal',4.8,21)
    })
  }
  opacity(c,weight,()=>{
    arrow(c,O,[O[0],O[1]+v.load*scale],C.warm,'load',6,25)
    label(c,value(v.load)+' N',O[0]+32,534,39,C.warm,'left','mono')
  })
  pinEnd(c,...O,20)
  opacity(c,smooth(p,.39,.49)*(1-smooth(p,.75,.81)),()=>{
    label(c,'Both rafters push the pin.',640,191,37,C.violet,'center','display')
  })
  opacity(c,horizontal,()=>label(c,'The sideways forces cancel.',640,191,37,C.violet,'center','display'))
}

export const correspondingTriangles:Illustration=(c,p,_,v)=>{
  field(c)
  header(c,'Similar triangles   /   one rafter','The forces follow the slope')
  const {chord,rafter}=triangle(v.load,v.span,v.height)
  const y=444,w=393,h=w*v.height/(v.span/2),x=92,b=707
  const width=smooth(p,.10,.23),copy=smooth(p,.29,.45)
  label(c,'Rafter geometry',86,187,35,C.ink,'left','display')
  link(c,[x,y],[x+w,y-h],13)
  opacity(c,width,()=>{
    path(c,[[x,y],[x+w,y],[x+w,y-h]],C.ink,3)
    path(c,[[x+w-21,y],[x+w-21,y-21],[x+w,y-21]],C.ink,2)
    label(c,value(v.span/2)+' m',x+w/2,y+39,37,C.ink,'center','mono')
    opacity(c,1-smooth(p,.27,.30)+smooth(p,.44,.49),()=>label(c,value(v.height)+' m',x+w+27,y-h/2,37,C.ink,'left','mono'))
  })
  opacity(c,smooth(p,.28,.36),()=>{
    label(c,'Force components',b,187,35,C.ink,'left','display')
    const tx=mix(x,b,copy)
    path(c,[[tx,y],[tx+w,y],[tx+w,y-h],[tx,y]],C.grey,2.5,[9,8])
  })
  opacity(c,smooth(p,.45,.55),()=>{
    arrow(c,[b,y],[b+w,y],C.violet,'internal',5,22)
    arrow(c,[b+w,y],[b+w,y-h],C.teal,'reaction',5,22)
    path(c,[[b+w-21,y],[b+w-21,y-21],[b+w,y-21]],C.ink,2)
    label(c,value(chord)+' N',b+w/2,y+39,37,C.violet,'center','mono')
    label(c,value(v.load/2)+' N',b+w+17,y-h/2,32,C.teal,'left','mono')
  })
  opacity(c,smooth(p,.59,.71),()=>{
    arrow(c,[b,y],[b+w,y-h],C.ink,'load',5,22)
    label(c,'≈ '+value(-rafter,0)+' N',846,303,34,C.ink,'center','mono')
    const first=365
    const s=value(chord)+'² + '+value(v.load/2)+'²'
    const width=label(c,s,first,573,38,C.ink,'left','mono')
    path(c,[[first-48,568],[first-36,567],[first-25,595],[first-10,541],[first+width+9,541]],C.ink,3)
    label(c,'N ≈ '+value(-rafter,0)+' N',first+width+27,573,38,C.ink,'left','mono')
  })
}

export const rollerPin:Illustration=(c,p,_,v)=>{
  field(c)
  header(c,'Forces on the right pin','What balances the outward push?')
  const O:Point=[640,363],d=.59*triangle(v.load,v.span,v.height).chord
  const h=.59*v.load/2
  opacity(c,1-smooth(p,.04,.37)*.9,()=>{
    pedestal(c,...O,true,1.74)
    link(c,[O[0]-d,O[1]-h],O,11)
    link(c,[O[0]-d,O[1]],O,12)
  })
  const lift=smooth(p,.18,.35)
  opacity(c,lift,()=>{
    arrow(c,[O[0],O[1]+h],[O[0],O[1]+14],C.teal,'reaction',5.5,22)
    label(c,value(v.load/2)+' N',O[0]+33,O[1]+h-31,34,C.teal,'left','mono')
    label(c,'Roller',O[0],579,32,C.ink,'center','display')
    label(c,'Only a vertical',855,265,36,C.ink)
    label(c,'reaction here.',855,313,36,C.ink)
    path(c,[[834,322],[782,322],[674,419]],C.grey,2)
  })
  opacity(c,smooth(p,.37,.57),()=>{
    arrow(c,[O[0]-d,O[1]-h],[O[0]-14,O[1]-14*h/d],C.violet,'internal',5.8,22)
    label(c,'Rafter pushes',470,192,34,C.violet)
  })
  opacity(c,smooth(p,.60,.78),()=>{
    arrow(c,O,[O[0]-d,O[1]],C.violet,'internal',5.8,22)
    label(c,'Tie pulls',349,423,34,C.violet)
  })
  pinEnd(c,...O,13)
}

/** Compare separately assembled roofs. Never call the truss solver at h = 0. */
export const flatLimit:Illustration=(c,p,_,v)=>{
  field(c)
  header(c,'Separate roof geometries','The limit of a shallow roof')
  const h=mix(2*v.height,v.height,smooth(p,.03,.40))
  const q=triangle(v.load,v.span,h)
  const y=415,half=245
  for(const [x,height] of [[326,h],[951,0]]){
    const top=y-2*half*height/v.span
    const T:Point=[x,top]
    opacity(c,height?1:smooth(p,.45,.62),()=>{
      if(height)link(c,[x-half,y],[x+half,y],7)
      for(const d of [-1,1]){
        const foot:Point=[x+d*half,y]
        link(c,foot,T,8)
        const v1=(q:number):Point=>[mix(x,foot[0],q),mix(top,foot[1],q)]
        path(c,[v1(.73),v1(.11)],C.paper,8)
        arrow(c,v1(.73),v1(.11),C.violet,'internal',4.5,18)
        if(height){
          arrow(c,[foot[0],y+71],[foot[0],y+14],C.teal,'reaction',4.5,16)
          label(c,value(v.load/2)+' N',foot[0]-d*52,526,30,C.teal,'center','mono')
        }
      }
      pinEnd(c,...T,15)
      arrow(c,[x,top-85],[x,top-19],C.warm,'load',5,20)
      label(c,value(v.load)+' N',x+24,top-74,30,C.warm,'left','mono')
      label(c,height?'Rise   '+value(height)+' m':'Flat pair',x,183,36,C.ink,'center','display')
    })
  }
  label(c,'Compression   '+value(-q.rafter,0)+' N',323,580,32,C.violet,'center','mono')
  opacity(c,smooth(p,.61,.79),()=>{
    label(c,'No upward component',951,526,35,C.ink,'center')
    label(c,'from axial forces alone.',951,572,32,C.ink,'center')
  })
}

export const bowedBar:Illustration=(c,p,_,v)=>{
  field(c)
  header(c,'First buckling mode   /   amplitude enlarged','Check the rafter in compression')
  const x=238,y=398,L=804,r=16
  const load=-triangle(v.load,v.span,v.height).rafter
  const h=123*smooth(p,.05,.59)
  const curve=(off:number):Point[]=>Array.from({length:101},(_,i)=>{
    const u=i/100,s=-h*Math.PI/L*Math.cos(Math.PI*u)
    const length=Math.hypot(1,s)
    return [x+u*L-off*s/length,y-h*Math.sin(Math.PI*u)+off/length]
  })
  path(c,[[x,y],[x+L,y]],C.grey,2.5,[11,9])
  shape(c,[...curve(-r),...curve(r).toReversed()],gradient(c,0,260,0,155,'#e5e4de','#b4b5ab'),C.ink,3)
  path(c,curve(-.55*r),C.paper,2)
  for(const [a,d] of [[x,-1],[x+L,1]]){
    pinEnd(c,a,y,25)
    arrow(c,[a+161*d,y],[a+32*d,y],C.teal,'reaction',5.5,22)
  }
  label(c,'Compression demand   '+value(load,0)+' N',640,203,37,C.ink,'center','mono')
  opacity(c,smooth(p,.38,.56),()=>{
    label(c,'Buckling capacity is still unknown.',640,483,39,C.ink,'center','display')
    label(c,'Check the unbraced length, bending stiffness and end restraints.',640,550,32,C.grey,'center')
  })
}
