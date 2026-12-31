import { accent, gold, ink, mint, muted, paper, part, type Plate, tau, wash } from '../../src/rigs/plate'
import { joint } from '../../src/rigs/physics'
import { mountSweep } from '../../src/rigs/machine'
import type { Illustration } from '../storyboard'
import { mix, opacity, phase, smooth, value, withState } from './pen'
import { result } from './general'
import { sheet } from './film-bench'

/** Pitch cylinders only. Circumferential ticks identify one whole pitch
 * per tooth, so coincidence at the pitch point occurs simultaneously on
 * each wheel. Clockwise drive is positive, as on the bench.
 */
function pitchWheel(p:Plate,x:number,y:number,u:number,n:number,scale:number,drive:boolean){
  const r=scale*n,color=drive?accent:mint
  p.circle(x,y,r,wash,ink,2.7)
  p.circle(x,y,r-20,paper,ink,1.8)
  p.at(x,y,u,()=>{
    for(let i=0;i<n;i++)p.at(0,0,tau*i/n,()=>{
      const tone=i%3?ink:color
      p.line(r-19,0,r,0,tone,i%3?2:4)
      if(r>100&&i%3===0)p.line(r-30,0,r-20,0,color,3)
    })
    p.line(0,0,r-20,0,color,2.3,[12,5,3,5])
    p.circle(r-11,0,6,drive?part:mint,ink,1.5)
  })
  p.circle(x,y,Math.min(56,r*.57),paper,ink,2.2)
  p.value(String(n),x,y,color,Math.min(48,r*.5))
}

export const transmissionCuts:Record<string,Illustration>={
  rolling(c,t,_rig,v){
    const p=sheet(c,'Pitch circles','Count the same steps at both rims')
    const pitch=6.8,teeth=6*smooth(t,.01,.84),y=357,point=417
    withState(c,()=>{
      c.beginPath();c.rect(36,177,1208,356);c.clip()
      pitchWheel(p,point-v.driver*pitch,y,teeth*tau/v.driver,v.driver,pitch,true)
      pitchWheel(p,point+v.driven*pitch,y,Math.PI-teeth*tau/v.driven,v.driven,pitch,false)
      p.line(point,180,point,533,muted,1.5,[9,6])
      p.circle(point,y,13,paper,ink,2.6)
      p.circle(point,y,6,part)
      p.arrow(point,y+30,point,y+136,'motion',5)
    })
    p.value('Driver  '+v.driver,59,584,accent,32,'left')
    p.value('Pitch count  '+Math.floor(teeth+1e-9),567,584,ink,34)
    p.value('Output  '+v.driven,1220,584,mint,32,'right')
  },
  cancel(c,t,_rig,v){
    const p=sheet(c,'Two external meshes','The middle wheel appears twice')
    const n=30,r=2.89,x=124,y=359,teeth=6*phase(t,0,.92)
    const middle=x+(v.driver+n)*r,out=middle+(n+v.driven)*r
    pitchWheel(p,x,y,teeth*tau/v.driver,v.driver,r,true)
    pitchWheel(p,middle,y,-teeth*tau/n,n,r,false)
    pitchWheel(p,out,y,teeth*tau/v.driven,v.driven,r,true)
    p.spin(x,y,v.driver*r+21,Math.PI,tau*.78)
    p.spin(middle,y,n*r+21,0,-Math.PI*.78)
    p.spin(out,y,v.driven*r+21,-Math.PI*.65,.12)
    const fraction=(X:number,a:number,b:number,upper:boolean)=>{
      p.value('−'+a,X,y-48,upper?mint:ink,53)
      p.line(X-73,y,X+73,y,ink,3)
      p.value(String(b),X,y+48,upper?ink:mint,53)
    }
    fraction(821,v.driver,n,false)
    opacity(c,smooth(t,.4,.53),()=>{
      p.value('×',947,y,ink,49)
      fraction(1087,n,v.driven,true)
    })
    const f=smooth(t,.79,.95)
    if(f>0){
      p.line(780,443,780+82*f,443-69*f,accent,4.3)
      p.line(1071,345,1071+82*f,345-69*f,accent,4.3)
    }
    p.text('Teeth per gear',354,574,muted,29)
    p.text('Output speed / input speed',948,574,muted,29)
  },
  losses(c,t,rig,v){
    const p=sheet(c,'Power through the train','Each mesh takes a share of what enters')
    const direct={...v,idler:0},idler={...v,idler:1}
    const before=result(rig,direct,'input').value
    const per=result(rig,direct,'power').value,after=result(rig,idler,'power').value
    const scale=653/before,x=299
    const row=(y:number,name:string,start:number,end:number,a:number)=>{
      if(a<=0)return
      const width=mix(start,end,a)*scale
      opacity(c,smooth(a,0,.22),()=>{
        p.text(name,54,y,ink,32,'left')
        p.box(x,y-29,653,58,wash,ink,0,2.4)
        p.box(x,y-29,width,58,a===1&&name==='Input'?ink:mint)
        p.line(x+start*scale,y-39,x+start*scale,y+39,ink,2)
        if(width<start*scale)p.hatch([[x+width,y-29],[x+start*scale,y-29],[x+start*scale,y+29],[x+width,y+29]],6,-1.2,accent,2)
        opacity(c,smooth(a,.80,1),()=>p.value(value(100*end/before)+'%',1225,y,ink,38,'right'))
      })
    }
    row(239,'Input',before,before,1)
    row(365,'First mesh',before,per,smooth(t,.13,.40))
    row(491,'Second mesh',per,after,smooth(t,.5,.82))
    opacity(c,smooth(t,.8,.93),()=>p.value(value(before,1)+' W   →   '+value(per,1)+' W   →   '+value(after,1)+' W',646,590,muted,34))
  }
}

/** Longitudinal section. The two cut threads are half a pitch apart
 * across the diameter. Contact highlights indicate locations only; the
 * empirical nut factor supplies no split between the two friction torques.
 */
function fastenerSection(p:Plate,x:number,glow:number){
  for(const s of [-1,1]){
    const near=x+56*s,far=x+223*s
    for(const k of [0,1]){
      const y=273+k*78
      p.face([[near,y],[far,y],[far,y+78],[near,y+78]],k?wash:paper,7,k?-1.08:1.08,2.5)
    }
    for(const y of [254,429]){
      const a=x+49*s,b=x+123*s
      p.face([[a,y],[b,y],[b,y+19],[a,y+19]],wash,4.7,-1.14,2.4)
    }
    p.face([[x+s*42,448],[x+s*93,448],[x+s*105,456],[x+s*105,541],[x+s*91,550],[x+s*42,550]],paper,5,1.21,2.6)
  }
  const thread=(s:number)=>{
    const points:[number,number][]=[]
    for(let j=0;j<11;j++){
      const y=396+16*j+(s<0?8:0)
      points.push([x+s*45,y],[x+s*45,y+2],[x+s*36,y+8],[x+s*36,y+10])
    }
    points.push([x+s*45,572+(s<0?8:0)])
    return points
  }
  const left=thread(-1),right=thread(1)
  p.face([[x-45,254],[x+45,254],...right,[x+33,590],[x-33,590],...left.reverse()],wash,0,0,2.6)
  p.face([[x-98,204],[x-77,183],[x+77,183],[x+98,204],[x+98,254],[x-98,254]],paper,0,0,3)
  p.line(x-98,204,x+98,204,ink,2)
  for(const s of [-1,1]){
    p.line(x+s*52,204,x+s*52,254,ink,1.8)
    p.line(x+s*38,256,x+s*38,394,muted,1.3)
    p.line(x+s*31,256,x+s*31,394,muted,1)
  }
  for(let k=0;k<11;k++){
    const y=396+k*16
    p.line(x-45,y+8,x+45,y,ink,1.6)
    p.line(x-36,y+16,x+36,y+8,muted,1)
  }
  p.line(x,169,x,604,muted,1.7,[16,5,3,5])
  for(const s of [-1,1]){
    p.line(x+49*s,254,x+98*s,254,part,6)
    for(let i=0;i<6;i++){
      const y=450+16*i+(s<0?8:0)
      p.line(x+s*45,y,x+s*36,y+6,part,4.5)
    }
  }
  p.path([[x+86,254],[x+159,208],[777,208]],accent,2.4)
  p.path([[x+42,501],[x+178,566],[777,566]],accent,2.4)
  p.circle(x+86,254,7,part,ink,2)
  p.circle(x+42,501,7,part,ink,2)
  p.text('Under the head',805,208,ink,33,'left')
  p.text('Along the threads',805,566,ink,33,'left')
  p.at(934,385,glow,()=>{
    p.circle(0,0,102,wash,ink,3)
    const hex=(r:number):[number,number][]=>Array.from({length:6},(_,i)=>[r*Math.cos(i*tau/6),r*Math.sin(i*tau/6)])
    p.face(hex(89),paper,0,0,2.6)
    p.circle(0,0,71,paper,ink,2)
    p.circle(0,0,53,wash,ink,2)
    p.line(15,0,86,0,part,5)
  })
  p.spin(934,385,124,-1.12,.96,'motion',4)
}

export const tighteningCuts:Record<string,Illustration>={
  contacts(c,t){
    const p=sheet(c,'Fastener section','Where does tightening friction act?')
    fastenerSection(p,341,smooth(t,.08,.89)*tau*.36)
  },
  spread(c,t,_rig,v){
    const p=sheet(c,'Nut factor','A bound on the input')
    const X=(K:number)=>637+(K-v.factor)*10400
    const y=357,k=smooth(t,.02,.49)*v.factor*.2
    p.value('K',86,y,ink,43)
    p.line(153,y,1122,y,ink,2.4)
    for(let i=-8;i<=8;i++){
      const u=X(v.factor+i*.005)
      p.line(u,y-14,u,y+14,muted,i%2?1.5:2.5)
    }
    for(const s of [-1,1]){
      p.line(X(v.factor),y,X(v.factor+k*s),y,mint,6)
      p.circle(X(v.factor+k*s),y,10,paper,mint,4)
      opacity(c,smooth(t,.4,.56),()=>{
        p.value(s===1?'+20%':'−20%',X(v.factor+.1*s*v.factor),y-71,mint,38)
        p.value(value(v.factor*(1+.2*s)),X(v.factor+.2*s*v.factor),y+66,ink,41)
      })
    }
    p.circle(X(v.factor),y,14,part,ink,2)
    p.value(v.factor.toFixed(2),X(v.factor),y+66,accent,41)
    p.value('F = T / (K d)',640,550,ink,46)
  },
  reciprocal(c,t,rig,v){
    const p=sheet(c,'One torque setting','Equal changes in K give unequal changes in pull')
    const X=(K:number)=>176+885*(K-.16)/.08,Y=(F:number)=>539-54*(F-10)
    const F=(K:number)=>v.torque/(K*.010)/1000
    const F0=result(rig,v,'nominal').value
    p.line(X(.16),Y(F0),X(.24),Y(F0),muted,2,[8,6])
    p.path(Array.from({length:81},(_,j)=>{
      const K=.16+.001*j
      return [X(K),Y(F(K))]
    }),ink,3.6)
    for(const s of [-1,0,1]){
      const K=v.factor*(1+s*.2*smooth(t,.04,.58)),P=F(K)
      p.line(X(K),Y(F0),X(K),Y(P),s<0?accent:mint,4)
      p.circle(X(K),Y(P),10,s<0?part:s>0?mint:ink,paper,2)
      opacity(c,s?smooth(t,.575,.70):1,()=>{
        p.value('K = '+K.toFixed(2),X(K),596,ink,30)
        p.value(value(P)+' kN',X(K)+(s>0?97:0),Y(P)+(s>0?3:-42),s<0?accent:s>0?mint:ink,34)
      })
    }
    opacity(c,smooth(t,.60,.83),()=>{
      p.value('+3',119,Y(13.5),accent,31)
      p.value('−2',1115,Y(11),mint,31)
    })
  },
  extension(c,t,rig,v){
    const p=sheet(c,'Gauge length','Measure the change between two marks')
    const u=smooth(t,.03,.72),d=result(rig,v,'extension',u).value
    // 13 drawing units/mm on the bolt. The small added length is
    // enlarged 200 times on the same axis and identified as such.
    const x=162,y=340,L=v.length*13,r=x+L,shift=d*.001*13*200
    p.box(x-71,y-88,71,176,wash,ink,9,3)
    p.box(x,y-42,L+shift+214,84,paper,ink,0,3)
    for(let i=0;i<13;i++)p.line(r+shift+17+i*15,y+42,r+shift+32+i*15,y-42,ink,2.3)
    p.line(x-89,y,r+shift+245,y,muted,1.6,[16,5,3,5])
    p.line(x,244,x,y+66,ink,3)
    p.line(r,244,r,y+127,muted,2.3,[8,6])
    p.dim(x,238,r,238,value(v.length)+' mm')
    p.line(r+shift,y-66,r+shift,y+127,part,5)
    p.dim(r,y+111,r+shift,y+111,'',accent)
    p.value(value(d,2)+' µm',1015,459,accent,42)
    p.value('F = '+value(result(rig,v,'nominal',u).value)+' kN',84,564,ink,35,'left')
    p.text('Extension enlarged 200×',1216,564,muted,31,'right')
  }
}

/** A spring has no calibrated displacement here. The common top plate
 * rises by one schematic distance, and only the force changes are scaled.
 */
function coil(p:Plate,x:number,y:number,Y:number,n:number,color:string){
  const L=(Y-y-40)/n
  p.line(x,y,x,y+20,ink,4)
  for(let i=0;i<n;i++){
    const a=y+20+i*L
    p.path([[x,a],[x+48,a+L*.25],[x-48,a+L*.75],[x,a+L]],color,4)
  }
  p.line(x,Y-20,x,Y,ink,4)
}
export const separationCuts:Record<string,Illustration>={
  balance(c,t,rig,v){
    const p=sheet(c,'Free body','Isolate the upper member')
    // A 0.04 kN pull step keeps the quarter share exact at two decimals.
    const u=Math.round(.6*v.load*25*smooth(t,.04,.74))/(25*v.load)
    const bolt=result(rig,v,'bolt',u).value,clamp=result(rig,v,'clamp',u).value,F=v.load*u
    for(const s of [-1,1]){
      const x=345+240*s
      p.face([[345+43*s,347],[x,347],[x,434],[345+43*s,434]],wash,8,1.14,2.7)
      p.arrow(345+182*s,347,345+182*s,347-10*F/2,'load',4.5)
      p.arrow(345+105*s,434+10*clamp/2,345+105*s,434,'reaction',4.8)
    }
    p.box(248,317,194,30,paper,ink,1,2.6)
    p.line(345,157,345,509,muted,1.5,[14,5,3,5])
    p.arrow(345,317-10*bolt,345,317,'internal',5)
    p.text('Bolt tension',727,212,ink,30,'left')
    p.value(value(bolt)+' kN',1218,212,ink,32,'right')
    p.box(728,252,31*bolt,61,'#4B5185',ink,0,2.2)
    p.box(728,363,31*F,61,part,ink,0,2.2)
    p.box(728+31*F,363,31*clamp,61,mint,ink,0,2.2)
    p.line(728+31*bolt,317,728+31*bolt,358,muted,1.8,[5,5])
    p.text('Pull',728,469,accent,29,'left')
    p.text('Contact',1218,469,mint,29,'right')
    p.value(value(F)+' + '+value(clamp)+' = '+value(bolt)+' kN',972,532,ink,32)
    p.text('Each upward force is split equally between the two sides.',640,595,muted,28)
  },
  recovery(c,t,rig,v){
    const p=sheet(c,'Compatibility','One motion changes both forces')
    const u=smooth(t,.06,.84),rise=83*u,top=308-rise
    const gain=result(rig,v,'gain',u).value,relief=v.preload-result(rig,v,'clamp',u).value
    p.box(99,top-23,544,23,paper,ink,1,2.7)
    p.box(99,528,544,17,ink)
    for(let i=103;i<636;i+=19)p.line(i,545,i-9,557,ink,2)
    p.line(71,308,703,308,muted,1.7,[7,6])
    coil(p,230,top,528,9,accent)
    coil(p,512,top,528,3,mint)
    p.arrow(677,308,677,top,'motion',4.5)
    p.text('Bolt',230,595,accent,30)
    p.text('Members',512,595,mint,30)
    p.text('Added tension',805,246,muted,31,'left')
    p.value(value(gain)+' kN',805,305,accent,43,'left')
    p.text('Compression relieved',805,407,muted,31,'left')
    p.value(value(relief)+' kN',805,466,mint,43,'left')
    p.text('Motion enlarged',805,575,muted,27,'left')
  },
  contact(c,t,rig,v){
    const p=sheet(c,'Contact limit','The faces can push only while they touch')
    const X=(F:number)=>164+45*F,Y=(C:number)=>483-20*C
    const loss=1-v.fraction,limit=result(rig,v,'threshold').value
    const F=mix(limit,v.load,smooth(t,.08,.69)),C=result(rig,v,'clamp',F/v.load).value
    p.path([[X(0),Y(13)],[X(0),Y(0)]],ink,2)
    p.line(X(0),Y(0),X(21),Y(0),ink,2)
    for(const n of [0,4,8,12]){
      p.value(String(n),X(0)-20,Y(n),muted,25,'right')
      if(n)p.line(X(0),Y(n),X(16),Y(n),'#D2CEC4',1.2)
    }
    p.value('Clamp (kN)',X(0),190,ink,26,'left')
    p.value('Pull (kN)',X(9),588,ink,26)
    for(const x of [0,4,8,12,16,20])p.value(String(x),X(x),Y(0)+39,muted,24)
    p.line(X(0),Y(v.preload),X(limit),Y(0),mint,5)
    p.line(X(limit),Y(0),X(F),Y(C),mint,5)
    p.circle(X(limit),Y(0),8,paper,ink,2.4)
    p.circle(X(F),Y(C),10,part,ink,2)
    p.text('Pull',911,234,muted,30,'left')
    p.value(value(F)+' kN',1213,234,ink,32,'right')
    p.text('Bolt',911,300,muted,30,'left')
    p.value(value(result(rig,v,'bolt',F/v.load).value)+' kN',1213,300,ink,32,'right')
    p.text('Clamp',911,366,muted,30,'left')
    p.value(value(C)+' kN',1213,366,mint,32,'right')
    // Extension of the former branch is deliberately crossed out.
    const q=smooth(t,.71,.99)
    const x=X(limit+(v.load-limit)*q),y=Y(-loss*(v.load-limit)*q)
    p.line(X(limit),Y(0),x,y,muted,2.5,[8,8])
    opacity(c,smooth(t,.91,.99),()=>{
      p.line(x-39,y-25,x-69,y+8,accent,4)
      p.line(x-69,y-25,x-39,y+8,accent,4)
    })
  }
}

const pull=(u:number,lo:number,hi:number)=>lo+(hi-lo)*(1-Math.cos(u*tau))*.5
export const repeatedCuts:Record<string,Illustration>={
  range(c,t,_rig,v){
    const p=sheet(c,'One load cycle','Measure from the midpoint to one extreme')
    const {loads,min,max}=mountSweep(v)
    const force=(u:number)=>joint(loads.nominal,v.fraction,pull(u,min,max)).bolt/1000
    const lo=force(0),hi=force(.5),mean=(hi+lo)*.5
    const X=(u:number)=>202+607*u,Y=(F:number)=>536-282*(F-lo)/(hi-lo)
    p.value('Tension (kN)',65,193,ink,29,'left')
    for(const F of [lo,hi]){
      p.line(X(0),Y(F),X(1)+72,Y(F),muted,1.8,[9,6])
      p.value(value(F),164,Y(F),ink,30,'right')
    }
    p.path(Array.from({length:121},(_,i)=>[X(i/120),Y(force(i/120))]),ink,4.5)
    const f=smooth(t,.03,.4)
    p.line(X(0),Y(mean),X(f)+f*85,Y(mean),mint,4)
    opacity(c,smooth(t,.2,.42),()=>{
      p.value(value(mean),164,Y(mean),mint,30,'right')
      p.text('Mean',983,Y(mean)-19,mint,30,'left')
      p.value(value(mean)+' kN',983,Y(mean)+26,ink,34,'left')
    })
    const a=smooth(t,.49,.8)
    p.dim(898,Y(mean),898,Y(mean+a*(hi-mean)),'',accent)
    opacity(c,smooth(t,.62,.85),()=>{
      p.text('Amplitude',983,Y(hi)-19,accent,30,'left')
      p.value(value(hi-mean)+' kN',983,Y(hi)+26,ink,34,'left')
    })
    p.text('One cycle',504,590,muted,30)
  },
  screen(c,t,rig,v){
    const p=sheet(c,'Modified Goodman check','Which strength goes with each stress?')
    const a=result(rig,v,'amplitude').value/100,m=result(rig,v,'mean').value/800
    const X=(u:number)=>135+418*u,Y=(u:number)=>529-314*u
    p.face([[X(0),Y(0)],[X(1),Y(0)],[X(0),Y(1)]],'#DDEAE4',0,0,2.8)
    p.line(X(0),Y(1),X(1),Y(0),mint,4)
    p.value('U = 1',387,310,mint,32)
    p.value('0',108,549,ink,27)
    p.value('1',110,215,ink,27)
    p.value('1',554,556,ink,27)
    p.text('Mean fraction',345,590,muted,30)
    p.at(62,372,-Math.PI/2,()=>p.text('Amplitude fraction',0,0,muted,27))
    const f=smooth(t,.03,.34),g=smooth(t,.35,.68)
    p.line(X(0),Y(0),X(0),Y(a*f),accent,7)
    p.line(X(0),Y(a*f),X(m*g),Y(a*f),gold,7)
    p.circle(X(m*g),Y(a*f),9,paper,ink,3)
    opacity(c,smooth(t,.03,.27),()=>{
      p.text('Amplitude / endurance',708,227,accent,32,'left')
      p.value(value(a*100)+' / 100',708,278,ink,37,'left')
    })
    opacity(c,smooth(t,.36,.56),()=>{
      p.text('Mean / ultimate',708,369,gold,32,'left')
      p.value(value(m*800)+' / 800',708,421,ink,37,'left')
    })
    opacity(c,smooth(t,.69,.87),()=>{
      p.line(707,485,1190,485,ink,2)
      p.value('U = '+value(a+m,3),708,553,ink,47,'left')
    })
  },
  unload(c,t,_rig,v){
    const p=sheet(c,'Nut factor spread','The weak joint runs out of clamp first')
    const {loads,min,max}=mountSweep(v)
    const F=(u:number)=>pull(u,min,max)
    const X=(u:number)=>111+750*u,Y=(kN:number)=>532-24*kN
    const state=(preload:number,u:number)=>joint(preload,v.fraction,F(u)).clamp/1000
    const limit=loads.low/(1-v.fraction)
    const start=Math.acos(1-2*(limit-min)/(max-min))/tau
    p.box(X(start),222,X(1-start)-X(start),310,'#FADCCF')
    for(const F of [0,3,6,9,12]){
      p.line(X(0),Y(F),X(1),Y(F),F?'#CDCABB':ink,F?1.5:2.5)
      p.value(String(F),84,Y(F),muted,25,'right')
    }
    const stop=smooth(t,.02,.83)
    for(const [preload,counter,color,name] of [[loads.low,1,accent,'Low preload'],[loads.high,0,mint,'High preload']] as const){
      const trace=Array.from({length:201},(_,i)=>{
        const s=i*stop/200
        return [X(s),Y(state(preload,s))] as [number,number]
      })
      p.path(trace,color,4,undefined,counter?[]:[13,7])
      p.circle(...trace.at(-1)!,9,color,paper,2)
      p.text(name,919,263+counter*154,color,30,'left')
      p.value(value(state(preload,stop))+' kN',919,316+counter*154,ink,37,'left')
    }
    p.value('Clamp (kN)',102,188,ink,29,'left')
    p.text('One cycle',486,590,muted,30)
    p.text('Zero clamp',489,181,accent,27)
    p.line(X(start),203,X(1-start),203,accent,3)
    for(const u of [start,1-start])p.line(X(u),195,X(u),214,accent,3)
  }
}
