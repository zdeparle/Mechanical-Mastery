// Independent engineering checks. This uses source measurements and the governing relationships.
// No imported answer or solution contributes to a calculation.
import assert from 'node:assert/strict'
export const counts=new Map<string,number>()
function claim(key:string,n:number|undefined){
  assert(n!==undefined&&Number.isSafeInteger(n),key)
  assert(!counts.has(key),key)
  counts.set(key,n)
}
const {ceil,floor,log2,sqrt,abs,max,min}=Math
const seq=(n:number,i=0)=>Array.from({length:n},(_,j)=>j+i)
function first(pred:(n:number)=>boolean,start=1){
  for(let n=start;n<1e6;n++)if(pred(n))return n
  throw Error('No witness')
}
const factorial=(n:number)=>seq(n,1).reduce((p,x)=>p*x,1)
const sample=(sigma:number,change:number,q:number)=>first(n=>sqrt(n)*change/sigma>=q)
const reliability=(r:number,p=.05)=>first(n=>r**n<=p)
const midpoint=(w:number,margin:number)=>first(n=>w/2**(n+1)<=margin,0)
const routh=(a:number[])=>a.slice(1).filter((e,i)=>e*a[i]<0).length
const sum=(a:number[])=>a.reduce((x,y)=>x+y,0)
claim('calc2/05#4',first(n=>n%2===0&&24/(180*n**4)<=1e-4))
claim('calc2/10#1',first(n=>1/(3*n+2)<.005))
claim('calc2/12#3',first(n=>1/factorial(n+1)<=1e-4))
claim('computing/01#4',103%6)
claim('computing/03#4',seq(5,998).filter(x=>x-1>=998&&x+1<=1002).length)
claim('computing/07#1',(32-12)/4-1)
claim('graphics/05#1',6-3)
claim('graphics/09#1',2*(2+1)-2-1)
claim('graphics/11#1',6-5)
claim('graphics/12#1',26*4+6-17)
claim('linear/01#3',7-new Set([1,2,4,7]).size)
claim('linear/05#2',9-4)
claim('linear/05#5',4-2)
claim('linear/06#4',8-(5-2))
claim('chemistry/03#1',4+3*6+2)
claim('chemistry/03#3',6-2*3-1)
claim('chemistry/04#1',first(n=>1+2*n===2*2+6/2))
claim('chemistry/14#1',8/8+6/2)
claim('statics/07#4',2*8-2-1)
claim('numerical/04#5',midpoint(10,.04))
claim('statistics/02#3',factorial(6)/factorial(3)**2)
claim('statistics/06#5',16*3**2)
claim('statistics/08#5',sample(6,4,1.645+1.282))
claim('statistics/10#5',(3-1)*(4-1))
claim('statistics/13#1',4*(5-1))
claim('statistics/14#5',4*4-4-(4-1))
claim('mechanisms/01#1',3*(4-1)-2*(3+1))
claim('mechanisms/01#2',4-1)
claim('mechanisms/06#2',(66-18)/2)
claim('measure/12#1',6*3*(3-1))
claim('measure/13#1',8-1)
claim('manufacture/07#4',floor(18*60/62))
claim('controls/05#1',routh([1,3,(3*2-12)/3,12]))
claim('controls/11#1',1*1-0*0!==0?2:1) // Rows C and CA are (1,0) and (0,1).
claim('machine/01#4',12*60*8*250)
claim('machine/13#2',reliability(.90))
claim('mechatronics/02#1',16e6/16/1e3-1)
claim('practice/01#3',ceil(720/9)*10)
claim('practice/05#5',first(n=>-5000+2000*n>=0))
claim('practice/11#5',first(n=>800+30*n<110*n))
claim('practice/13#1',40-33-3)
claim('practice/13#5',reliability(.9))
claim('capstone1/01#2',40*8/10)
claim('capstone1/02#1',ceil(385/.1))
claim('capstone1/05#1',3*2*3)
claim('capstone1/05#3',first(n=>220*n-20*(n-1)>=600))
claim('capstone1/13#1',3*2*2*4)
claim('capstone1/13#2',reliability(.95))
claim('robotics/01#4',5-2)
claim('fracture/13#4',reliability(.95))
claim('capstone2/01#4',12+8-3+5)
claim('capstone2/03#1',6000-5996)
claim('capstone2/06#4',500*(40+20)/1000)
claim('capstone2/07#1',36*9)

const lab=async (id:string):Promise<number[][]>=>(await import('../../src/degree/labs/'+id+'.ts')).default.record.rows
const codes=await lab('computing/02')
const wraps=codes.slice(1).filter(([t,v],i)=>t<=600&&abs(v-codes[i][1])>.8*(t-codes[i][0]))
claim('labs/computing/02#1',wraps.length)
const kit=await lab('graphics/06')
function match(bores:number[],pins:number[]):number{
  if(!bores.length)return 0
  const [b,...others]=bores
  return max(match(others,pins),...pins.map((p,i)=>abs(b-p-16)<=1?1+match(others,pins.filter((_,j)=>i!==j)):0))
}
claim('labs/graphics/06#3',match(kit.map(r=>r[1]),kit.map(r=>r[3])))
const strips=await lab('materials/13')
const slope=(axis:number)=>{const [,,u,t]=strips.find(([n,a])=>n===10&&a===axis)!;return 1000*t/u}
const E=(n:number)=>(n*slope(1)+(10-n)*slope(2))/10
const plies=seq(6).map(n=>n*2).filter(n=>E(n)>=50&&E(10-n)>=35)
assert.equal(plies.length,1)
claim('labs/materials/13#2',plies[0])
const on=first(c=>10*c-8>=1300),off=first(c=>10*(c+1)+8>1260)-1
claim('labs/circuits/13#1',on)
claim('labs/circuits/13#2',off)
let state=false,changes=0
for(const [,code] of await lab('circuits/13')){
 const next:boolean=state?code>off:code>=on
 if(next!==state)changes++
 state=next
}
claim('labs/circuits/13#3',changes)
claim('labs/statistics/08#3',sample(6,4,1.645+.842))
claim('labs/manufacture/12#2',(await lab('manufacture/12')).find(([,a,b])=>abs(a-b)>3*sqrt(2*2**2/4))![0])
claim('labs/practice/01#1',sum((await lab('practice/01')).slice(0,6).map(([,n])=>ceil(n/24))))
claim('labs/practice/13#1',(await lab('practice/13')).filter(([,n,lo,hi])=>n===8&&lo>=-.30&&hi<=.30).length)
const grants=(await lab('capstone1/04')).slice(0,8).map(r=>r[2])
const arriving=50/.1*.04
claim('labs/capstone1/04#1',sum(grants)-grants.length*arriving)
let q=0,peak=0
for(const g of grants){q+=arriving;peak=max(peak,q);q=max(0,q-g)}
claim('labs/capstone1/04#2',peak)
claim('labs/capstone2/12#1',sum((await lab('capstone2/12')).filter(([i,m])=>i<=4&&m===1).map(([,,,a,b,both])=>6-a-b+both)))

const paper=(k:string,x:number|undefined)=>claim('assess/'+k,x)
paper('calc2/final-a#6',first(n=>1/(2*n+1)**3<=1e-5))
paper('calc2/final-a#10',first(d=>d%2===0&&.4**(d+2)/factorial(d+2)<=1e-6,0))
paper('calc2/final-a#15',first(n=>1/(n+4)**3<=.000080,2))
paper('calc2/mid-a#5',first(n=>2**3/(12*n**2)<=.001))
paper('calc2/mid-b#5',first(n=>n%2===0&&2**5*Math.E/(16*180*n**4)<=.000005))
paper('computing/final-a#7',[1,1,0,1,0,0,1,1,0,1].filter((v,i,a)=>v===1&&a[i-1]===0).length)
paper('computing/final-b#4',midpoint((120-24)*.25,.05))
paper('computing/mid-a#1',floor(.5/(.040*.030*.00150*7800))-1)
// Each saturated update removes 16 N. Below 32 N each step halves the remainder.
const limited=first(n=>98-16*n<=32)
paper('computing/mid-a#4',limited+first(n=>(98-16*limited)/2**n<=2.25))
paper('computing/mid-a#9',seq(31).filter(d=>d-5>10&&d+5<=30).length)
paper('computing/mid-b#3',[47,48,49,52,68,70,71,72,74,null].filter(d=>d!==null&&(d+2<50||d-2>70)).length)
paper('graphics/final-a#14',6-1-1-2-1)
paper('graphics/final-b#14',8-2-2-1)
paper('graphics/final-b#19',first(n=>2*sqrt(12**2/n+3**2)<=8))
paper('linear/final-a#13',7-2-1)
paper('linear/final-b#13',7-1)
paper('linear/mid-a#10',5*(5-1)/2)
paper('chemistry/final-a#9',7-2-1-2*2)
paper('chemistry/mid-a#9',(5+6*4+3-2*4)/2)
paper('physics2/final-b#3',(64-(-16))/2*1e10/16)
paper('materials/final-a#3',floor((.8-.23)/(6000/150000+9000/450000)))
paper('materials/mid-b#2',sqrt((420/140)**2-2**2-2**2))
paper('numerical/final-b#15',first(n=>n%2===0&&2**5*90/(180*n**4)<=.005))
paper('numerical/mid-a#4',midpoint(28-12,.015))
paper('circuits/final-a#10',floor(2.7316*4096/4.096))
paper('statistics/final-a#20',first(n=>sqrt(4*(.5**2)*9/n)<=.80))
paper('statistics/final-b#9',reliability(.80))
paper('statistics/final-b#12',sample(sqrt(3**2+4**2-2*.75*3*4),1.20,1.645+1.282))
paper('statistics/final-b#17',sample(3,.75-.15,1.96))
paper('mechanisms/mid-a#8',5*3-(14-1))
paper('mechanisms/mid-b#1',3*(7-1)-2*(7+1)-1)
paper('measure/final-a#17',ceil(4*2500/2.5))
paper('manufacture/final-a#20',reliability(.98))
paper('manufacture/final-b#19',first(n=>sqrt(12**2/n+3**2)<=5))
paper('manufacture/mid-a#7',floor(48*(180/216)**(1/.25)/2.2))
paper('manufacture/mid-b#12',seq(28).filter(j=>249700+25*j<=250200).length)
const b=(2*3-4)/2
paper('controls/final-a#13',routh([1,2,b,(b*4-2*5)/b,5]))
paper('controls/mid-b#7',1+1)
paper('mechatronics/mid-a#2',48e6/12/2500-1)
paper('practice/final-b#9',reliability(.98))
paper('practice/final-b#19',first(n=>3600+70*n<250*n))
paper('capstone1/final-a#19',5*ceil((reliability(.97)-61)/4))
paper('capstone1/final-b#3',4*(floor(24*60/(65+12+3))-1))
paper('capstone1/final-b#9',6*3*2*4+12)
paper('capstone1/final-b#20',seq(101).filter(i=>12*i>=420&&100+20*i<=900).length)
paper('capstone1/mid-b#5',first(n=>46*n-6*(n-1)>=270))
paper('fracture/final-b#3',(900-35)*12)
paper('fracture/mid-a#8',960*(12-90/60)*2)
let queue=0,busiest=0
for(const ms of seq(201)){
  if(ms%20===0)busiest=max(busiest,++queue)
  if(ms>=55&&(ms-55)%25===0)queue--
}
paper('capstone2/final-a#9',busiest)
paper('capstone2/final-a#17',floor((50-12)/(4*90/60)))
paper('capstone2/final-a#20',seq(31,20).filter(v=>40+5*v<=240&&120/v+.8<=4.2).length)
paper('capstone2/final-b#3',6+4+3-2-1)
paper('capstone2/final-b#20',[[4.6,.15],[4.5,.21],[4.2,.22],[4,.25],[3.8,.29]].filter(([t,e],i)=>t<=4.5&&e<=.25&&i!==2).length)
paper('capstone2/mid-a#3',3+84-73-5-6)
paper('capstone2/mid-a#11',first(n=>41200-40880-50+40*n>=450))
paper('capstone2/mid-a#12',first(n=>2*sqrt(18**2+60**2/n)<=60))
paper('capstone2/mid-b#1',42-15-13+6)
paper('capstone2/mid-b#10',first(n=>23*n+36*ceil(n/8)>540)-1)

function strip(a:number){
 let exact=200*.3*Math.atanh(a),truncated=0
 for(let n=1;n<100;n++){
  truncated+=200*.3*a**(2*n-1)/(2*n-1)
  if(abs(exact-truncated)<=.005)return n
 }
}
claim('cases/calc2/14#main2',strip(.5))
claim('cases/calc2/14#transfer1',strip(.6))
claim('cases/computing/07#main2',first(c=>{const x=3080+(4530-3080)*(c-950)/500;return x-8>=3892&&x+8<=3938},950))
claim('cases/capstone1/07#main3',floor((540-9-8)/16)-30)
// The measured interval fixes the proportionality in the integrated
// growth law. Dividing two intervals cancels C, Y³ and π^(3/2).
{
  const end=(20/(1.12*220))**2/Math.PI
  const interval=(a:number,b:number)=>1/sqrt(a)-1/sqrt(b)
  const cycles=85000*interval(.0018,end)/interval(.0012,.0018)*(100/80)**3
  claim('cases/fracture/07#main3',Math.round(cycles))
}
const dials=seq(13,4)
const compliant=(k:number,loss:number)=>210+15*(k-4)-10>=270&&180+18*(k-4)-12-loss>=270
claim('cases/capstone2/14#main1',dials.find(k=>compliant(k,0)))
claim('cases/capstone2/14#main2',dials.findLast(k=>120+8*(k-4)+10<=195))
claim('cases/capstone2/14#transfer1',dials.find(k=>compliant(k,27)))
claim('entry/practice#1b',540*100/(9*8))
claim('entry/practice#2a',(840-240)/(9-5))
claim('entry/robotics#3b',1017-9-1024)
claim('entry/capstone2#1b',75/.25+1)
claim('entry/capstone2#3b',46-(4+8)-7)
// Reserve the readout error before bounding the omitted series in nm.
claim('recall/calc2#12a',first(n=>50_000<=(1000-500)*(n+1)**2))
claim('recall/computing#04b',first(n=>abs(48*(-.5)**n)<=1.5))
claim('recall/computing#10b',midpoint(12,.05))
claim('recall/linear#05b',10-6-1)
claim('recall/materials#10b',(45_000-18_000)*250_000/90_000)
claim('recall/statistics#07b',sample(12,3,1.96))
claim('recall/manufacture#14b',reliability(.97))
claim('recall/mechatronics#12b',8260-(1200-520)/4)
claim('recall/practice#14a',first(n=>(5*n-170)*(1/1.1+1/1.1**2)>=7700))
claim('recall/capstone1#02b',ceil(286/.12)+1)
claim('recall/capstone1#13a',4*3*2*3)
claim('recall/fracture#06b',floor((1-.31)/(80/4000+450/15000)))
claim('recall/capstone2#01b',48-19-14+8)
claim('recall/capstone2#03b',4*(2-1)+(3-1))
claim('recall/capstone2#07a',48-(36-24))

paper('machine/final-b#14',first(i=>160*i<=1800&&36/(.90*i)<=4.5))
claim('capstone1/07#2',6000*4000*2)
claim('capstone2/01#1',600*400*100*2)
claim('capstone2/13#1',2*36*48e6)
claim('labs/capstone1/04#3',peak*(2*4000+64))
paper('capstone1/final-b#11',45*(180*12+48)+240)
paper('capstone2/final-a#19',2*30*720*(12000+1800000/20))
claim('capstone1/02#2',500*400*10**2)
const clock=[52,51,50,55,null,54,52,53,47]
paper('computing/final-b#9',clock.findIndex((x,i)=>i>=2&&clock.slice(i-2,i+1).every(f=>f!=null&&f>50)))
paper('capstone2/final-a#13',first(ms=>.9*Math.exp(-8*(ms-7)/1e3)<=.04))
paper('capstone2/mid-b#9',first(ms=>16+2*(ms+1.5)>46)-1)
paper('mechanisms/final-b#18',first(mm=>mm>6&&5000/(8*(mm-6))<=35&&5000/(3*(mm-6))<=70))
paper('materials/final-b#20',first(n=>8000/(10*n)<=100&&8000*(200/(1e5*100)+400/(7e4*10*n))<=.6))
