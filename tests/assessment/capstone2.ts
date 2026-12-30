import a from '../../src/degree/assess/capstone2/mid-a'
import b from '../../src/degree/assess/capstone2/mid-b'
import c from '../../src/degree/assess/capstone2/final-a'
import d from '../../src/degree/assess/capstone2/final-b'
import {C,N,verify,root as R,integral as I,PI,exp} from './reference'
const ints=(n:number)=>Array.from({length:n},(_,i)=>i+1)
const first=(f:(n:number)=>boolean)=>ints(1000).find(f)!
const last=(f:(n:number)=>boolean)=>Math.max(...ints(1000).filter(f))
const rss=(values:number[])=>Math.hypot(...values)
const linear=(x:number,x1:number,x2:number,y1:number,y2:number)=>y1+(y2-y1)*(x-x1)/(x2-x1)
const sampleSE=(v:number[])=>{
  const x=v.reduce((s,a)=>s+a,0)/v.length
  return rss(v.map(a=>a-x))/Math.sqrt(v.length*(v.length-1))
}
verify('capstone2',a,[
 C(2,'Pocket width does not depend on the gate delay. Routing, timing and jam detection do.'),
 N((Math.min(3104,3091)-3054-8-32)/100), N((84-73)+3-5-6),
 C(0,'The independent capture observes the disputed interface upstream of the central logger.'),
 N((linear(12.26,2.08,22.28,2,22)-12)*1000),
 N(R(t=>2.4*.25**(t/.8)-.1,1,3)),
 C(3,'The independent late record violates the constant ratio forecast, without isolating the cause.'),
 N(70-3*14-19-6),
 N(rss([.006/2,-.008/2,-5/(2*2)*.004])*1000),
 C(1,'Restore identification and measurement capability before any later series is used.'),
 N(first(n=>41200-40880-50+40*n>=450)),N(first(n=>2*rss([.018,.06/Math.sqrt(n)])<=.06))
])
verify('capstone2',b,[
 N(42-(15-6)-(13-6)-6),
 C(1,'The interval contains 18.015 and values on either side of it.'),
 N((5483+8+3-3215-8+3)/100), N((4236+2-31+6-4100+2)/10),
 C(3,'Count agreement can hide a duplicate that compensates for a lost pattern.'),
 N(linear(62.5,0,90,1.8,88.2)),
 N(Math.sqrt((2*PI*4)**2+R(x=>1.60*exp(-x*.75)-.20,0,6)**2)),
 C(0,'An epoch qualifies the reused sequence ID and a pending check gives at most one transition.'),
 N(last(t=>2*t+3+16<=46)),N(last(n=>23*n+36*Math.ceil(n/8)<=540)),
 C(
   [2, 5, -1].every((v) => Math.abs(v) <= 8) &&
     Math.abs(5 - 2) <= 4 &&
     Math.abs(-1 - 5) > 4 &&
     6 - 3 < 8 &&
     6 + 3 > 8
     ? 2
     : -1,
   'In hundredths of a degree the offsets stay within eight, but only the first change lies within four. The interval from three to nine straddles eight.'
 ),
 N(rss([sampleSE([-.12,0,.06,-.06,.12]),.035]))
])
let peak=0,q=0
for (let t=0;t<=200;t++) {
 if (t%20===0)peak=Math.max(peak,++q)
 if (t>=55&&(t-55)%25===0)q--
}
verify('capstone2',c,[
 N((300-45-Math.max(...[-160,-220,-190,50,-20,30,210,280,200].map(Math.abs)))/1000),
 C(2,'The last required event is the durable acknowledgement, at 1.48 seconds.'),
 N((83-96)-(95-99)),N(.19-(.29-(.29-.05)*20/80)),
 C(0,'Gate inertia and drive configuration condition the stopping response.'),
 N(R(x=>(75+68)/2-(56+x)/2-14,30,90)),N(36.04-2*1.24-33.45),
 C(3,'A documented unit change and both post-change service checks are required.'),
 N(peak),C(1,'The guarded interval leaves one required comparison undecided.'),
 N(R(d=>.26+.41*(d+9.55)-4.02,-1,1)),
 C(0,'Multiple readings in each of several seats separate the two sources.'),
 N(first(t=>.9*exp(-8*(t-7)/1000)<=.04)),
 N((168+9)/((168*1.3+12*3.4+58)/60)),
 C(3,'Uncertain delivery must be reconciled and a durable commit must be unique.'),
 N(((.29-.14)-(.16-.10))/rss([.02,.02,.02,.02])),
 N(last(n=>12+6*n<=50)),C(1,'The crossed intervention separates two factors and tests their joint influence.'),
 N(30*2*((720-36)*12000+36*1812000)/1e9),
 N(ints(50).filter(v=>v>=20&&40+5*v<=240&&120<=3.4*v).length)
])
verify('capstone2',d,[
 C(3,'Every approach at every target must lie within the guarded limit.'),
 N(250*PI/180*I(t=>t<.006?12+3000*t:36-1000*t,0,.012)),
 N(4+1+2+2+1),N((200-12-110-12-50-12+30-12)/1000),
 C(0,'A third point off the first two points’ line violates the affine profile.'),
 N(.17-Math.hypot(.09+.025*.6,.12+.025*.8)),
 N(100*((40-2-6-3)/40-.8)),
 C(1,'The invariant concerns physically simultaneous motion and light, so both must be sampled.'),
 N((240*60-18*14-3*52-21*6)/(240*.6)),
 C(2,'The qualified indoor envelope supports a bounded indoor release.'),
 N(linear(20.6,-40.6,41,-40,40)-20.6),
 N(R(s=>rss([s,.1/Math.sqrt(5)])-.09,0,.1)),
 C(3,'The requirement is violated by any later excursion and the beat challenges early extrapolation.'),
 N(.17-I(()=>.06/18,0,12)-.04),
 N(I(t=>16+120*t,0,.024)),
 C(1,'Random allocation among first-time users controls experience without a second exposure.'),
 N(R(q=>2*rss([.01,.012,Math.sqrt(I(x=>x*x/q,-q/2,q/2,32))])-.04,.01,.1)),
 C(0,'Completed lessons per staffed hour needs distinct accepted lessons and full staffed time.'),
 N(.78-(1.20-.90*(1-1/2.5))),
 N([[4.6,.15],[4.5,.21],[4,.25],[3.8,.29]].filter(([t,e])=>t<=4.5&&e<=.25).length)
])
