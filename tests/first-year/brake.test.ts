import {test} from 'node:test'
import assert from 'node:assert/strict'
import {createElement} from 'react'
import {renderToStaticMarkup as render} from 'react-dom/server'
import {fixed} from '../../src/rigs/format'
import {loadRig} from '../../src/rigs'
import {fieldNotes} from '../../src/degree/field'
import {key} from '../../src/degree/field/progress'
import {review} from '../../src/degree/field/review'
import {verdict,compare,readSet,report} from '../../src/degree/field/record'
import {CheckMethod} from '../../src/degree/field/Brake'
import type {Entry} from '../../src/core/records'

const row=fieldNotes.find(item=>item.course==='physics1')!

test('all 35 independent brake speeds accept the displayed stroke and preserve both sides of the criterion',async()=>{
  const {activity:a}=await row.read()
  const rig=await loadRig('03-02')
  assert.equal(a.rig,'/lab/'+rig.id)
  const data:number[][]=[]
  for(let n=5;n<=40;n++){
    const v=n/10
    const m=rig.solve({speed:v,mass:12,brake:36,record:2},1).metrics.find(m=>m.key==='stroke')!
    assert.equal(m.digits,4)
    const x=Number(fixed(m.value,m.digits))
    assert(Math.abs(x-12*v*v/(2*36))<=.00005+1e-12)
    if(n!==30)data.push([v,n/20,x])
    else assert.equal(x,1.5)
  }
  let within=0,outside=0
  for(const [i,r] of data.entries()){
    const first=[...r]
    const others=data.filter((_,j)=>j!==i).slice(0,2)
    const set=[first,...others]
    assert.deepEqual(review(a,set).notes,[],String(first))
    first[2]=Number(fixed(r[2]+0.0001,4))
    assert.match(review(a,set).notes.join(' '),/Stopping stroke in row 1/)
    first[2]=r[2]
    first[1]=Number(fixed(r[1]-.001,3))
    assert.match(review(a,set).notes.join(' '),/estimate in row 1/)
  }
  // All triples of distinct independent settings. The line is 1.5 v / 3.
  for(let i=0;i<33;i++)for(let j=i+1;j<34;j++)for(let k=j+1;k<35;k++){
    const rows=[data[i],data[j],data[k]]
    const agrees=rows.every(([v])=>Math.abs(v*v-3*v)<=.9)
    assert.equal(verdict(review(a,rows)),agrees?'Within the limit':'Outside the limit')
    if(agrees)within++
    else outside++
  }
  assert(within>0&&outside>0&&within+outside===6545)
})

test('the analytic check opens after a comparison, keeps the original and warns about both zero columns and copied predictions',async()=>{
  const {activity:a,example}=await row.read()
  const records=new Map<string,Entry>()
  const db={
    put<T>(id:string,value:T){records.set(id,{key:id,value,at:1,rev:'local'});return true},
    entry<T>(id:string){return records.get(id) as Entry<T>|undefined}
  }
  const cells=example.rows.map(([v])=>[String(v),'0','0'])
  db.put(key(row,'a-cells'),cells)
  assert(!readSet(db,row,a,'a').result)
  assert(!report(db,row,a).includes(a.check))
  assert(!render(createElement(CheckMethod,{a,compared:false})).includes(a.check))
  assert(!compare(db,row,a,'a',cells))
  assert.match(report(db,row,a),/Review the readings/)
  assert.match(report(db,row,a),/estimate in rows 1, 2, 3/)
  assert.match(report(db,row,a),/Stopping stroke in rows 1, 2, 3/)
  assert(report(db,row,a).includes(a.check))
  assert.match(render(createElement(CheckMethod,{a,compared:true})),/^<details /)
  const copy=example.rows.map(([v,p])=>[v,p,p])
  assert.equal(verdict(review(a,copy)),'Review the readings')
  assert.equal(verdict(review(a,example.rows)),'Outside the limit')
  const corrected=example.rows.map(r=>r.map(String))
  db.put(key(row,'a-cells'),corrected)
  assert(!readSet(db,row,a,'a').result)
  assert(!compare(db,row,a,'a',corrected))
  const saved=readSet(db,row,a,'a')
  assert.deepEqual(saved.first?.cells,cells)
  assert.deepEqual(saved.last?.cells,corrected)
  assert(saved.result&&!saved.result.issue)
  assert.equal(saved.result.calculation.result[0],.6667)
})
