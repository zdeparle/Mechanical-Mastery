import test from 'node:test'
import assert from 'node:assert/strict'
import {weeks} from '../../src/degree/editions'
import {recallSets} from '../../src/degree/returns'
import {papers} from '../../src/degree/papers'
import {evaluate,problemKey} from '../../src/degree/mark'
import {syntax} from '../../src/degree/paper'
import {beforeRevision} from './issueHistory'
import prior from '../../src/degree/earlier.json'
import retired from '../../src/degree/recall/archive/earlier.json'
import type {Exercise} from '../../src/degree/types'

// Work in integer ticks. The sign of the increment points toward violation.
// Each predicate substitutes the proposed size into the actual constraint.
// None calls a solver from the subject text or compares with a stored answer.
type Proof=[id:string,unit:string,scale:number,ticks:number,increment:number,allowed:(x:number)=>boolean,
  alternate:string,formerlyAccepted:string]
const proofs:Proof[]=[
  ['computing/03/1','mm',1e6,50070000,1,x=>x+30000<=50100000,'5.007 cm','50.0701'],
  ['computing/03/recall','mm',1e6,36000,1,x=>26064000+x<=26100000&&26064000-x>=25950000,'36 μm','0.03605'],
  ['graphics/05/4','mm',1e6,60000000,-1,x=>30*x>=150e6*12,'6 cm','59.999'],
  ['graphics/mid-b/5','mm',1e6,120000000,-1,x=>(50-20)*x>=240e6*15,'0.12 m','119.9'],
  ['graphics/final-a/4','mm',1e6,36600000,1,x=>47850000-10050000-x>=2*600000,'3.66 cm','36.64'],
  ['chemistry/final-b/20','mm',1e6,2700000,1,x=>120*x<=(3000-120*10)*180000&&18*x<=90000000,'2700 μm','2.704'],
  ['solids/07/3','mm',1e6,50000000,1,x=>72*x<=2*1800e6,'0.05 m','50.02'],
  ['materials/mid-a/7','mm',1e6,14000000,1,x=>52e6-(x-8e6)-2e6>=44e6,'1.4 cm','14.01'],
  ['graphics/final-a/8','mm',1e6,70000,-1,x=>80000-x<=4000+6000,'70 μm','0.06992'],
  ['graphics/final-b/8','mm',1e6,15021000,1,x=>15028000-x-12000>=-5000,'15021 μm','15.02105'],
  // For the drill point, 3 h² = r² and h must fit below the cylindrical portion.
  ['graphics/mid-b/10','mm',1000,21465,-1,x=>x>=18000&&3*(x-18000)**2>=6000**2,'21465 μm','21.45'],
  // The face setting is in micrometers. Test both offsets in nanometers.
  ['graphics/final-b/1','mm',1000,30825,1,x=>(30000+2*x)**2+40000**2<=100000**2,'30825 μm','30.85'],
  ['graphics/final-b/17','°C',10,1033,1,x=>30000-24*(x-200)>=10000,'217.94 °F','103.4'],
  ['calc2/final-b/20','',1e6,15811,1,x=>2*x*x<=500000000,'1.5811%','0.015813'],
  ['computing/final-a/9','L/min',1000,46710,-1,x=>100*(x-250)>=92*50500,'778.5 mL/s','46.705'],
  ['graphics/final-a/20','N',1000,36000,1,x=>90*x<=3600000&&2*x<=72000,'0.036 kN','36.04'],
  ['physics2/final-a/20','m/s',1e6,1200000,1,x=>x<=8*(180000-30000),'4.32 km/h','1.201'],
  ['materials/final-a/20','kN',1000,15000,1,x=>x<=180*120&&17*x<=850*300,'15000 N','15.01'],
  ['statics/04/recall','N',1000,560000,1,x=>7*240000-3*x>=0,'0.56 kN','560.05'],
  ['physics1/10/5','mm²',1000,75000,-1,x=>5000*600*1000<=200000*x/5,'0.75 cm²','74.9']
]

async function select(id:string,wrong:string):Promise<Exercise>{
  const [course,part,slot]=id.split('/')
  if(slot==='recall'){
    const set=recallSets.find(t=>t.course===course)!
    const ref=set.items.find(r=>r.week===part)!
    const row=(await set.read()).find(r=>r.week===part)!
    const old=retired.find(r=>r.course===course&&r.week===part&&r.reason.includes('rounded boundary'))
    assert(old&&ref.prior?.includes(old.edition),id)
    assert.equal(old.checks[0].prompt,row.checks[0].prompt)
    return row.checks[0]
  }
  const i=Number(slot)-1
  if(/^\d\d$/.test(part)){
    const w=weeks.find(t=>t.course===course&&t.id===part)!
    const q=(await w.read()).practice[i]
    const original=w.former?.[i+1]?.map(code=>problemKey(w,i).replace(/[a-f0-9]{12}$/,code))
      .map(k=>(prior as Record<string,{reason:string,prompt:string}>)[k])
    assert(original?.some(r=>r.reason==='precision'&&r.prompt===q.prompt),id)
    return q
  }
  const p=papers.find(t=>t.course===course&&t.id===part&&t.current)!
  const old=(await beforeRevision(p).read()).questions[i].task
  assert.equal(evaluate(old,wrong).state,'correct',id+' retains the earlier tolerance')
  return (await p.read()).questions[i].task
}

for(const [id,unit,scale,ticks,increment,allowed,alternate,credited] of proofs){
  test(id+' · the stated constraint excludes the next available setting',async()=>{
    const q=await select(id,credited)
    assert(q.kind==='number')
    assert.equal(q.unit,unit)
    assert.equal(q.context,unit==='mm'?'length limit':'specified limit')
    assert.equal(q.abs,0)
    assert.equal(q.value,ticks/scale)
    assert(allowed(ticks))
    assert(allowed(ticks-increment))
    assert(!allowed(ticks+increment))
    const wrong=Math.round(Number(credited)*scale)
    assert(!allowed(wrong))
    assert.equal(Number(credited),wrong/scale)
    for(const attempt of [String(ticks/scale),alternate])assert.equal(evaluate(q,attempt).state,'correct',attempt)
    for(const attempt of [credited,String((ticks+increment)/scale),String((ticks-increment)/scale)]){
      assert.equal(syntax(q,attempt),'',attempt)
      assert.equal(evaluate(q,attempt).state,'miss',attempt+' is not the requested extremum')
    }
  })
}
