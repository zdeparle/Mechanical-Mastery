import { fmt } from './factory'
import { accent, ink, mint, muted, paper, part, Plate, tau, wash } from './plate'
import type { coolant, pipeLeg } from './fluids'
import type { Point, Values } from './types'

type Lift=ReturnType<typeof pipeLeg>
type Loop=ReturnType<typeof coolant>
const water='#DBEAE4',faint='#D2CDC0'
const rate=(q:number)=>fmt(q*60000,2)+' L/min'

function pipe(p:Plate,path:Point[],d:number){
  // A single continuous centreline through each swept bend.
  p.c.save()
  p.c.lineCap='butt'
  p.path(path,ink,d+9)
  p.path(path,paper,d+5)
  p.path(path,muted,d+2)
  p.path(path,water,d)
  p.c.restore()
}

function union(p:Plate,x:number,y:number,d:number,vertical=false){
  p.at(x,y,vertical?tau/4:0,()=>{
    const r=d/2+7
    p.box(-11,-r,22,r*2,wash,ink,1,1.7)
    p.face([[-5,-r-3],[5,-r-3],[5,r+3],[-5,r+3]],paper,3,-1,1.4)
    p.line(-11,-r+5,-5,-r+5,ink,1)
    p.line(5,r-4,11,r-4,ink,1)
  })
}

/** Orthographic section through a single volute. The impeller turns
 * counterclockwise, so the vanes sweep clockwise towards their outer
 * ends. The collecting passage grows in the direction of rotation.
 * Unit radius 100. The delivery centreline is x = 84 on this section.
 */
function pump(p:Plate,x:number,y:number,r:number,rotation:number,d:number){
  p.at(x,y,0,()=>{
    p.c.scale(r/100,r/100)
    const polar=(a:number,d:number):Point=>[Math.cos(a)*d,Math.sin(a)*d]
    const turn=(u:number)=>-.64-(tau-.64)*u
    const radius=(u:number)=>77+24*u
    const contour=(wall:number):Point[]=>{
      const n=p.reduced?40:92
      // Keep the outside of the tongue short of the outlet passage.
      return [[67-wall,-142],[67-wall,-43-wall*2.15],...Array.from({length:n+1},(_,i)=>{
        const f=i/n,u=wall ? .061+.939*f:f
        return polar(turn(u),radius(u)+wall)
      }),[101+wall,-142]]
    }
    const foot:Point[]=[[-76,127],[-50,62],[53,62],[80,127]]
    p.face(foot,wash,5,-1.2,2.5)
    p.box(-91,127,184,12,paper,ink,2,2.5)
    for(const u of [-78,79])p.bolt(u,133,5)
    p.face(contour(18),wash,5,-.95,3)
    p.face(contour(0),water,0,0,2.6)
    for(let j=0;j<8;j++){
      const f=.1+j*.121
      p.bolt(...polar(turn(f),radius(f)+9),5.6,f*9)
    }
    p.box(43,-150,82,12,paper,ink,2,2.5)
    p.box(67,-150,34,14,water)
    const throat=50*d/r
    p.face([[67,-149],[84-throat,-159],[84+throat,-159],[101,-149]],water,0,0,0)
    for(const s of [-1,1])p.line(84+17*s,-149,84+throat*s,-159,ink,2)
    for(const u of [53,114])p.bolt(u,-144,5)
    p.line(67,-149,67,-131,ink,2)
    p.line(101,-149,101,-131,ink,2)
    p.circle(0,0,70,paper,ink,2.6)
    p.circle(0,0,65,water,muted,1.3)
    p.at(0,0,rotation,()=>{
      for(let i=0;i<7;i++)p.at(0,0,i*tau/7,()=>{
        const blade=(v:number):Point[]=>Array.from({length:p.reduced?9:21},(_,j)=>{
          const f=j/(p.reduced?8:20)
          return polar(.31*f+.57*f*f+v/(22+44*f),22+44*f)
        })
        p.face([...blade(-5),...blade(5).reverse()],part,0,0,2)
        if(!p.reduced)p.path(blade(-1.7),paper,.9)
      })
    })
    p.circle(0,0,27,ink)
    p.circle(0,0,24,paper)
    p.circle(0,0,19,water,ink,2)
  })
}

/** Part section of an open tank. The arrowed level mark refers to
 * the unbroken free surface, even when the delivery pipe is submerged.
 */
function tank(p:Plate,x:number,y:number,width:number,h:number){
  const X=x+width,top=y-35,bottom=y+h
  p.box(x,y,width,h,water)
  p.face([[x-10,top],[x,top],[x,bottom],[X,bottom],[X,top],[X+10,top],[X+10,bottom+10],[x-10,bottom+10]],wash,4.5,-1,2.3)
  for(const u of [x-5,X+5])p.box(u-11,top-5,22,8,paper,ink,1,2)
  p.line(x,y,X,y,mint,2.5)
  for(let i=0;i<12;i++){
    if(i%3===0||!p.reduced)p.line(X-6-(i%3===0?16:8),y+i*h/12,X-6,y+i*h/12,muted,1.2)
  }
  const u=x+38
  p.face([[u-9,y-16],[u+9,y-16],[u,y]],paper,0,0,2)
  p.line(u-15,y+6,u+15,y+6,mint,2)
  p.line(u-9,y+12,u+9,y+12,mint,2)
  p.line(u-4,y+18,u+4,y+18,mint,2)
  for(const v of [x+12,X-32])p.box(v,bottom+10,20,6,ink)
}

function liftMachine(p:Plate,v:Values,z:Lift,prior?:Values){
  // Only the difference between tank levels uses a height scale.
  // The break in the connecting run denotes the specified pipe length.
  const low=289,high=low-65*v.lift,d=4+v.bore*.69
  const x=375,y=357,r=70,out=x+.84*r
  const top=52
  p.label('Vented tanks',28,32,muted,24,'left')
  p.value(rate(z.Q),28,82,ink,32,'left')
  p.value('Ø'+fmt(v.bore)+' mm',28,126,ink,27,'left')
  p.value('Run '+fmt(v.length)+' m',212,126,ink,27,'left')
  p.line(37,low,706,low,muted,1.6,[8,7])
  p.line(588,high,910,high,mint,1.7,[8,7])
  if(prior)p.ghost([[680,low-65*prior.lift],[728,low-65*prior.lift]])
  p.dim(660,high,660,low,'',mint)
  p.tag(fmt(v.lift)+' m',568,(high+low)/2-(v.lift<.65?25:0),mint,27,124)
  tank(p,45,low,171,132)
  tank(p,748,high,165,132)
  for(const u of [67,194])p.box(u-6,low+148,12,455-low-148,paper,ink,0,1.8)
  {
    const y0=high+148,deep=455
    for(const u of [770,891]){
      p.box(u-6,y0,12,deep-y0,paper,ink,0,1.8)
      p.line(u+2,y0,u+2,deep,muted,1.2)
    }
    if(deep-y0>44){
      p.line(776,y0+5,885,deep-6,ink,5)
      p.line(776,y0+5,885,deep-6,paper,2)
      p.line(776,deep-6,885,y0+5,ink,5)
      p.line(776,deep-6,885,y0+5,paper,2)
    }
  }
  pipe(p,[[out,y-r],[out,top+20],[out+5,top+7],[out+18,top],[813,top],[826,top+5],[833,top+18],[833,high+51]],d)
  union(p,out,186,d,true)
  union(p,733,top,d)
  // A matched pair of oblique cuts makes clear that this is a shortened view.
  for(const u of [586,600])p.line(u-7,top+21,u+7,top-21,ink,3)
  p.line(586,top+21,600,top-21,paper,9)
  pump(p,x,y,r,0,d)
  pipe(p,[[184,y],[x,y]],d)
  p.circle(x,y,d/2+5,paper,ink,2.2)
  p.circle(x,y,d/2+1,water,mint,1.6)
  union(p,238,y,d)
  if(z.Q>0){
    p.arrow(145,y,200,y,'reaction',3.8)
    p.arrow(out,161,out,100,'reaction',3.8)
    p.arrow(642,top,695,top,'reaction',3.8)
    p.arrow(833,high+24,833,high+84,'reaction',3.8)
  }
  p.line(24,455,930,455,ink,2)
  for(const u of [75,340,802])for(let i=0;i<6;i++)p.line(u+11*i,456,u+11*i-6,465,muted,1.25)
  p.value('Re '+fmt(z.reynolds,0),26,503,ink,27,'left')
  p.value(z.f===null?'No flow':z.transitional?'Transition estimate':'f '+fmt(z.f,4),468,503,z.transitional?accent:muted,25)
  p.value(fmt(z.V,3)+' m/s',927,503,ink,27,'right')
}

/** Account for the pump addition and each sink on a single linear
 * head scale. The fitting coefficients are lumped, so no intermediate
 * pressure at a particular fitting is inferred from this construction.
 */
function liftBalance(p:Plate,v:Values,z:Lift,full:number,prior?:Lift,base?:Values){
  const H=Math.max(full,prior?.head??0,.01)
  const y=(head:number)=>357-246*head/H
  const top=y(z.head),step=y(v.lift+z.minor),end=y(v.lift)
  const profile=(s:Lift,lift:number):Point[]=>[
    [54,y(0)],[214,y(0)],[214,y(s.head)],[615,y(lift+s.minor)],[615,y(lift)],[893,y(lift)]
  ]
  p.label('Head balance',30,33,ink,25,'left')
  if(z.head===0)p.text('The surfaces are level. No water is moving.',480,212,muted,28)
  p.value('Pump  '+fmt(z.head,3)+' m',930,33,mint,29,'right')
  p.line(54,357,910,357,muted,1.7,[6,7])
  if(prior&&base)p.ghost(profile(prior,base.lift))
  p.line(214,top,615,top,faint,1.75,[6,6])
  p.line(615,step,755,step,faint,1.75,[6,6])
  p.line(114,end,214,end,faint,1.75,[6,6])
  p.face([[214,top],[615,top],[615,step]],'#F9DCD1',0,0,0)
  p.line(54,357,214,357,ink,3.4)
  p.arrow(214,357,214,top,'reaction',5)
  p.line(214,top,615,step,z.major?accent:ink,4)
  p.arrow(615,step,615,end,'load',4.8)
  p.line(615,end,894,end,ink,3.4)
  p.dim(858,end,858,357,'',mint)
  for(const [u,w] of [[80,357],[214,top],[615,step],[798,end]]){
    p.circle(u,w,6,paper,ink,2.5)
  }
  p.tag('1',80,329,ink,25)
  p.tag('2',798,end-29,ink,25)
  for(const [X,name,head] of [[213,'Straight pipe',z.major],[538,'Fittings',z.minor],[827,'Lift',v.lift]] as const){
    p.text(name,X,403,muted,24)
    p.value(fmt(head,4)+' m',X,443,X===827?mint:accent,27)
  }
  p.text(z.transitional?'Transition estimate. Fitting losses are grouped.':'Stations 1 and 2 are free surfaces. Fitting losses are grouped.',480,503,z.transitional?accent:muted,22)
}

export function drawLift(p:Plate,v:Values,z:Lift,full:number,prior?:Lift,base?:Values){
  if(p.diagram)liftBalance(p,v,z,full,prior,base)
  else liftMachine(p,v,z,base)
}

function cooler(p:Plate,x:number,y:number){
  // End tanks, draw bolts and the fin pack of a water-to-air cooler.
  p.at(x,y,0,()=>{
    p.box(-125,-18,250,36,paper,ink,1,2.4)
    p.box(-101,-34,202,68,wash,ink,2,2.3)
    for(const row of [-22,-7,7,22]){
      p.box(-95,row-4,190,8,water,ink,0,1.3)
    }
    for(let u=-84;u<=84;u+=p.reduced?24:12){
      p.face([[u-3,-32],[u+2,-36],[u+2,32],[u-3,36]],paper,0,0,1.25)
    }
    for(const s of [-1,1]){
      p.box(s*106-12,-37,24,74,paper,ink,5,2.3)
      p.box(s*96-3,-39,6,78,wash,ink,0,1.4)
      for(const v of [-27,27])p.bolt(s*109,v,5,s)
      p.line(s*113,-16,s*113,16,muted,1.5)
    }
    p.line(-94,-38,94,-38,ink,2)
    p.line(-94,38,94,38,ink,2)
  })
}

function valve(p:Plate,x:number,y:number,b:number){
  p.at(x,y,0,()=>{
    p.face([[-42,-13],[-25,-13],[-18,-24],[18,-24],[25,-13],[42,-13],[42,13],[25,13],[16,22],[-16,22],[-25,13],[-42,13]],wash,5,1.16,2.4)
    p.box(-42,-6,84,12,b?water:paper,ink,0,1.5)
    p.box(-14,-30,28,8,paper,ink,1,2)
    p.box(-4,-41,8,30,paper,ink,0,1.6)
    p.box(-23,-45,46,7,wash,ink,3,2)
    p.bolt(0,-42,5)
    // Handwheel position represents commanded conductance. Actual port
    // geometry and the pressure law for this valve are not prescribed.
    p.circle(0,0,19,paper,ink,2.4)
    p.arc(0,0,15,-tau/4,-tau/4+tau*b,part,3.7)
    p.at(0,0,-tau/4+tau*b,()=>p.line(0,0,12,0,accent,3))
    p.circle(0,0,3,ink)
    for(const u of [-40,40])p.box(u-4,-17,8,34,paper,ink,0,1.7)
  })
}

function totalMeter(p:Plate,x:number,y:number,z:Loop,prior?:Loop){
  const angle=(q:number)=>tau*(-.6+q*60000/30)
  p.at(x,y,0,()=>{
    p.c.scale(.91,.91)
    p.circle(0,0,52,wash,ink,2.5)
    p.circle(0,0,46,paper,ink,2)
    for(let i=0;i<=20;i++)p.at(0,0,angle(i/60000),()=>p.line(i%5?36:29,0,41,0,ink,i%5?1.25:2.6))
    if(prior)p.at(0,0,angle(prior.flow),()=>p.ghost([[0,0],[41,0]]))
    p.at(0,0,angle(z.flow),()=>p.face([[-10,4],[37,0],[-10,-4]],part,0,0,1.4,accent))
    p.bolt(0,0,5)
    for(const s of [-1,1])p.bolt(s*20,28,3.5,s)
  })
}

function loopMachine(p:Plate,v:Values,z:Loop,t:number,prior?:Loop){
  const x=115,y=324,r=88,out=x+.84*r,d=15
  const A=104,B=248,C=393,low=474,L=336,R=874
  pipe(p,[[out,y-r],[out,A+18],[out+5,A+6],[out+20,A],[R-17,A],[R-4,A+4],[R,A+18],[R,low-17],[R-5,low-4],[R-19,low],[x+48,low]],d)
  pipe(p,[[L,A],[L,C-17],[L+4,C-5],[L+18,C],[R,C]],12)
  pipe(p,[[L,B],[R,B]],12)
  // Remove only the hidden wall at tees. A single unbroken passage is
  // important here: the valve cannot throttle either cooler in series.
  for(const [u,w] of [[L,A],[L,B],[R,B],[R,C]]){
    p.circle(u,w,13,water,ink,1.8)
    p.circle(u,w,5,mint)
  }
  // The replay sweeps set speed, not seconds of actual shaft rotation.
  // The normalized angular rate integrates to one turn per rated sweep.
  pump(p,x,y,r,-tau*v.speed/100*t*t,d)
  pipe(p,[[x+50,low],[x+16,low],[x+4,low-5],[x,low-18],[x,y]],d)
  p.circle(x,y,16,paper,ink,2.3)
  p.circle(x,y,11,water,mint,1.8)
  totalMeter(p,out,135,z,prior)
  for(const u of [284,742])union(p,u,low,d)
  const center=604
  for(const [name,h,q] of [['A',A,z.A],['B',B,z.B],['Bypass',C,z.diverted]] as const){
    if(h===C)valve(p,center,h,v.bypass/100)
    else cooler(p,center,h)
    p.value(name+'   '+rate(q),center,h-69,ink,27)
    if(q){
      p.arrow(371,h,435,h,'reaction',3.5)
      p.arrow(768,h,829,h,'reaction',3.5)
    }
  }
  if(z.flow){
    p.arrow(250,A,302,A,'reaction',3.8)
    p.arrow(560,low,496,low,'reaction',3.8)
  }
  p.label('Total',36,34,muted,23,'left')
  p.value(rate(z.flow),136,34,accent,28,'left')
  p.value(fmt(v.speed*t,1)+'% rated',32,513,muted,25,'left')
  p.value('Bypass  '+(v.bypass?fmt(v.bypass)+'%':'shut'),929,513,muted,24,'right')
  const meter:[number,number]=[out-38,107]
  p.path([[73,55],[73,90],meter],muted,1.45)
  p.circle(...meter,4,part,ink,1.5)
}

/** On the same axes, truncate each quadratic only at the visible bound.
 * Never approximate the crossing with the nearest sample.
 */
function crossing(p:Plate,z:Loop,prior?:Loop) {
  const X=(q:number)=>78+21.5*q,Y=(h:number)=>416-19*h
  for(const q of [0,4,8,12,16,20]){
    p.line(X(q),Y(0),X(q),Y(16),q?faint:ink,q?1.35:2.5)
    p.value(String(q),X(q),445,muted,22)
  }
  for(const h of [0,4,8,12,16]){
    p.line(X(0),Y(h),X(21),Y(h),h?faint:ink,h?1.35:2.5)
    p.value(String(h),55,Y(h),muted,22,'right')
  }
  const curve=(max:number,height:(q:number)=>number):Point[]=>
    Array.from({length:81},(_,i)=>{
      const q=Math.min(max,21/60000)*i/80
      return [X(q*60000),Y(Math.max(0,height(q)))]
    })
  if(prior){
    p.ghost(curve(Math.sqrt(prior.shutoff/prior.fall),q=>prior.shutoff-prior.fall*q*q))
    p.ghost(curve(Math.sqrt(16/prior.system),q=>prior.system*q*q))
    p.circle(X(prior.flow*60000),Y(prior.head),8,paper,muted,2.4)
  }
  p.path(curve(Math.sqrt(z.shutoff/z.fall),q=>z.shutoff-z.fall*q*q),accent,4)
  p.path(curve(Math.sqrt(16/z.system),q=>z.system*q*q),mint,4,undefined,[14,6])
  const x=X(z.flow*60000),y=Y(z.head)
  p.path([[X(0),y],[x,y],[x,Y(0)]],ink,1.9,undefined,[5,7])
  p.circle(x,y,10,paper,ink,3)
  p.circle(x,y,5,part)
  p.value('H (m)',31,46,ink,23,'left')
  p.line(161,46,204,46,accent,4)
  p.text('Pump',216,46,accent,24,'left')
  p.line(336,46,383,46,mint,4,[14,6])
  p.text('System',395,46,mint,24,'left')
  p.value(rate(z.flow),293,501,ink,30)
}

function circuit(p:Plate,v:Values,z:Loop){
  // Shorten each path to a two-terminal element. The inlet and
  // return rails are the *same* two nodes for all three branches.
  const a=625,b=887,c=(a+b)/2
  p.text('Branch head drop',c,43,muted,24)
  p.value(fmt(z.splitHead,3)+' m',c,85,mint,30)
  p.line(a,135,a,307,ink,3)
  p.line(b,135,b,307,ink,3)
  for(const [name,y] of [['A',135],['B',221],['Bypass',307]] as const){
    p.line(a,y,b,y,ink,2.7)
    for(const u of [a,b])p.circle(u,y,6,ink)
    p.box(c-66,y-22,132,44,paper,ink,1,2.4)
    p.text(name,c,y,ink,24)
    if(z.flow&&(name!=='Bypass'||v.bypass))p.arrow(a+5,y,c-69,y,'reaction',3.3)
    if(name==='Bypass'&&!v.bypass){
      p.circle(b-29,y,14,paper,ink,2)
      p.line(b-29,y-11,b-29,y+11,accent,4)
    }
  }
  p.text('Common line',588,389,muted,23,'left')
  p.value(fmt(z.commonHead,3)+' m',932,389,ink,24,'right')
  p.line(588,424,932,424,ink,1.6)
  p.text('Pump head',588,467,ink,24,'left')
  p.value(fmt(z.head,3)+' m',932,467,accent,26,'right')
}

export function drawLoop(p:Plate,v:Values,z:Loop,t:number,prior?:Loop){
  if(!p.diagram)return loopMachine(p,v,z,t,prior)
  crossing(p,z,prior)
  circuit(p,v,z)
}
