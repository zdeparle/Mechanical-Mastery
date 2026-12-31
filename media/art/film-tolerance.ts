import { accent, gold, ink, mint, muted, paper, part, type Plate, tau, wash } from '../../src/rigs/plate'
import { carriageTrial, fitLimits, printBudget, toleranceStack, trialEvidence } from '../../src/rigs/judgment'
import type { Point, Values } from '../../src/rigs/types'
import type { Illustration } from '../storyboard'
import { mix, opacity, smooth, value } from './pen'
import { sheet } from './film-bench'

const body='#F88A68',salmon='#F9C6AD',cool='#D7EAE3'
const fitAt=(v:Values,T=20)=>fitLimits(.001*v.slot,.001*v.slotTol,.001*v.width,.001*v.tolerance,T)
const mm=(m:number,n=3)=>value(m*1000,n)+' mm'
const um=(m:number,n=2)=>value(m*1e6,n)+' µm'
const signed=(n:number,places=3)=>(n>0?'+':'')+value(n,places)

/** A cut through machined metal or layered printed material. */
function section(p:Plate,x:number,y:number,w:number,h:number,printed=false){
  const face:Point[]=[[x,y],[x+w,y],[x+w,y+h],[x,y+h]]
  p.face(face,printed?body:wash,printed?6:7,printed?1.13:-.96,2.3)
}

function screw(p:Plate,x:number,y:number,r:number){
  p.circle(x,y,r,paper,ink,2.1)
  p.circle(x,y,r*.76,paper,ink,1.4)
  p.bolt(x,y,r*.61,.35)
}

function openingMark(p:Plate,x:number,y:number,q=1){
  p.line(x-25*q,y,x+25*q,y,muted,1.5,[16,4,2,4])
  p.line(x,y-25*q,x,y+25*q,muted,1.5,[16,4,2,4])
}

/** Top view aligned at the left datum. Stop the motion at first contact
 * rather than showing the two undeformed bodies passing into each other.
 */
function slideView(p:Plate,v:Values,u:number){
  const z0=fitAt(v),change=fitAt(v,21).nominal-z0.nominal
  const T=20-z0.nominal/change*u,z=fitAt(v,T)
  const s=5.32,x=331,y=391,h=76*s,w=64*s,slot=z.opening*1000*s
  const l=x-slot/2,r=x+slot/2,X=l+z.width*1000*s
  const b=y+Math.sin(tau*(.8+1.2*u))*69
  p.box(x-w/2,y-h/2,w,h,paper,ink,0,2)
  p.line(x,y-h/2,x,y+h/2,muted,1.5,[15,5,2,5])
  for(const side of [-1,1]){
    const u=side<0?x-w/2:r,d=(w-slot)/2
    p.box(u,y-h/2,d,h,p.steel(u,0,d,true),ink,0,2.4)
    for(const i of [.15,.85])p.line(u+d*i,y-h/2+3,u+d*i,y+h/2-3,muted,1.3)
    for(const j of [-1,0,1])screw(p,u+d/2,y+j*30*s,15)
    for(const j of [-1,1])p.circle(x+side*16*s,y+j*31*s,10,ink,ink,1.7)
  }
  p.box(l,b-23*s,X-l,46*s,body,ink,0,2.4)
  for(const i of [4,8])p.box(l+i,b-23*s+i,X-l-2*i,46*s-2*i,'#00000000',accent,0,1.5)
  p.circle((l+X)/2,b,48,part,ink,2)
  p.circle((l+X)/2,b,41,body,ink,1.7)
  openingMark(p,(l+X)/2,b,2.5)
  for(const i of [-1,1])for(const j of [-1,1]){
    p.circle(x+i*12*s,b+j*18.6*s,14,paper,ink,1.7)
    p.circle(x+i*12*s,b+j*18.6*s,10,ink)
  }
  p.circle((l+X)/2,b,21,paper,ink,2)
  p.circle((l+X)/2,b,15,ink)
  p.circle(X,b,17,'#FAF7EF66',accent,2.6)
  for(const width of [7,2])p.path([[X+17,b],[564,b],[639,386],[700,386]],width>3?paper:accent,width)
  // Compare the two datums on one common magnified scale.
  const wall=936+3000000*(z.opening-z0.opening),edge=wall-3000000*z.nominal
  p.text('Right edges at higher magnification',919,200,muted,28)
  section(p,677,264,edge-677,70,true)
  section(p,wall,433,1168-wall,70)
  p.line(edge,334,edge,436,accent,2.7)
  p.line(wall,331,wall,433,ink,2.7)
  p.dim(edge,384,wall,384,'',mint)
  p.text('Tongue',683,236,accent,26,'left')
  p.text('Guide',1160,536,ink,26,'right')
  if(u>=1){
    p.circle(wall,384,9,part,ink,2)
    p.text('Right edge touches',917,588,accent,32)
  }else p.text('Free to slide',917,588,mint,32)
}

export const fitCuts:Record<string,Illustration>={
  warming(c,t,_rig,v){
    const p=sheet(c,'Free expansion','How can two growing parts lose clearance?')
    slideView(p,v,smooth(t,.01,.78))
  },
  play(c,t,_rig,v){
    const p=sheet(c,'Clearance at 20 °C  /  Gaps enlarged','Count the empty space once')
    const z=fitAt(v),l=229,r=1051,full=z.nominal*1e6
    const fraction=.5+.5*smooth(t,.40,.60)-smooth(t,.66,.94)
    const a=full*fraction,b=full-a,L=l+2.8*a,R=r-2.8*b
    p.line(l,188,l,260,ink,1.6)
    p.line(r,188,r,260,ink,1.6)
    p.dim(l,207,r,207,'Opening   '+v.slot.toFixed(2)+' mm')
    p.face([[106,262],[l,262],[l,396],[r,396],[r,262],[1174,262],[1174,449],[106,449]],wash,7,-.94,2.5)
    p.box(l,262,L-l,134,cool)
    p.box(R,262,r-R,134,cool)
    section(p,L,261,R-L,135,true)
    p.dim(L,326,R,326,'Tongue   '+v.width.toFixed(2)+' mm')
    for(const [gap,x,where] of [[a,l+1.4*a,249],[b,r-1.4*b,1031]]){
      if(gap>.1){
        p.path([[x,357],[x,463],[where,483]],paper,6)
        p.path([[x,357],[x,463],[where,483]],mint,2)
        p.circle(x,357,5,mint)
      }
      p.value(value(gap,1)+' µm',where,514,mint,33)
    }
    opacity(c,smooth(t,.19,.39),()=>{
      p.value('Full gap   '+mm(z.nominal)+'   =   '+value(full)+' µm',640,588,ink,36)
    })
  },
  tight(c,t,_rig,v){
    const p=sheet(c,'Room-temperature limits','Bring the two tightest sizes together')
    const x=(d:number)=>764+(d-40)*3750
    const open=v.slot-v.slotTol*smooth(t,.01,.23),width=v.width+v.tolerance*smooth(t,.25,.53)
    const X=x(open),D=x(width)
    p.value('Opening',85,250,ink,32,'left')
    p.value(value(open,3)+' mm',85,302,ink,37,'left')
    p.value('Tongue',85,434,accent,32,'left')
    p.value(value(width,3)+' mm',85,486,accent,37,'left')
    section(p,X,220,1173-X,96)
    section(p,405,422,D-405,96,true)
    for(const [n,y] of [[v.slot,220],[v.width,422]]){
      p.line(x(n),y-22,x(n),y+111,paper,5)
      p.line(x(n),y-22,x(n),y+111,muted,2.4,[9,6])
    }
    p.line(X,316,X,383,ink,2.5)
    p.line(D,353,D,422,accent,2.5)
    p.line(404,369,1171,369,muted,1.5)
    p.circle(D,369,7,part,ink)
    p.circle(X,369,7,paper,ink)
    p.text('The broken lines mark the nominal sizes. Both left faces share a datum.',640,588,muted,28)
  },
  gain(c,t,_rig,v){
    const p=sheet(c,'Free expansion','How much of the original gap is left?')
    const T=mix(20,v.temperature,smooth(t,.07,.75)),a=fitAt(v),b=fitAt(v,T)
    const left=353,k=4.44e6
    const slot=left+(b.opening-a.width)*k,tongue=left+(b.width-a.width)*k
    const initial=left+a.nominal*k
    p.value(value(T,1)+' °C',98,203,ink,35,'left')
    p.dim(left,204,initial,204,'')
    p.value(um(a.nominal)+' at 20 °C',initial+38,204,muted,28,'left')
    for(const [label,y,x,X,rate,color] of [
      ['Opening',305,initial,slot,23,mint],
      ['Tongue',448,left,tongue,80,accent]
    ] as const){
      p.text(label,98,y-15,ink,33,'left')
      p.value(rate+' ppm/K',98,y+29,muted,26,'left')
      p.line(x,y-64,x,y+65,muted,1.6,[8,4])
      p.box(x,y-30,X-x,60,label==='Tongue'?salmon:cool,ink,0,2)
      p.line(X,y-39,X,y+39,color,4)
      p.value(um((X-x)/k,1),1179,y,color,35,'right')
    }
    p.line(slot,344,slot,397,ink,2)
    p.line(tongue,360,tongue,410,ink,2)
    p.dim(slot,382,tongue,382,'',b.nominal>0?mint:accent)
    p.line(96,526,1180,526,ink,1.7)
    p.value('Gap   '+signed(b.nominal*1e6,2)+' µm',640,580,b.nominal>0?mint:accent,39)
  }
}


/** The indicator and calibration marks refer to one particular slide.
 * Use micrometers internally for this enlarged fragment of its scale.
 */
function gaugeWindow(p:Plate,v:Values,t:number,solution:boolean){
  const z=toleranceStack(v),limit=100,x=(n:number)=>73+(n-60)*11.3
  const y=356,raw=x(v.reading*1000),mark=x(z.corrected*1e6)
  p.box(x(limit),y-17,x(160)-x(limit),123,cool)
  p.line(x(60),y,x(160),y,ink,2.8)
  for(let i=60;i<=160;i++){
    p.line(x(i),y,x(i),y+(i%10?i%5?10:19:31),ink,i%10?1.3:2.2)
    if(i%10===0)p.value((i/1000).toFixed(2),x(i),y+61,ink,26)
  }
  p.line(x(limit),y-135,x(limit),y+33,mint,2.8,[10,6])
  p.line(x(limit),y+87,x(limit),y+110,mint,2.8,[10,6])
  p.text('Minimum',x(limit)-23,245,mint,28,'right')
  p.value('0.10 mm',x(limit)-23,288,mint,31,'right')
  const u=solution?1:smooth(t,.22,.62)
  p.line(raw,194,raw,y,muted,2.3,[8,4])
  p.value(value(v.reading)+' mm indicated',raw+27,198,muted,28,'left')
  if(u>0)p.arrow(raw,277,mix(raw,mark,u),277,'load',4.1)
  p.circle(mix(raw,mark,u),y,10,part,ink,2.2)
  p.value('−'+value(v.bias)+' mm',raw+27,278,accent,31,'left')
  if(!solution){
    p.text('After the bias correction',89,521,ink,33,'left')
    p.value(value(v.reading)+' mm − '+value(v.bias)+' mm',89,578,accent,35,'left')
    p.alpha(smooth(t,.62,.87),()=>{
      p.text('Remaining error',736,521,ink,33,'left')
      p.value('±'+value(v.uncertainty)+' mm',736,578,ink,35,'left')
    })
  }else{
    const half=v.uncertainty*1000*smooth(t,.14,.56),l=x(z.corrected*1e6-half),r=x(z.corrected*1e6+half)
    const split=x(limit)
    p.value(mm(z.corrected)+' corrected',mark-57,187,ink,30,'right')
    p.line(mark,208,mark,y-15,accent,1.8,[7,5])
    p.line(l,486,r,486,ink,12)
    if(l<split)p.line(l,486,split,486,part,12)
    for(const q of [l,r])p.line(q,465,q,507,ink,3.3)
    p.line(mark,y+85,mark,511,accent,3.1)
    p.alpha(smooth(t,.37,.63),()=>{
      p.value(mm(z.lower),l,554,accent,35)
      p.value(mm(z.upper),r,554,ink,35)
    })
  }
}

export const stackCuts:Record<string,Illustration>={
  components(c,t,_rig,v){
    const p=sheet(c,'Nominal dimensions','Trace a line between the two frame datums')
    const left=124,k=19.85,right=left+52*k,w=6*k,width=v.width*k
    const z=toleranceStack(v)
    const a=smooth(t,.07,.24),b=smooth(t,.20,.41),d=smooth(t,.34,.57)
    const low=left+w,high=low+width
    for(const x of [left,right])p.line(x,187,x,447,ink,2.6)
    p.dim(left,204,right,204,'Frame span   52.00 mm')
    section(p,left-43,262,43,126)
    section(p,right,262,43,126)
    p.line(left,325,mix(left,right,a),325,muted,2,[19,7,3,7])
    opacity(c,b,()=>{
      for(const x of [left,right-w]){
        p.box(x,263,w,124,p.steel(x,0,w,true),ink,0,2.5)
        p.line(x,388,x,447,muted,1.8)
        p.line(x+w,388,x+w,447,muted,1.8)
        p.dim(x,420,x+w,420,'')
        p.value('6.00',x+w/2,468,ink,28)
        screw(p,x+w/2,325,30)
      }
    })
    opacity(c,d,()=>{
      section(p,low,245,width,143,true)
      p.dim(low,325,high,325,'Tongue   '+v.width.toFixed(2)+' mm')
      p.box(high,245,right-w-high,142,mint)
      p.line(high+2.5,390,high+2.5,445,mint,2.2)
      p.line(919,445,high+2.5,445,mint,2.2)
      p.value(mm(z.nominal),896,446,mint,31,'right')
    })
    p.alpha(smooth(t,.46,.68),()=>{
      p.value('52.00 − 6.00 − '+v.width.toFixed(2)+' − 6.00 = '+mm(z.nominal),640,528,ink,34)
    })
    p.alpha(smooth(t,.68,.91),()=>{
      p.value('Frame ±'+v.frame+'     Each strip ±'+v.strip+'     Tongue ±'+v.tolerance+' mm',643,593,muted,27)
    })
  },
  consumed(c,t,_rig,v){
    const p=sheet(c,'Worst case','Every tolerance can take away clearance')
    const z=toleranceStack(v),start=z.nominal*1e6,k=2.02,B=386
    const x=(microns:number)=>B+microns*k
    const rows=[['Frame',v.frame],['Left strip',v.strip],['Right strip',v.strip],['Tongue',v.tolerance]] as const
    p.text('Nominal',87,199,muted,30,'left')
    p.box(B,184,start*k,30,cool,ink,0,2)
    p.value(value(start)+' µm',1191,199,ink,31,'right')
    let remaining=start
    for(const [i,[name,tolerance]] of rows.entries()){
      const a=smooth(t,.14*i,.14*i+.17),taken=Math.round(1000*tolerance*a)
      const next=remaining-taken,y=267+66*i
      p.line(x(remaining),y-53,x(remaining),y,muted,1.5,[5,5])
      p.text(name,87,y+15,ink,29,'left')
      if(taken>0)p.value('−'+value(taken)+' µm',B-25,y+15,accent,27,'right')
      p.box(B,y,(next)*k,30,cool,ink,0,1.8)
      p.box(x(next),y,x(remaining)-x(next),30,salmon,ink,0,2)
      if(i===3&&a>.01)p.hatch([[x(next),y],[x(remaining),y],[x(remaining),y+30],[x(next),y+30]],6,-1.15,ink,1.3)
      p.value(value(next,0)+' µm',1191,y+15,i===3?mint:ink,31,'right')
      remaining=next
    }
    p.alpha(smooth(t,.66,.91),()=>{
      p.line(85,537,1190,537,muted,1.7)
      p.value('Allowed by the drawing   '+mm(z.min)+' to '+mm(z.max),640,590,ink,33)
    })
  },
  bias(c,t,_rig,v){
    gaugeWindow(sheet(c,'Simulated gauge','A positive bias makes the reading too high'),v,t,false)
  },
  interval(c,t,_rig,v){
    gaugeWindow(sheet(c,'Simulated gauge','The error interval crosses the lower limit'),v,t,true)
  },
  comparison(c,t,_rig,v){
    const z=toleranceStack(v)
    const p=sheet(c,'Evidence at 20 °C',z.consistent?'One slide passes, but the drawing allows too little clearance':'The reading conflicts with the drawing')
    const x=(m:number)=>438+m*1560000
    const row=(title:string,y:number,a:number,b:number,color:string,reveal:number)=>{
      p.text(title,83,y-17,ink,30,'left')
      p.value(value(a*1000)+' to '+value(b*1000)+' mm',83,y+28,color,27,'left')
      const l=x(mix((a+b)/2,a,reveal)),r=x(mix((a+b)/2,b,reveal))
      p.line(l,y,r,y,color,9)
      for(const u of [l,r])p.line(u,y-16,u,y+16,color,3.4)
    }
    p.box(x(.0001),177,x(.00045)-x(.0001),349,cool)
    for(let i=0;i<=9;i++){
      const pos=x(.00005*i)
      p.line(pos,182,pos,534,i===2||i===9?mint:muted,i===2||i===9?2.2:1,[7,6])
      if(!(i%2)||i===9)p.value((.05*i).toFixed(2),pos,570,ink,25)
    }
    row('Requirement',234,.0001,.00045,mint,1)
    row('Drawing',360,z.min,z.max,ink,smooth(t,.01,.38))
    row('Inspected slide',487,z.lower,z.upper,accent,smooth(t,.16,.53))
    if(!z.consistent)p.alpha(smooth(t,.50,.87),()=>{
      p.line(x(z.upper),487,x(z.upper),422,accent,2)
      p.line(x(z.min),360,x(z.min),422,ink,2)
      p.dim(x(z.upper),422,x(z.min),422,'',accent)
      p.value(mm(z.min-z.upper)+' apart',658,423,accent,29,'left')
    })
  }
}


/** A section based on the same 13 mm body and 10 mm recess as the live
 * assembly. The width budget refers to the finished part at 20 °C.
 */
function pocketSection(p:Plate,v:Values,t:number){
  const z=printBudget(v),s=23.5,width=z.wall*2000+v.pocket
  const first=640-width*s/2,last=1280-first,A=640-v.pocket*s/2,B=1280-A
  const top=237,bottom=top+13*s,floor=top+10*s
  p.face([[first,top],[A,top],[A,floor],[B,floor],[B,top],[last,top],[last,bottom],[first,bottom]],body,7,1.12,2.5)
  p.line(640,223,640,557,muted,1.7,[17,5,2,5])
  for(const x of [first,last])p.line(x,177,x,top,ink,2)
  p.dim(first,192,last,192,'Minimum   '+value(width,4)+' mm')
  p.dim(A,295,B,295,'Maximum pocket   '+v.pocket.toFixed(2)+' mm')
  const u=smooth(t,.21,.48)
  p.alpha(u,()=>{
    p.box(605,342,72,50,paper)
    p.value(value(width,4)+' − '+v.pocket.toFixed(2)+' = '+mm(z.wall*2,4),640,370,ink,34)
  })
  p.alpha(smooth(t,.52,.86),()=>{
    for(const i of [-1,1])p.arrow(640+i*45,418,640+i*410,418,'reaction',4)
    for(const [a,b] of [[first,A],[B,last]]){
      p.dim(a,400,b,400,'',ink)
      p.line(a+1,top+4,a+1,bottom-3,ink,1.7)
    }
    p.value('Each centered wall gets half.',640,592,muted,30)
  })
}

export const printCuts:Record<string,Illustration>={
  shrink(c,t,_rig,v){
    const p=sheet(c,'Outside width  /  Right edge enlarged','Shrink the print, then apply the width bound')
    const s=smooth(t,.29,.60),u=smooth(t,.65,.90)
    const width=printBudget(v,s).width,small=width-.001*v.tolerance*u
    const edge=(m:number)=>602+(m*1000-39.6)*1800
    const row=(i:number,tag:string,number:number,fill:string)=>{
      const y=235+131*i,x=edge(number)
      p.text(tag,90,y-16,ink,30,'left')
      p.value(mm(number,4),90,y+29,fill===salmon?accent:ink,34,'left')
      p.box(438,y-31,x-438,62,fill,ink,0,2.1)
      // A jagged break explicitly omits the 39.5 mm common run.
      p.path([[423,y-39],[448,y-17],[428,y+5],[450,y+20],[422,y+41]],paper,20)
      p.path([[438,y-31],[456,y-17],[438,y+4],[457,y+17],[438,y+31]],ink,2.4)
      p.line(x,y-48,x,y+48,ink,2.6)
      if(i<2)p.line(x,y+48,x,y+105,muted,1.5,[6,6])
    }
    row(0,'CAD file',v.cad*.001,wash)
    p.alpha(smooth(t,.22,.40),()=>row(1,'Mean width',width,cool))
    p.alpha(smooth(t,.6,.72),()=>row(2,'Lower limit',small,salmon))
    p.alpha(smooth(t,.56,.72),()=>{
      p.value('× '+value(1-v.shrink/100,3),1023,361,ink,33)
    })
    p.alpha(smooth(t,.85,.96),()=>{
      p.value('− '+v.tolerance+' mm',1023,492,accent,33)
    })
    p.text('The pocket and the path pitch already refer to finished sizes.',640,588,muted,29)
  },
  split(c,t,_rig,v){
    pocketSection(sheet(c,'Transverse section','Split the material left beside the pocket'),v,t)
  },
  tracks(c,t,_rig,v){
    const p=sheet(c,'Four equal pitches  /  Plan view','The fourth path runs into the pocket')
    const z=printBudget(v),end=1115,k=479000,wall=end-k*z.wall,need=end-k*z.required
    const pitch=v.bead*k*.001
    p.line(wall,178,wall,503,ink,2.8)
    p.line(end,178,end,503,ink,2.8)
    p.dim(wall,198,end,198,'Wall   '+mm(z.wall,5))
    p.box(wall,244,end-wall,188,wash,ink,0,2.4)
    p.text('Pocket',81,335,ink,29,'left')
    for(let i=0;i<v.paths;i++){
      const r=end-pitch*i,x=r-pitch/2
      const a=smooth(t,.024+.126*i,.262+.126*i),y=mix(246,430,a)
      p.box(r-pitch,246,pitch,184,paper,ink,0,1.5)
      if(a>0)p.box(r-pitch,246,pitch,y-246,salmon,ink,0,1.6)
      p.line(x,251,x,426,accent,2.4,[10,6])
      if(a>0&&a<1)p.circle(x,y,10,part,ink,2.2)
      p.value(String(i+1),x+pitch*.3,393,ink,30)
    }
    p.alpha(smooth(t,.54,.76),()=>{
      p.hatch([[need,244],[wall,244],[wall,432],[need,432]],7,-1.1,accent,2.5)
      p.line(wall,236,wall,442,ink,3.2)
      p.dim(need,480,end,480,v.paths+' × '+v.bead+' = '+mm(z.required),accent)
    })
    p.alpha(smooth(t,.63,.91),()=>{
      p.value('Short by '+um(-z.margin),640,572,accent,39)
    })
  },
  fitMargin(c,t,_rig,v){
    const p=sheet(c,'Minimum running clearance','The widest tongue faces the narrowest slot')
    const k=3.07,zero=442,min=100
    const target=printBudget(v),before=printBudget({...v,cad:v.cad-.2})
    const row=(i:number,cad:number,m:number)=>{
      const y=277+i*155,w=m*1e6*k
      p.text(value(cad,2)+' mm in CAD',79,y-19,ink,30,'left')
      p.value(mm(m,4),79,y+30,m<.0001?accent:mint,36,'left')
      p.box(zero,y-33,w,66,m<.0001?part:cool,ink,0,2.5)
      p.line(zero+w,y-45,zero+w,y+45,m<.0001?accent:mint,3)
    }
    p.line(zero,179,zero,526,ink,2.3)
    row(0,v.cad-.2,before.gap.min)
    opacity(c,smooth(t,.01,.23),()=>row(1,v.cad,target.gap.min))
    const limit=zero+min*k
    p.line(limit,209,limit,550,ink,2.1,[8,6])
    p.value('0.10 mm required',limit,187,ink,30)
    p.alpha(smooth(t,.23,.62),()=>{
      const x=zero+target.gap.min*1e6*k
      p.dim(x,495,limit,495,'',accent)
      p.value(um(target.gap.min,1)+' left',599,425,accent,34)
      p.value('Short by '+um(.0001-target.gap.min,1),640,587,accent,35)
    })
  },
  limit(c,t,_rig,v){
    const p=sheet(c,'Discrete settings','Divide the available width into equal pitches')
    const z=printBudget(v),cap=z.wall*1000/v.paths
    const x=(pitch:number)=>131+(pitch-.40)*20100
    const left=x(.40),right=x(.45),upper=x(cap)
    p.dim(left,202,right,202,mm(z.wall,5)+' for all paths')
    p.box(left,239,right-left,83,salmon,ink,0,2.5)
    for(let i=1;i<v.paths;i++){
      const a=mix(left,right,i/v.paths)
      p.line(a,239,a,239+83*smooth(t,.03*i,.25+.03*i),ink,2.7)
    }
    opacity(c,smooth(t,.23,.41),()=>{
      p.value(value(z.wall*1000,5)+' / '+v.paths+' = '+value(cap,7)+' mm per path',640,376,ink,33)
    })
    opacity(c,smooth(t,.39,.74),()=>{
      p.line(left,500,right,500,muted,2)
      p.box(left,480,upper-left,40,cool,mint,1,2.3)
      p.line(upper,454,upper,525,part,3.2)
      p.text('Upper bound',upper,432,accent,27,'center')
      for(let j=40;j<=45;j++){
        const pos=x(j/100)
        p.line(pos,493,pos,524,ink,2.2)
        p.value((j/100).toFixed(2),pos,553,ink,28)
      }
      p.text('Available pitch settings in millimeters',638,603,muted,26)
    })
  },
  offset(c,t,_rig,v){
    const p=sheet(c,'Example offset  /  Pocket shortened in view','A shifted pocket leaves unequal walls')
    const z=printBudget(v),k=200000,delta=.00005*smooth(t,.12,.80)
    const a=115,b=1165,y=259
    const x=a+k*(z.wall+delta),X=b-k*(z.wall-delta)
    for(const [l,r,edge,gap] of [[a,x,a+k*z.required,z.margin+delta],[X,b,b-k*z.required,z.margin-delta]]){
      section(p,l,y,r-l,152,true)
      p.dim(l,y-56,r,y-56,mm((r-l)/k,5))
      for(const i of [l,r])p.line(i,y-68,i,y,ink,1.9)
      p.line(edge,y,edge,459,ink,2.3,[9,5])
      p.line(l,435,r,435,ink,1.7)
      const q=l===a?l:r
      for(let i=0;i<v.paths;i++){
        const t1=mix(q,edge,i/v.paths),t2=mix(q,edge,(i+1)/v.paths)
        p.box(Math.min(t1,t2),296,Math.abs(t2-t1),78,salmon,ink,0,1.7)
      }
      p.line(r,y,r,411,ink,2.8)
      p.line(l,y,l,411,ink,2.8)
      p.text('Path margin',.5*(l+r),476,muted,28)
      p.value(signed(gap*1e6,2)+' µm',.5*(l+r),528,gap<0?accent:mint,35)
    }
    for(const dx of [0,29])p.line(594+dx,434,656+dx,384,muted,2)
    p.text('Pocket',640,266,ink,30)
    p.arrow(552,340,729,340,'motion',4.2)
    p.value('Offset   '+um(delta,2)+' to the right',640,592,ink,32)
  }
}


/** Four simulated fixture observations judge the expansion law. Keep
 * their residual scale distinct from the production clearance scale.
 */
export const trialCuts:Record<string,Illustration>={
  equal(c,t,_rig,v){
    const p=sheet(c,'Reference fixture','Equal rates scale every length together')
    const q=trialEvidence(v)
    const gap=.04-.03974,end=q.rows.at(-1)!.T,T=mix(20,end,smooth(t,.17,.88))
    const factor=1+q.alpha*(T-20)
    const x=(T:number)=>720+(T-20)*11.34,y=(microns:number)=>523-1100*microns
    p.value('40.00 − 39.74 = '+mm(gap),82,224,ink,32,'left')
    p.text('Common scale factor',82,324,muted,30,'left')
    p.value(factor.toFixed(6),82,377,ink,41,'left')
    p.text('Full gap',82,468,muted,30,'left')
    p.value((1000*gap*factor).toFixed(7)+' mm',82,524,accent,40,'left')
    p.text('Predicted change (µm)',713,185,muted,28,'left')
    for(let i=0;i<=2;i++){
      const h=y(.1*i)
      p.line(x(20),h,x(end),h,i?wash:ink,2.3)
      p.value((.1*i).toFixed(1),695,h,ink,25,'right')
    }
    for(let a=20;a<=end;a+=10){
      p.line(x(a),y(0),x(a),y(.25),a===20?ink:wash,2)
      p.value(String(a),x(a),557,ink,25)
    }
    p.value('°C',1224,557,muted,24)
    p.line(x(20),y(0),x(T),y(q.pred(T)*1e6),accent,5)
    p.circle(x(T),y(q.pred(T)*1e6),8,part,ink,2.2)
    p.value('Change   '+signed(q.pred(T)*1e6,4)+' µm',946,604,accent,31)
  },
  difference(c,t,_rig,v){
    const p=sheet(c,'Reference fixture at 60 °C','Subtract the simulated change from the prediction')
    const q=trialEvidence(v),z=q.rows.at(-1)!
    const x=(m:number)=>1045+m*8.4e6
    const read=x(z.reading),pred=x(z.predicted),y=397
    p.text('Gap change (µm)',119,195,muted,30,'left')
    p.line(x(-.00011),y,x(.00002),y,ink,2.6)
    for(let i=-110;i<=20;i+=5){
      const a=x(i*1e-6)
      p.line(a,y-6,a,y+(i%20===0?18:7),ink,i%20===0?2.3:1.4)
      if(i%20===0)p.value(value(i,0),a,y+50,ink,27)
    }
    const d=8.4*5
    p.box(read-d,263,2*d,131,cool)
    p.line(read-d,333,read+d,333,mint,5)
    for(const a of [read-d,read+d])p.line(a,319,a,347,mint,3.4)
    p.line(read,263,read,y,mint,2)
    p.circle(read,y,10,paper,mint,3)
    p.value(um(z.reading)+' ± 5 µm',read,240,mint,32)
    opacity(c,smooth(t,.08,.42),()=>{
      p.line(pred,263,pred,y,accent,2.5)
      p.value(signed(z.predicted*1e6,3)+' µm',pred,240,accent,32)
      p.circle(pred,y,10,part,ink,2)
      p.arrow(read+10,296,mix(read+11,pred-10,smooth(t,.06,.55)),296,'load',4.3)
    })
    p.text('Simulated',read,515,mint,31)
    p.text('Predicted',pred,515,accent,31)
    p.alpha(smooth(t,.52,.83),()=>{
      p.value('Residual = prediction − observation',640,590,ink,33)
    })
  },
  residuals(c,t,_rig,v){
    const q=trialEvidence(v),expanded=q.consistent
    const p=sheet(c,expanded?'Separate rates  /  Enlarged scale':'Common rate  /  Reference fixture',
      expanded?'Check all four simulated observations':'The largest discrepancy exceeds 18 times the bound')
    const x=(n:number)=>expanded?566+n*63:316+n*6.32
    const start=expanded?-6:-10,end=expanded?6:100
    p.value('°C',108,206,muted,26)
    p.text('Residual (µm)',1080,206,muted,28)
    p.box(x(-5),238,x(5)-x(-5),294,cool)
    for(const i of expanded?[-5,0,5]:[-5,0,5,20,40,60,80,100]){
      const limit=Math.abs(i)===5
      p.line(x(i),234,x(i),529,limit?mint:i===0?ink:muted,i===0?2.2:1.5,limit||i===0?[]:[7,7])
      if(expanded||i===0||i>=20)p.value(String(i),x(i),206,ink,25)
    }
    for(const [i,z] of q.rows.entries()){
      const y=269+i*76,microns=z.residual*1e6,col=Math.abs(microns)>5?accent:mint
      const a=smooth(t,.12*i,.12*i+.38),X=x(microns*a)
      p.value(String(z.T),108,y,ink,32)
      p.line(x(start),y,x(end),y,'#191A1833',1.5)
      p.line(x(0),y,X,y,col,6.2)
      p.circle(X,y,8,paper,col,3.7)
      p.alpha(smooth(a,.6,1),()=>p.value(signed(microns,3),1080,y,col,32))
    }
    p.text('Bound   ±5 µm',108,583,mint,30,'left')
    p.value('Frame 23 ppm/K',489,583,ink,28,'left')
    p.value('Tongue '+value(q.alpha*1e6)+' ppm/K',855,583,ink,28,'left')
  },
  production(c,t,_rig,v){
    const z=carriageTrial(v),beyond=v.hot>60
    const p=sheet(c,'Production drawing',beyond?'The fixture comparisons stop at 60 °C':'Find the tightest fit over the service range')
    const T=mix(20,v.hot,smooth(t,.03,.78)),q=z.at(T)
    const x=(C:number)=>112+13.18*(C-20),y=(m:number)=>531-m*692000
    for(const n of [.1,.2,.3,.4]){
      p.line(112,y(n*.001),x(70),y(n*.001),wash,2)
      p.value(n.toFixed(1),94,y(n*.001),ink,25,'right')
    }
    for(let n=20;n<=70;n+=10){
      p.line(x(n),y(0),x(n),y(.00044),wash,2)
      p.value(String(n),x(n),563,ink,25)
    }
    p.value('°C',818,563,muted,24)
    p.path([[112,y(.00044)],[112,y(0)],[x(70),y(0)]],ink,2)
    p.text('Predicted clearance (mm)',112,181,muted,28,'left')
    p.line(x(20),y(.00010),x(70),y(.00010),ink,2,[11,7])
    p.line(x(20),y(.00042),x(70),y(.00042),ink,2,[11,7])
    const a=x(20),b=x(T)
    p.face([[a,y(z.cold.max)],[b,y(q.max)],[b,y(q.min)],[a,y(z.cold.min)]],cool,0,0,1.8)
    p.line(a,y(z.cold.max),b,y(q.max),mint,3.3)
    p.line(a,y(z.cold.min),b,y(q.min),accent,4.4)
    p.circle(b,y(q.min),8,part,ink,2.3)
    p.circle(b,y(q.max),7,paper,mint,2.3)
    if(beyond){
      const l=x(60),r=x(70),top=y(.00044)
      p.hatch([[l,top],[r,top],[r,531],[l,531]],9,-1.14,gold,1.45)
      p.line(l,top,l,531,gold,3)
      p.text('Extrapolation',710,182,gold,28)
    }
    p.value(value(T,1)+' °C',1032,228,ink,38)
    p.text('Loose pair',1032,302,muted,28)
    p.value(mm(q.max,4),1032,351,mint,37)
    p.text('Tight pair',1032,426,muted,28)
    p.value(mm(q.min,4),1032,474,accent,37)
    p.text('Limits   0.10 to 0.42 mm',1032,562,ink,27)
    p.value('Tongue   '+value(v.alpha)+' ± 3 ppm/K',413,606,ink,26)
  }
}

