/** Heat crosses the illustrated camera from the lower module up to its sink. */
import {contactPad} from '../../src/rigs/heat'
import type {Illustration} from '../storyboard'
import {section} from './engravedSection'
import {
  type Point, colors as C, arrow, box, dot, field, gradient, header,
  label, mix, opacity, path, shape, smooth, value
} from './pen'

const copper='#f6d6bc',steel='#e0e6e3'
const rim:Point[]=[[64,351],[88,336],[103,339],[124,321],[159,354],[177,364],[199,364],[223,328],[243,323],[255,334],[280,313],[311,320],[350,364],[364,364],[384,339],[401,350],[420,327],[431,331],[471,310],[498,350],[521,333],[558,364],[586,364],[612,330],[639,347],[660,328],[677,337]]
const pad:Point[]=[[64,394],[82,376],[103,402],[124,392],[139,399],[163,377],[177,364],[199,364],[217,386],[236,378],[251,402],[276,380],[303,393],[312,385],[328,396],[350,364],[364,364],[407,399],[421,372],[443,387],[467,359],[501,394],[518,383],[533,392],[558,364],[586,364],[599,379],[621,368],[641,396],[659,377],[677,387]]

/** Schematic constriction lines through three flat contacts, not a flux solution. */
export const asperities:Illustration=(c,p,_,v)=>{
  field(c)
  header(c,'Joint section   /   roughness enlarged','Where the surfaces touch')
  section(c,[[64,230],[677,230],...rim.toReversed()],steel,14,-1,'#a4b3af')
  section(c,[...pad,[677,493],[64,493]],copper,14,1,'#dca985')
  label(c,'Sink',65,196,36,C.teal)
  label(c,'Pad',65,536,36,C.warm)
  for(const [x,r] of [[188,11],[357,7],[572,14]]){
    path(c,[[x-r,364],[x+r,364]],C.warm,8)
    opacity(c,smooth(p,.02,.13),()=>{
      for(let i=-1;i<=1;i++) {
        const pts:Point[]=Array.from({length:49},(_,n)=>{
          const dy=120-5*n
          return [x+i*(r*.46+46*(1-Math.exp(-((dy/58)**2)))),364+dy]
        })
        path(c,pts,'#ffe5ce',6)
        path(c,pts,C.warm,2.8)
        const n=Math.round(42*smooth(p,.04,.31))
        arrow(c,pts[n],pts[n+5],C.warm,'load',3,13)
      }
    })
  }
  label(c,'Heat crosses at the contact patches.',65,587,31,C.grey)
  opacity(c,smooth(p,.19,.32),()=>{
    arrow(c,[706,364],[764,364],C.ink,'load',3,16)
    label(c,'Section model',806,197,35,C.ink,'left','display')
    box(c,806,230,412,134,steel)
    box(c,806,364,412,129,copper)
    path(c,[[806,230],[1218,230],[1218,493],[806,493],[806,230]],C.ink,3)
    path(c,[[806,364],[1218,364]],C.warm,6)
    label(c,'Sink',833,291,34,C.teal)
    label(c,value(v.sink)+' °C',1191,291,34,C.teal,'right','mono')
    label(c,'Pad',833,408,34,C.ink)
    opacity(c,smooth(p,.48,.58),()=>label(c,'k = '+v.k.toFixed(2)+' W/(m·K)',833,458,31,C.ink,'left','mono'))
    opacity(c,smooth(p,.70,.83),()=>{
      path(c,[[1181,364],[1240,364],[1240,547],[1199,547]],C.warm,2.5)
      dot(c,1181,364,7,C.warm)
      label(c,'Joint',807,547,33,C.warm)
      label(c,v.contact.toFixed(2)+' K/W',1177,547,36,C.warm,'right','mono')
    })
  })
}

/** The footprint sets A. The witness lines pick out only the normal distance L. */
export const padUnits:Illustration=(c,p,_,v)=>{
  field(c)
  header(c,'Conduction   /   thickness enlarged','Resistance through the pad')
  const q=smooth(p,.28,.39)
  const a:Point=[66,330],b:Point=[270,220],d:Point=[367,445],e:Point=[571,335]
  const h=54
  const lower=([x,y]:Point):Point=>[x,y+h]
  section(c,[a,d,lower(d),lower(a)],'#e99262',11,0.67,'#bf633e')
  section(c,[d,e,lower(e),lower(d)],'#c86643',11,-.7,'#913716')
  shape(c,[a,b,e,d],gradient(c,230,220,102,240,'#f5ccb1','#f19c6d'),C.ink,3.5)
  const edge=(u:number,w:number):Point=>[a[0]+(b[0]-a[0])*u+(d[0]-a[0])*w,a[1]+(b[1]-a[1])*u+(d[1]-a[1])*w]
  for(let i=1;i<10;i++){
    path(c,[edge(i/10,0),edge(i/10,1)],'#dc865c',1.2)
    path(c,[edge(0,i/10),edge(1,i/10)],'#dc865c',1.2)
  }
  dot(c,322,334,7,C.ink)
  path(c,[[322,334],[417,226],[633,226]],C.ink,2.2)
  label(c,'A = '+value(v.area)+' cm²',530,197,32,C.ink,'center','mono')
  for(const y of [335,335+h])path(c,[[571,y],[637,y]],C.ink,2)
  arrow(c,[611,335],[611,335+h],C.ink,'dimension',2.8,13)
  path(c,[[611,393],[611,552],[558,552]],C.ink,2)
  label(c,'L = '+value(v.thickness)+' mm',544,552,33,C.warm,'right','mono')
  const L=(v.thickness/1000).toFixed(3),A=(v.area/1e4).toFixed(3)
  label(c,'L',717,233,42,C.warm,'left','display')
  label(c,'A',717,304,42,C.ink,'left','display')
  for(const [i,l,r,tone] of [[0,value(v.thickness)+' mm',L+' m',C.warm],[1,value(v.area)+' cm²',A+' m²',C.ink]] as const){
    const y=233+i*71
    label(c,l,968,y,33,tone,'right','mono')
    opacity(c,q,()=>{
      arrow(c,[991,y],[1031,y],C.grey,'load',2.5,11)
      label(c,r,1229,y,33,tone,'right','mono')
    })
  }
  opacity(c,smooth(p,.54,.63),()=>{
    path(c,[[697,357],[1230,357]],C.rule,2)
    label(c,'R',719,451,46,C.ink,'left','display')
    label(c,'=',813,451,42,C.ink,'center','mono')
    label(c,'L',925,415,39,C.warm,'center','display')
    path(c,[[866,451],[984,451]],C.ink,3)
    label(c,'k A',925,485,39,C.ink,'center','display')
    opacity(c,smooth(p,.62,.71),()=>{
      label(c,'=',1021,451,36,C.ink,'center','mono')
      label(c,L,1142,419,33,C.warm,'center','mono')
      path(c,[[1052,451],[1232,451]],C.ink,2.5)
      label(c,value(v.k)+'×'+A,1142,486,31,C.ink,'center','mono')
    })
    opacity(c,smooth(p,.79,.86),()=>{
      label(c,'R = '+contactPad(v).bulk.toFixed(2)+' K/W',967,573,43,C.warm,'center','mono')
    })
  })
}

/** Keep the plotted temperature scale fixed while conductivity doubles. */
export const seriesDrop:Illustration=(c,p,_,v)=>{
  field(c)
  header(c,'Steady operation   /   one path','The same watts cross both layers')
  const old=contactPad(v)
  const k=mix(v.k,2*v.k,smooth(p,.61,.78))
  const {bulk,total}=contactPad({...v,k})
  const joint=v.contact*v.power,oldDrop=old.bulk*v.power,drop=bulk*v.power
  const y=(t:number)=>505-276*t/(old.total*v.power)
  const point:Point=[108,y(total*v.power)],seam:Point=[447,y(joint)]
  const t=v.sink+v.power*total
  for(const n of [0,joint,joint+oldDrop]){
    path(c,[[105,y(n)],[657,y(n)]],C.rule,1.8,[6,8])
    label(c,value(v.sink+n),83,y(n),32,C.grey,'right','mono')
  }
  label(c,'°C',83,180,31,C.grey,'right','mono')
  path(c,[[108,202],[108,505],[666,505]],C.grey,2)
  opacity(c,smooth(p,.61,.69),()=>path(c,[[108,y(joint+oldDrop)],seam],C.violet,2.5,[9,9]))
  path(c,[point,seam],C.violet,6)
  path(c,[seam,[447,505]],C.warm,7)
  path(c,[[447,505],[666,505]],C.teal,6)
  for(const [x,h] of [point,seam,[447,505]]){dot(c,x,h,9);dot(c,x,h,5,C.paper)}
  label(c,'Pad   '+value(drop,1)+' K',292,191,31,C.violet,'center','mono')
  label(c,'Joint',470,372,32,C.warm)
  opacity(c,smooth(p,.46,.52),()=>label(c,value(joint)+' K',468,423,37,C.warm,'left','mono'))
  for(const [x,s] of [[108,'Module'],[447,'Seam'],[666,'Sink']] as const)label(c,s,x,552,29,C.ink,'center')
  const x=777
  label(c,'Through the pad',x,214,34,C.ink)
  label(c,value(v.power)+' W',1212,214,38,C.ink,'right','mono')
  opacity(c,smooth(p,.20,.27),()=>{
    label(c,'Across the joint',x,281,34,C.ink)
    label(c,value(v.power)+' W',1212,281,38,C.ink,'right','mono')
    path(c,[[x,320],[1215,320]],C.rule,2)
    opacity(c,smooth(p,.34,.45),()=>label(c,value(v.power)+' W × '+v.contact.toFixed(2)+' K/W',x,365,35,C.warm,'left','mono'))
    opacity(c,smooth(p,.46,.53),()=>label(c,'= '+value(joint)+' K',x,413,37,C.warm,'left','mono'))
  })
  opacity(c,smooth(p,.56,.62),()=>label(c,'k = '+k.toFixed(2)+' W/(m·K)',x,493,34,C.violet,'left','mono'))
  opacity(c,smooth(p,.76,.82),()=>label(c,'Module  '+value(t,1)+' °C',x,558,41,C.ink,'left','mono'))
}

/** A fastener bridges the pad, with clearance above and engagement below. */
export const heatBridge:Illustration=(c,p,_,v)=>{
  field(c)
  header(c,'Alternative layout   /   section','A screw beside the pad')
  section(c,[[62,242],[493,242],[493,312],[62,312]],steel,12,1,'#95a5a1')
  section(c,[[555,242],[672,242],[672,312],[555,312]],steel,12,1,'#95a5a1')
  const thread:Point[]=Array.from({length:9},(_,i)=>[i%2?542:549,425+i*10])
  const threadL=thread.map(([x,y]):Point=>[1048-x,y])
  section(c,[[62,425],...threadL,[499,524],[524,539],[549,524],...thread.toReversed(),[672,425],[672,565],[62,565]],'#f1e1c9',13,-1,'#b4a789')
  section(c,[[123,312],[405,312],[405,425],[123,425]],copper,14,1,'#e0a782')
  path(c,[[123,312],[405,312]],C.warm,6)
  shape(c,[[501,242],[547,242],[547,412],...thread,[541,513],[507,513],...threadL.toReversed(),[501,412]],gradient(c,499,0,50,0,'#adaca4','#faf7ef','#bebdb3'),C.ink,2.5)
  for(let i=0;i<=3;i++)path(c,[[505,435+20*i],[543,429+20*i]],C.grey,1.5)
  shape(c,[[472,242],[472,194],[478,188],[570,188],[576,194],[576,242]],gradient(c,472,0,104,0,'#c6c8bf','#faf7ef','#abaea4'),C.ink,3)
  path(c,[[506,188],[506,214],[542,214],[542,188]],C.grey,2,[5,4])
  opacity(c,smooth(p,.03,.18),()=>{
    path(c,[[472,242],[493,242]],C.warm,5)
    path(c,[[555,242],[576,242]],C.warm,5)
    for(const points of [thread,threadL])path(c,points,C.warm,3)
  })
  label(c,'Sink',83,205,34,C.teal)
  label(c,'Pad',156,371,34,C.ink)
  label(c,'Module',83,527,32,C.ink)
  label(c,'Screw',638,360,30,C.ink,'center')
  path(c,[[552,359],[585,359]],C.ink,2)
  label(c,'Input',777,239,36,C.ink)
  label(c,value(v.power)+' W',1196,239,44,C.ink,'right','mono')
  path(c,[[777,287],[1198,287]],C.rule,2)
  opacity(c,smooth(p,.34,.43)*(1-smooth(p,.57,.66)),()=>{
    label(c,'How much goes',777,376,42,C.ink,'left','display')
    label(c,'through the pad?',777,433,42,C.ink,'left','display')
  })
  opacity(c,smooth(p,.64,.78),()=>{
    // Enter at the threaded joint and leave through the bearing face.
    // The wall of the clearance hole carries none of this branch.
    path(c,[[315,478],[315,271]],C.paper,12)
    arrow(c,[315,478],[315,271],C.warm,'load',5,20)
    const bypass:Point[]=[[624,475],[524,475],[524,228],[565,228]]
    path(c,[...bypass,[565,291]],C.paper,11)
    path(c,bypass,C.warm,5)
    arrow(c,[565,228],[565,291],C.warm,'load',5,18)
    label(c,'Pad share',777,355,40,C.warm)
    label(c,'+ screw share',777,422,40,C.warm)
    label(c,'= '+value(v.power)+' W',777,503,44,C.ink,'left','mono')
  })
}
