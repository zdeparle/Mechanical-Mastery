import {test} from 'node:test'
import {fieldNotes} from '../../src/degree/field'
import assert from 'node:assert/strict'
import {analyze,readCell,type Activity,type Outcome} from '../../src/degree/field/analysis.ts'
import {protocolNote} from '../../src/degree/field/protocol'
import {review} from '../../src/degree/field/review.ts'
import {loadRig} from '../../src/rigs/index.ts'
import {digits} from '../../src/rigs/format.ts'

test('Decisions respect inclusive limits, ambiguous evidence, protocol constraints and the specified repeats',async()=>{
const rows:Activity[]=await Promise.all(fieldNotes.map(async entry=>(await entry.read()).activity))
const task=(course:string)=>rows.find(a=>a.course===course)!
const cases:Record<string,number>={}
function trial(course:string,input:number[][],outcome:Outcome,target:number[]){
  const a=task(course)
  const result=analyze(a,input)
  assert.equal(result.outcome,outcome,course)
  assert.deepEqual(result.result,target,course)
  cases[a.analysis]=(cases[a.analysis]||0)+1
}
assert.equal(readCell('−0.013'),-.013)
assert.equal(readCell('0.000000001'),1e-9)
for(const s of ['','.','2.','two','4e2','1 mm','0.0000000001','Infinity','1000000.1'])assert.throws(()=>readCell(s))
trial('materials',[[2,25],[3,37.5],[4,50],[3,37.5]],'within',[25])
trial('materials',[[1,12.5],[4,50],[4,50],[3,37.5]],'outside',[37.5])
trial('machine',[[5,8,9],[7,6.4,7.8],[10,4,6],[15,0,3]],'within',[1])
trial('machine',[[5,8,9],[7,6.4,7.8],[10,4,6],[18.5,0,.9]],'outside',[.9])
trial('heat',[[375,20,8],[500,20,6.67],[750,20,5]],'within',[.4])
trial('heat',[[350,20,8.33],[500,20,6.67],[750,20,5]],'outside',[.4165])
trial('energy',[[8,10,7,.2],[6,10,6,.2],[0,10,6,.2],[9,10,6,.2]],'within',[5])
trial('energy',[[8,15,7,.3],[6,10,6,.2],[0,10,6,.2],[9,10,6,.2]],'outside',[5.7])
trial('aero',[[0,.26,.24],[.013,.26,.245],[.052,.26,.26],[.104,.26,.28]],'within',[.02])
trial('aero',[[-.013,.26,.235],[.013,.26,.245],[.052,.26,.26],[.104,.26,.28]],'outside',[.025])
trial('linear',[[8,5,3],[6,4,2],[10,7,3],[22,11,11]],'within',[0])
trial('circuits',[[0,0,50,-50],[.5,50,50,0],[1,100,50,50],[2.5,250,50,200]],'within',[0])
trial('circuits',[[0,0,50,-50],[.5,50,50,0],[1,100,50,50],[2.6,260,50,200]],'outside',[10])
trial('mechatronics',[[1,1,1],[2,2,1],[3,3,1]],'within',[2,4])
trial('mechatronics',[[1,1,1],[2,2,1],[4,4,1]],'open',[3,5])
trial('mechatronics',[[1,1,1],[4,4,1],[6,6,1]],'outside',[5,7])
trial('capstone1',[[1,1,1,1],[2,0,0,0],[3,0,0,0],[4,2,0,0]],'within',[0])
trial('capstone1',[[2,0,0,0],[3,1,0,0],[4,1,0,0],[6,4,0,0]],'open',[0])
trial('capstone1',[[1,1,1,1],[2,1,1,0],[3,0,0,0],[4,2,0,0]],'outside',[1])
// Exact decimal boundaries under a unit-bearing laboratory ledger. These artificial
// one-nanounit perturbations test arithmetic alone and exceed instrument precision.
for(const [x,want] of [[.001,'within'],[.001000001,'outside']] as const){
  const numerical=[[0,300,200,readCell((100-x).toFixed(9))],[25,300,200,100],[75,300,200,100],[100,300,200,100]]
  trial('thermo',numerical,want,[x])
}
const bounds=task('graphics')
for(const [lo,hi,expect] of [[11,12.5,'within'],[12.5,13,'open'],[12.500000001,13,'outside']] as const){
  const symmetric=[readCell(((lo+hi)/2).toFixed(9)),readCell(((hi-lo)/2).toFixed(9))]
  // The last increment is too small to represent after halving. Handle via lower
  // bound plus a fixed half-width so all three exercise the same decimal grid.
  const pair=lo>12.5?[lo+.5,.5]:symmetric
  const test={...bounds,columns:bounds.columns.map(c=>({...c,min:0,step:undefined}))}
  assert.equal(analyze(test,[[1,1],[1,1],pair]).outcome,expect)
}
assert.equal(Object.keys(cases).length,8)

// All tuples below satisfy the declared cell limits. They either break an invariant
// from the written method or omit a condition that the conclusion needs.
const gaps:Record<string,number[][]>={
  calc2:[[3,4,1],[-3,4,1.25],[3,4,1.25],[3,4,1.25]],
  physics1:[[2.9,1.45,1.4017],[3,1.5,1.5],[3.1,1.55,1.6017]],
  computing:[[249,0,0],[300,0,0],[307,1,1],[349,1,1],[430,1,1]],
  graphics:[[12,.5],[11,.5],[10,.5]],
  physics2:[[1,2,1.77],[2,3,3.54],[3,2,1.77]],
  materials:[[1,25],[4,25],[4,25],[3,25]],
  numerical:[[1.5,1.1875,.0625],[1.8,1.3125,.0625],[2.8,1.4,.01]],
  statistics:[[1,8],[2,7],[3,5],[4,6]],
  fluids:[[46,2.76,5.52,6],[49,2.94,5.88,6],[50,3,6,6],[52,3.12,6.24,6]],
  measure:[[3,20,17],[6,24,17],[12,37,17],[9,27,18]],
  mechatronics:[[1,1,1],[2,2,1],[6,3,1]],
  energy:[[1,10,2,.2],[8,25,7,.3],[6,10,6,.2],[0,10,6,.2]],
  practice:[[5,7],[6,8],[7,9],[8,10]],
  capstone1:[[1,0,1,1],[2,0,0,0],[3,2,0,0],[4,1,0,0]],
  robotics:[[-120,-60,20,2],[-60,60,20,2],[60,120,20,2]],
  fracture:[[1,3,0,0],[4,4,1,1],[5,8,1,1],[9,10,0,0],[12,15,1,1]],

}
// The source total is now a hard input constraint in Senior Design II.
assert.throws(()=>review(task('capstone2'),[[1,1],[2,2],[3,3]]),/between 10 and 90/)
for(const [course,values] of Object.entries(gaps)){
  const r=review(task(course),values)
  assert.equal(r.calculation.outcome,'within',course)
  assert(r.notes.length>0,course)
  assert(protocolNote(course,values),course)
}
// A one-class challenge cannot be accepted even if every reference and call agree.
assert.equal(review(task('capstone1'),[[2,0,0,0],[3,1,0,0],[4,1,0,0],[6,4,0,0]]).notes.length,1)
const chart=await loadRig('03-02')
assert.equal(chart.normalize({...chart.defaults,speed:1.15}).speed,1.15)
assert.throws(()=>analyze(task('physics1'),[[1.15,.575,.2204],[1,.5,.1667],[2,1,.6667]]),/increments/)
// Full-run and halfway shows a decision reversal even for otherwise identical fluid controls.
const hose=await loadRig('10-02')
const replay=(position:number)=>[46,49,50,52].map(share=>{
  const result=hose.solve({...hose.defaults,share},position)
  const flow=(key:string)=>{
    const m=result.metrics.find(m=>m.key===key)!
    return readCell(digits(m.value,m.digits))
  }
  const a=flow('A'),b=flow('B')
  return [share,a,Number((2*a).toFixed(4)),Number((a+b).toFixed(4))]
})
assert.deepEqual(replay(.5),gaps.fluids)
trial('fluids',replay(.5),'within',[.48])
trial('fluids',replay(1),'outside',[.96])
// Exhaust possible distinct-arc triples in the proposed arm experiment.
const arcs:number[][]=[]
for(let a=-120;a<=60;a+=60)for(let b=a+60;b<=120;b+=60)arcs.push([a,b,a<=0&&b>=0?40:20,2])
const results={within:0,open:0,outside:0}
for(let i=0;i<arcs.length;i++)for(let j=0;j<i;j++)for(let k=0;k<j;k++)
  results[analyze(task('robotics'),[arcs[i],arcs[j],arcs[k]]).outcome]++
assert.deepEqual(results,{within:0,open:120,outside:0})

// Check that safeguards preserve normal boundary cases and do not infer measurements.
const allowed=(course:string,row:number[])=>assert.equal(protocolNote(course,[row]),undefined,course)
for(let i=11;i<=28;i++){
  const area=i/10
  let l=1,u=2
  for(let j=0;j<3;j++){
    const x=(l+u)/2
    assert(x*x!==area)
    if(x*x<area)l=x;else u=x
  }
  allowed('numerical',[area,(l+u)/2,(u-l)/2])
}
for(let left=0;left<100;left++)for(let width=1;width<=10;width++)allowed('graphics',[left+width/2,width/2])
for(let n=1;n<=6;n++)for(let shared=0;shared<=n;shared++)allowed('capstone1',[n,shared,+(n-shared<2),+(n<2)])
for(let l=1;l<=16;l++)for(let r=l;r<=16;r++)allowed('fracture',[l,r,+(r-l>=2),+(Math.ceil(l/4)*4<=r)])
for(const arc of arcs)allowed('robotics',arc)
for(let i=1;i<=8;i++)allowed('statistics',[i,9-i])
for(let n=1;n<=10;n++)allowed('mechatronics',[n,n,1])
for(let n=0;n<=8;n++)allowed('materials',[n,n/8*100])
for(let n=0;n<=100;n++)allowed('fluids',[n,n*.12,Number((n*.24).toFixed(4)),12])
for(let t=200;t<=450;t++){
  const samples=[300,313,440,249,t].map(x=>[x,+(x>300),+(Math.round(x/100)>3)])
  assert.equal(protocolNote('computing',samples),undefined)
}
// The four-request share of setup over all eight and all twelve requests.
const saving=(group:number,n:number)=>4*group-1-12/n
for(const g of [0,1,2])assert.equal(saving(g,4)>=2,saving(g,8)>=2)
assert(saving(1,11)<2&&saving(1,12)===2)
const cooling=await loadRig('11-04')
const T=(power:number)=>{
  const m=cooling.solve({start:40,ambient:20,h:20,fins:375,trace:0,power,duration:60,emissivity:.8},1).metrics.find(m=>m.key==='T')!
  return readCell(digits(m.value,m.digits))
}
assert.equal(T(0),26.68)
assert.equal(T(10),32.73)
assert.equal(Number((30+(T(0)-20)/2-T(10)).toFixed(2)),.61)
})
