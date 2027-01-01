import assert from 'node:assert/strict'
const near=(a:number,b:number,error=1e-8)=>assert(Math.abs(a-b)<error, a+' differs from '+b)
const area=(f:(u:number)=>number,a:number,b:number,steps=12000)=>{
 let total=0
 for(let i=0;i<steps;i++) total+=f(a+(i+.5)*(b-a)/steps)
 return total*(b-a)/steps
}
const root=(f:(u:number)=>number,lo:number,hi:number)=>{
 const s=Math.sign(f(lo))
 assert(s*Math.sign(f(hi))<0)
 for(let i=0;i<75;i++){
  const m=(hi+lo)/2
  if(Math.sign(f(m))===s)lo=m
  else hi=m
 }
 return (hi+lo)/2
}
const {sqrt,abs,PI,sin,cos,atan2,log,hypot,exp}=Math
const deg=PI/180
export const oracles:Record<string,()=>Record<number,number>>={
 '01':()=>{
   near(25-24.4-.35,.25)
   near((40-38.6)/2-.4,.3)
   near(300+18*600,11100)
   near(2700+10*600,8700)
   return {1:16-(15.3+.22),3:root(n=>500+14*n-4100-6*n,1,900),4:100*(1-225/625)}
 },
 '02':()=>{
   const B=128/.8**2
   near(B,200);near(B*(600/500)**2,288);near(B*1.5**2,450);near(B*1.4**2,392)
   return {1:6*(8/4)**2,2:root(m=>m*m-1.44,0,2),4:root(l=>l-.016*l-2-121,100,180)}
 },
 '03':()=>{
   const end=(h:number)=>24000*(180+120*log(30/h))/h
   near(end(15),421100,100);near(end(16),383100,100)
   near(area(end,15,30)/1e6,3.686,.004);near(area(end,16,30)/1e6,3.28,.01)
   near(300*log(1.5)**.2,250.5,.1)
   near(area(h=>18000*300*log(30/h)**.2/h,20,30)/1e6,1.523,.002)
   return {1:800*(24/16),2:area(u=>1/u,20,40),4:root(v=>v*120-6*900,0,100)}
 },
 '04':()=>{
   near(1.5*250*(180+20*PI)/1000,91.06,.01)
   near((6/(PI/2)-3)/2,.410,.001)
   near(80-8+PI/2*(2+2*.38),76.335,.001)
   near(92+2*(90-88.6)/(90.2-88.6),93.75)
   return {1:root(d=>(d-12)/2-.09,12,14),2:61+area(()=>2.6,0,PI/3),4:root(t=>.5*t+43-90,92,96)}
 },
 '05':()=>{
  const p=root(a=>sin(a)-.5*cos(a-10*deg),0,PI/2)
  near((650*cos(p)-260*sin(p))*sin(p)/.4,532,.6)
  near(2450-(720*2/.8+500),150)
  return {1:root(v=>.32*v-2.4*.12,0,5),2:root(a=>sin(a)-.5*cos(a),0,PI/2)/deg,4:540*120/60}
 },
 '06':()=>{
  near(60*96*.06*PI/(.2*150),36.19,.01);near((60**2-56**2)*PI*90/4000,32.80,.01)
  const cycle=(rpm:number)=>360*60/Math.min(.05*4*rpm,660)+8+4*(15*60/150+2)+16
  near(cycle(3000),92);near(cycle(3600),88.73,.01)
  return {1:120/(.04*PI),2:2000*6*.06,4:(14+1+5/Math.tan(45*deg))/(200/60)}
 },
 '07':()=>{
  const life=(v:number)=>30*(100/v)**4
  near(64*(90/108)**4,30.86,.01);near(life(120),14.47,.01)
  near(Math.floor(life(120)/1.25),11)
  near(Array.from({length:20},(_,i)=>34990+i*2).filter(v=>v+4<=35020).length,14)
  return {1:root(t=>200*t**.25-160*40**.25,0,40),2:1e3*(.16**2/8)/.8,4:Array.from({length:25},(_,i)=>i+1).filter(n=>62*n<=18*60).length}
 },
 '08':()=>{
  near(100/.988,101.215,.001);near(60/.994,60.362,.001);near(60*.994/.988,60.364,.001)
  near((120-118.8)/120,.01);near(.7-.4,.3)
  return {1:root(l=>l-.015*l-78.8,75,85),3:10/2.4**2*3.6**2,4:root(t=>360*t-150*1.8,0,2)}
 },
 '09':()=>{
   near(30*(.9/.72)**(1/3),32.32,.01)
   const built=(h:number,s:number,finish:number)=>Math.ceil(h*1000/50)*5+(72000+s)/15+60*finish
   near(built(70,3000,8),12480);near(built(35,12000,45),11800);near(12480-built(35,12000,0),3380)
   return {1:100*(1-140/160),2:root(l=>.96*l**3-.64*50**3,1,50),4:4*Math.ceil(20100/80)}
 },
 '10':()=>{
  near(.7*180e3/300,420);near(.8*165e3/300,440)
  near(.70-400*(.55-.29)/160,.05);near(.46-400*(.47-.33)/160,.11)
  return {1:root(s=>600*s-3600,0,20),2:area(()=>4*.75,0,24),4:300*sin(Math.atan(.30/200))}
 },
 '11':()=>{
  const offsets=[[11,13],[21,23],[12,14]].map(([a,b])=>(a+b)/2-(3+4+5)/3)
  assert.deepEqual(offsets,[8,18,9]);assert(offsets[1]-3>offsets[0]+3)
  return {1:1000*300*sin(Math.atan(.008/100)),3:sqrt(9*9**2/9**2+4**2),4:root(x=>x+.004-12.02,11,13)}
 },
 '12':()=>{
  const groups=[[9,12,13,14],[10,12,14,16],[15,16,18,19],[5,11,15,21]]
  assert.deepEqual(groups.map(x=>x.reduce((a,b)=>a+b,0)/4),[12,13,17,13])
  assert.deepEqual(groups.map(x=>Math.max(...x)-Math.min(...x)),[5,6,4,16])
  near(30/(6*(6/2.059)),1.716,.001);near(12/(3*(6/2.059)),1.373,.001)
  return {1:3+3*sqrt(9*2.4**2/81),2:(92-2*abs(16-6))/(6*10),4:root(s=>2.059*s-10.295,1,20)}
 },
 '13':()=>{
  const y=.90*.95*.96
  near(55/y,67.01,.01);near(8.41/y+640/440,11.70,.01)
  near(120*.93/1.1,101.5,.05);near(72*.95*.96,65.664)
  return {1:Math.min(75*.8*.9,70*.9),2:root(t=>t*(72+8)/60-24,1,100),4:(3/.75)+4}
 },
 '14':()=>{
  const clean=(n:number)=>root(p=>(1-p)**n-.05,0,1)
  near(clean(60),.04870,.00001);near(clean(120),.024655,.00001);near(.99**60,.547,.0005)
  near(Math.ceil(log(.05)/log(.99)),299)
  const groups=[[12,15,16,17],[20,23,25,28]]
  near(groups.flat().filter(x=>x>=3&&x<=27).length,7)
  assert.deepEqual(groups.map(g=>g.reduce((a,b)=>a+b)/4),[15,24])
  return {1:20-(19.4+.28+.30),3:100*clean(100),4:root(s=>s*.96*.9-43.2,0,100)}
 },
}
