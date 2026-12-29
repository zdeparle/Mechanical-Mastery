/**
 * Synthetic records reconstructed independently from source counts, exact geometry,
 * or governing equations. No application imports. The benchmark follows displayed
 * precision when a student would copy a simulated value.
 */
export interface RecordCheck{rows:number[][],result:number[]}
const fixture=(rows:number[][],r:number|number[]):RecordCheck=>({rows,result:Array.isArray(r)?r:[r]})
const round=(x:number,d:number)=>Number(x.toFixed(d))
const {abs,cos,exp,max,min,PI,hypot,sqrt}=Math
const sum=(v:number[])=>v.reduce((s,x)=>s+x,0)
const magnitude=(v:number[])=>max(...v.map(abs))
const yes=(x:boolean)=>Number(x)
const span=(x:number[])=>max(...x)-min(...x)
export const references:Record<string,()=>RecordCheck>={
 calc2(){
  const heights=[0,3,3,0,3]
  const lengths=heights.slice(1).map((y,i)=>hypot(4,y-heights[i]))
  return fixture(lengths.map((x,i)=>[heights[i+1]-heights[i],4,x/4]),sum(lengths))
 },
 physics1(){
  const speed=[1,2,4],time=(v:number)=>v*12/36
  const stroke=(v:number)=>time(v)*v/2
  const rows=speed.map(v=>[v,v*stroke(3)/3,round(stroke(v),4)])
  return fixture(rows,magnitude(rows.map(([,x,y])=>x-y)))
 },
 computing(){
  const times=[249,300,307,349,430]
  // The first display value beyond 300 appears at 350 under round-half-up.
  return fixture(times.map(t=>[t,yes(t>300),yes(t>=350)]),times.filter(t=>t>300&&t<350).length)
 },
 graphics(){
  const ends=[[12,13],[12,13],[11,13]]
  return fixture(ends.map(([a,b])=>[(a+b)/2,(b-a)/2]),[max(...ends.map(p=>p[0])),max(...ends.map(p=>p[1]))])
 },
 calc3(){
  const x=[-2,-2,-1,-1,-1,-1,0,1,1,1,2,2,2]
  return fixture([-2,-1,0,1,2].map(v=>[x.filter(y=>v===y).length,v]),sum(x))
 },
 linear(){
  // In row three the second part is counted with its leading tick twice.
  const marks=[[3,8,15],[9,17,24],[4,8,15],[12,21,26]]
  const slips=[0,0,1,0]
  return fixture(marks.map(([a,b,c],i)=>[c-a,b-a,c-b+slips[i]]),magnitude(slips))
 },
 chemistry(){
  const m=[2,6,7,10]
  return fixture(m.map(x=>[100+x,x*1000]),1000*(1-100/(100+max(...m))))
 },
 statics(){
  const rises=[.6,1,1.5,2]
  const rows=rises.map(h=>{
   const angle=Math.atan(h/1.5)
   const force=250/Math.sin(angle)
   return [h,250,round(force*cos(angle),1)]
  })
  return fixture(rows,1.5/min(...rises))
 },
 diffeq(){
  const heatCapacity=60,G=20*(.02+.8*.0375)
  const finish=(P:number,t:number)=>20+P/G+(20-P/G)*exp(-G*t/heatCapacity)
  const rows=[30,60,90,120].map(t=>{
   const passive=round(finish(0,t),2)
   return [t,passive,round(20+passive/2,3),round(finish(10,t),2)]
  })
  return fixture(rows,magnitude(rows.map(([,,a,b])=>a-b)))
 },
 physics2(){
  const eps=8.85,d=.00050,a=[[1,2],[2,3],[3,1]]
  const area=sum(a.map(([k,S])=>k*S))*1e-4
  return fixture(a.map(([k,S])=>[k,S,k*eps*1e-4/d]),eps*area/d)
 },
 solids(){
  const kA=200*80/500,kB=70*160/500,gap=.10
  const rows=[1.6,3.2,4.8,8].map(P=>{
   // Invert the piecewise total force without assuming which tie is active.
   let lo=0,hi=.25
   for(let j=0;j<60;j++){const y=(lo+hi)/2;if(kA*y+kB*max(0,y-gap)>P)hi=y;else lo=y}
   return [P,round(P/(kA+kB),5),round((lo+hi)/2,5)]
  })
  return fixture(rows,magnitude(rows.map(([,a,b])=>a-b)))
 },
 materials(){
  const pattern=['XX......','..XXXX..','XXX..XX.','.......X']
  const counts=pattern.map(row=>row.split('X').length-1)
  return fixture(counts.map(n=>[n,n*100/8]),span(counts)*100/8)
 },
 dynamics(){
  const F=(r:number)=>.060/(r*.001)
  const accel=(J:number,r:number)=>F(r)/(.25+J/(r*r))
  const rows=[16,32,64].map(J=>[J,accel(J,8),accel(J,16)])
  return fixture(rows,min(...rows.map(([,a,b])=>b-a)))
 },
 thermo(){
  const nR=.05*8.31446261815324,warm=600*nR*Math.log(2),cold=300*nR*Math.log(2)
  const rows=[0,25,75,100].map(r=>{
   const extra=2.5*nR*(600-300)*(1-r/100)
   return [r,round(warm+extra,4),round(cold+extra,4),round(warm-cold,4)]
  })
  return fixture(rows,magnitude(rows.map(([,a,b,w])=>a-b-w)))
 },
 numerical(){
  // Locate the grid bracket directly, independently of bisection on paper.
  const rows=[1.5,1.8,2].map(A=>{
   const x=sqrt(A)*8,lo=Math.floor(x)/8,hi=Math.ceil(x)/8
   return [A,(lo+hi)/2,(hi-lo)/2]
  })
  return fixture(rows,[11/8,12/8])
 },
 circuits(){
  const V=[0,1,2.5,3]
  const rows=V.map(v=>[v,100*v,50,min(200,100*(v-.50))])
  // At negative saturation the three equal conductances determine the node.
  return fixture(rows,300*max(0,(max(...V)-2.5)/3))
 },
 statistics(){
  const order='18465273'
  const target=Array.from('7362')
  const positions=target.map(c=>order.indexOf(c)+1)
  const rows=target.map(char=>[Array.from(order).reverse().indexOf(char)+1,order.indexOf(char)+1])
  return fixture(rows,2*min(...positions)-9)
 },
 fluids(){
  const share=[0,30,50,80]
  const rows=share.map(p=>[p,12*p/100,24*p/100,12*p/100+12*(100-p)/100])
  return fixture(rows,12*magnitude(share.map(p=>1-p/50)))
 },
 mechanisms(){
  const speeds=[500,1000,2000]
  const rows=speeds.map(rpm=>{
   const outputSpeed=abs(-rpm/3)*PI/30
   return [rpm,round(4*3*.9**2*outputSpeed,3),round(4*3*.9*outputSpeed,3)]
  })
  return fixture(rows,min(...rows.map(([,a,b])=>b-a)))
 },
 measure(){
  const length=17.5,offsets=[2.7,6.25,11.85,9.15]
  const rows=offsets.map(x=>[Math.round(x),Math.round(x+length),Math.round(x+length)-Math.round(x)])
  return fixture(rows,Math.ceil(length)-Math.floor(length))
 },
 manufacture(){
  const labels=['OOXXX','XXOOX','OOOXX','OXOXO','XXOXX','XOXOX']
  const batches=[labels,[...labels.slice(0,4),'XOOXX','XOOOX'],[...labels.slice(0,5),'OXXOX']]
  const rows=batches.map(batch=>[labels.length,labels.length+batch.filter((s,i)=>s!==labels[i]).length])
  return fixture(rows,1+2/6)
 },
 heat(){
  const areas=[250,500,750]
  const rows=areas.map(a=>{
   const Gb=20*.02,Gf=20*.80*a*1e-4,dT=20/(Gb+Gf)
   return [a,20,20-round(Gf*dT,2)]
  })
  return fixture(rows,200/(200+.8*min(...areas)))
 },
 vibrations(){
  const frequencies=[40,60,80,95],k=80000,m=.2,c=2*.02*sqrt(m*k)
  const rows=frequencies.map(f=>{
   const w=2*PI*f
   return [f,2,round(2000/hypot(k-m*w*w,c*w),5)]
  })
  return fixture(rows,max(...rows.map(a=>a[2]))/2)
 },
 controls(){
  // Integer tenths. Divide the requested command by a whole tick, then round magnitude.
  const advance=(n:number)=>n-Math.sign(n)*10*Math.floor(abs(n)*12/100+.5)
  const rows=[2,4,5,8].map(n=>[n/10,n/250,advance(advance(n))/10])
  return fixture(rows,magnitude(rows.map(([,x,y])=>y-x)))
 },
 machine(){
  const rows=[4,8,16,22].map(p=>{
   const bolt=(C:number)=>max(p,12+C*p)
   return [p,bolt(.2)-p,bolt(.4)-p]
  })
  return fixture(rows,min(...rows.map(([,a,b])=>b-a)))
 },
 fea(){
  const stations=[5,48,52,90]
  // Tip motion from exact strain integrated only through the loaded length.
  const motion=(x:number)=>1000*100*x/100000
  const rows=stations.map(x=>[x,motion(x>50?100:0),motion(x)])
  return fixture(rows,max(...stations.map(x=>min(x,100-x))))
 },
 mechatronics(){
  const bits=['0110','01110','011110']
  const rows=bits.map(s=>[s.length-2,(s.length-3+s.length-1)/2,1])
  return fixture(rows,[max(...bits.map(s=>s.length))-3,max(...bits.map(s=>s.length))-1])
 },
 energy(){
  const active=['abcdef','bc','abdeg','abcdg','bcfg','acdfg','acdefg','abc','abcdefg','abcdfg']
  const cases=[[1,10],[8,15],[6,10],[0,10]]
  const sec=Array.from('abcdefg').map(bar=>sum(cases.filter(([d])=>active[d].includes(bar)).map(([,t])=>t)))
  return fixture(cases.map(([d,t])=>[d,t,active[d].length,.02*t]),sum(sec)*.020)
 },
 practice(){
  const labels='AFGJDCLRQHSB'
  const rows=Array.from('ALHB').map(t=>{
   const index=labels.indexOf(t)
   return [3+1+1+index%4,index+1]
  })
  return fixture(rows,min(...rows.map(([a,b])=>b-a)))
 },
 capstone1(){
  const plan=[['AD','C'],['CD','EF'],['ABD','ABC'],['B','ABCF']]
  const rows=plan.map(([training,tests])=>{
   const heldOut=Array.from(tests).filter(t=>!training.includes(t))
   return [tests.length,tests.length-heldOut.length,yes(heldOut.length<2),yes(tests.length<2)]
  })
  return fixture(rows,rows.filter(([,,real,call])=>real!==call).length)
 },
 robotics(){
  const cases=[[-120,-60],[-60,60],[60,120]]
  const peaks=cases.map(([a,b])=>max(...Array.from({length:b-a+1},(_,i)=>40*cos((a+i)*PI/180))))
  return fixture(cases.map(([a,b],i)=>[a,b,round(peaks[i],8),2]),[max(...peaks)-2,max(...peaks)+2])
 },
 aero(){
  const cross=[-.13,0,.13,.26]
  const theta=Math.atan(5/12)
  const rows=cross.map(b=>[b,.26,.26*cos(theta)+b*Math.sin(theta)])
  return fixture(rows,magnitude(rows.map(([,x,y])=>x-y)))
 },
 fracture(){
  const rows=[[1,3],[4,4],[5,8],[9,10],[12,15]].map(([a,b])=>{
   const cells=Array.from({length:b-a+1},(_,i)=>a+i)
   return [a,b,yes(cells.length>=3),yes(cells.some(n=>n%4===0))]
  })
  return fixture(rows,rows.filter(([,,big,found])=>big!==found).length)
 },
 capstone2(){
  const total=(s:string)=>sum(Array.from(s,(c,i)=>(i+1)*Number(c)))
  const rows=[['2313','2313'],['3324','3324'],['2231','3231']].map(pair=>pair.map(total))
  return fixture(rows,magnitude(rows.map(([a,b])=>a-b)))
 }
}
