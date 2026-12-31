import {stefanBoltzmann} from '../../src/rigs/physics'
import type {Illustration} from '../storyboard'
import {result} from './general'
import {section} from './engravedSection'
import {
  arrow,box,colors as C,dot,field,header,label,mix,opacity,path,shape,
  smooth,value,type Pen,type Point
} from './pen'

/** Two different denominators. Band thickness uses one common power scale.
 * On the inbound arrow only the colored portion counts as absorbed. */
export const grayFinish:Illustration=(c,p,rig,v)=>{
  field(c)
  header(c,'Diffuse gray case   /   black enclosure','One finish, two fractions')
  const a=v.emissivity
  const black=result(rig,{...v,emissivity:1},'emit').value
  const incoming=result(rig,{...v,emissivity:1},'absorb').value
  section(c,[[59,227],[142,227],[142,535],[59,535]],'#e4ded3',13,1,'#aca597')
  box(c,142,227,17,308,C.ink)
  section(c,[[650,211],[686,211],[686,551],[650,551]],'#c4c3b9',9,-1,C.grey)
  label(c,'Case',61,190,32,C.ink)
  label(c,'Wall',666,174,32,C.ink,'center')
  label(c,value(v.surface)+' °C',111,577,32,C.ink,'center','mono')
  label(c,value(v.surroundings)+' °C',667,577,32,C.ink,'center','mono')
  const strip=(from:number,to:number,y:number,power:number,tone:string,show:number)=>{
    const h=power*5.9
    const edge=to-Math.sign(to-from)*36
    const outline:Point[]=[[from,y-h/2],[edge,y-h/2],[edge,y-h/2-12],[to,y],[edge,y+h/2+12],[edge,y+h/2],[from,y+h/2],[from,y-h/2]]
    // The outlined scale is the ideal outgoing rate or full incident rate.
    shape(c,outline,'#e7e1d7')
    path(c,outline,C.grey,2,[7,6])
    if(show>0){
      const part=h*a
      const end=mix(from,edge,show)
      box(c,Math.min(from,end),y+h/2-part,Math.abs(end-from),part,tone)
      opacity(c,smooth(show,.91,1),()=>{
        shape(c,[[edge,y+h/2-part-8],[to,y],[edge,y+h/2+8]],tone)
      })
    }
  }
  label(c,'Ideal emission',401,209,30,C.warm,'center')
  strip(173,636,298,black,C.warm,smooth(p,.305,.47))
  opacity(c,smooth(p,.53,.63),()=>{
    label(c,'Incident from the wall',402,414,30,C.teal,'center')
    strip(636,173,497,incoming,C.teal,smooth(p,.66,.81))
  })
  const ratio=(y:number,numer:string,denom:string,tone:string,q:number)=>{
    label(c,numer,919,y-39,34,tone,'center')
    path(c,[[759,y],[1079,y]],C.ink,2.6)
    label(c,denom,919,y+40,32,C.ink,'center')
    opacity(c,q,()=>label(c,'= '+a.toFixed(2),1226,y,34,tone,'right','mono'))
  }
  ratio(278,'Emitted','Ideal at '+value(v.surface)+' °C',C.warm,smooth(p,.32,.43))
  opacity(c,smooth(p,.60,.72),()=>ratio(484,'Absorbed','Incident',C.teal,smooth(p,.76,.86)))
}

/** One ruler, two zeros. Both scales are linear and use identical intervals. */
export const absoluteScale:Illustration=(c,p,rig,v)=>{
  field(c)
  header(c,'Celsius and kelvin scales   /   equal intervals','Locate absolute zero first')
  const x=(K:number)=>100+2.9*K
  const zero=x(273.15)
  const top=239,base=333
  const start=smooth(p,.03,.26)
  box(c,x(0),top,x(380)-x(0),base-top,'#ece9e2')
  box(c,x(0),top,(zero-x(0))*start,base-top,'#ead0ae')
  for(const y of [top,base])path(c,[[x(0),y],[x(380),y]],C.ink,2.2)
  // Actual tick offsets differ. Celsius zero belongs at 273.15 K.
  for(let i=0;i<=380;i+=5){
    const len=i%50?i%10?9:15:24
    path(c,[[x(i),base],[x(i),base-len]],C.grey,i%50?1.4:2)
    const K=i-270+273.15
    if(K<=380)path(c,[[x(K),top],[x(K),top+len]],C.grey,i%50?1.4:2)
  }
  path(c,[[x(0),top-7],[x(0),base+6]],C.ink,3)
  label(c,'−273.15 °C',83,194,31,C.ink,'left','mono')
  opacity(c,start,()=>{
    path(c,[[zero,top-7],[zero,base+6]],C.ink,3)
    label(c,'0 °C',zero-24,194,31,C.ink,'center','mono')
    label(c,'273.15 K',zero-25,378,31,C.ink,'right','mono')
    label(c,'+ 273.15',512,286,34,C.ink,'center','mono')
  })
  label(c,'0 K',x(0),378,34,C.ink,'center','mono')
  for(const [k,T,name,t,tone,y] of [
    ['Ts',v.surface,'Case',.30,C.warm,474],
    ['Tw',v.surroundings,'Wall',.63,C.teal,560]
  ] as const){
    const K=result(rig,v,k).value
    const q=smooth(p,t,t+.16),pos=x(K)
    opacity(c,q,()=>{
      label(c,name,236,y,38,tone,'left','display')
      label(c,value(T)+' °C',506,y,36,tone,'right','mono')
      label(c,'+ 273.15',571,y,34,C.ink,'left','mono')
      path(c,[[pos,top-17],[pos,base+15]],tone,4)
      dot(c,pos,top,6,tone)
      dot(c,pos,base,6,tone)
      label(c,value(T)+' °C',pos+(k==='Tw'?10:0),194,29,tone,'center','mono')
      opacity(c,smooth(p,t+.10,t+.21),()=>{
        arrow(c,[815,y],[910,y],tone,'load',3,15)
        label(c,K.toFixed(2)+' K',1180,y,39,tone,'right','mono')
      })
    })
  }
}

function fourth(c:Pen,text:string,x:number,y:number,tone:string){
  const w=label(c,text,x,y,43,tone,'center','mono')
  label(c,'4',x+w/2+10,y-25,27,tone,'left','mono')
}

export const fourthPowers:Illustration=(c,p,rig,v)=>{
  field(c)
  header(c,'Net outward power   /   Stefan–Boltzmann law','Raise each temperature before subtracting')
  const K=result(rig,v,'Ts').value,W=result(rig,v,'Tw').value
  const e=smooth(p,.03,.12)
  const start=526
  label(c,'Case',648,192,32,C.warm,'center')
  label(c,'Wall',1043,192,32,C.teal,'center')
  for(const [n,x,tone] of [[K,648,C.warm],[W,1043,C.teal]] as const){
    const term='('+n.toFixed(2)+' K)'
    const w=label(c,term,x,267,43,tone,'center','mono')
    opacity(c,e,()=>label(c,'4',x+w/2+3,241,28,tone,'left','mono'))
  }
  opacity(c,smooth(p,.055,.14),()=>label(c,'−',859,267,44,C.ink,'center','mono'))
  opacity(c,smooth(p,.15,.26),()=>{
    label(c,'Net power  =',54,267,37,C.ink)
    label(c,'ε σ A',386,267,44,C.ink,'center','display')
    for(const [x,f] of [[start-32,1],[1221,-1]])path(c,[[x+f*15,215],[x,215],[x,311],[x+f*15,311]],C.ink,3)
    label(c,'ε = '+v.emissivity.toFixed(2),78,379,35,C.ink,'left','mono')
  })
  opacity(c,smooth(p,.29,.39),()=>label(c,'A = '+(v.area/1e4).toFixed(3)+' m²',355,379,35,C.ink,'left','mono'))
  opacity(c,smooth(p,.45,.57),()=>{
    const s='σ ≈ '+(stefanBoltzmann*1e8).toFixed(2)+' × 10'
    const w=label(c,s,720,379,35,C.ink,'left','mono')
    label(c,'−8',722+w,358,24,C.ink,'left','mono')
    label(c,'W/(m²·K⁴)',776+w,379,33,C.ink,'left','mono')
  })
  path(c,[[60,451],[1220,451]],C.rule,2)
  opacity(c,smooth(p,.69,.77),()=>{
    label(c,'Emitted ÷ absorbed',65,494,31,C.ink)
    fourth(c,'('+K.toFixed(2)+'/'+W.toFixed(2)+')',264,562,C.ink)
    label(c,'≈ '+((K/W)**4).toFixed(2),496,562,34,C.ink,'left','mono')
  })
  opacity(c,smooth(p,.79,.87),()=>{
    label(c,'False ratio in Celsius',726,494,31,C.warm)
    fourth(c,'('+v.surface+'/'+v.surroundings+')',816,562,C.grey)
    label(c,'≈ '+((v.surface/v.surroundings)**4).toFixed(2),1017,562,34,C.grey,'left','mono')
    path(c,[[712,587],[1211,544]],C.warm,4)
  })
}

/** Add signed rates head to tail. The lengths use the same W scale in every frame. */
export const netRadiation:Illustration=(c,p,rig,v)=>{
  field(c)
  header(c,'Net power   /   positive outward','What the case loses by radiation')
  const a=v.emissivity*mix(1,1/3,smooth(p,.42,.77))
  const state={...v,emissivity:a}
  const emit=result(rig,state,'emit').value
  const absorb=result(rig,state,'absorb').value
  const net=result(rig,state,'net').value
  const x=(W:number)=>91+W*48
  label(c,'Emissivity   '+a.toFixed(2),1212,197,34,C.ink,'right','mono')
  const show=smooth(p,.04,.24)
  path(c,[[x(0),201],[x(0),561]],C.grey,2)
  for(const [watts,y1,y2] of [[emit,250,392],[net,392,530]]){
    path(c,[[x(watts),y1],[x(watts),y2]],C.grey,2,[8,7])
  }
  for(const [name,from,to,y,color,rate] of [
    ['Emitted',0,emit,250,C.warm,emit],['Absorbed',emit,net,392,C.teal,absorb],['Net outward',0,net,530,C.ink,net]
  ] as const){
    opacity(c,name==='Net outward'?show:1,()=>{
      opacity(c,smooth(p,.42,.51),()=>path(c,[[x(from*v.emissivity/a),y],[x(to*v.emissivity/a),y]],C.steel,3,[8,9]))
      arrow(c,[x(from),y],[x(to),y],color,'load',7,23)
      label(c,name,x(from)+(from>to?-14:16),y-46,33,color,from>to?'right':'left')
      label(c,rate.toFixed(2)+' W',1216,y+6,43,color,'right','mono')
    })
  }
}
