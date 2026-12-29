import {test} from 'node:test'
import assert from 'node:assert/strict'
import {handInRecord,newer,transferable,type Entry} from '../../src/core/records'
import {validPayload} from '../../src/core/payload'
import {fieldNotes} from '../../src/degree/field'
import {compare,emptyCells,inspect,readSet,report,verdict} from '../../src/degree/field/record'
import {fieldUrl,history,key} from '../../src/degree/field/progress'
import {findStudy} from '../../src/degree/discovery'
import {labels} from '../../src/degree/field/labels'

const stripe=fieldNotes.find(r=>r.course==='calc2')!
function book(){
  const all=new Map<string,Entry>()
  let time=100
  function put<T>(key:string,value:T){
    const entry={key,value,at:time++,rev:'cell-'+time}
    assert(transferable(entry),key)
    const old=all.get(key)
    if(!newer(entry,old))return false
    all.set(key,entry)
    return true
  }
  function entry<T=unknown>(key:string){return all.get(key) as Entry<T>|undefined}
  return {entry,put,all}
}

test('Thirty-four distinct activities are discoverable, use specific quantities and begin with no assumed readings',async()=>{
  const b=book(),targets=new Set<string>()
  for(const row of fieldNotes){
    const {activity:a,example}=await row.read()
    assert.equal(findStudy(a.title)[0]?.href,fieldUrl(a.course),a.title)
    targets.add(labels(a).target)
    assert.equal(history(b,row).recent.at,-1)
    const blank=readSet(b,row,a,'a')
    assert(!blank.fresh&&!blank.seen&&!blank.first)
    assert.deepEqual(blank.cells,emptyCells(a))
    const problem=compare(b,row,a,'a',blank.cells)
    assert(problem&&problem.row===0)
    assert.equal(b.all.size,0)
    const cells=example.rows.map(line=>line.map(String))
    const value={prediction:'My plan',cells}
    for(const part of ['a','b'] as const){
      const draft=key(row,`${part}-cells`),first=key(row,`${part}-first`),last=key(row,`${part}-last`)
      assert(!handInRecord(draft)&&!handInRecord(last)&&handInRecord(first))
      assert(validPayload(draft,blank.cells)&&validPayload(draft,cells))
      for(const address of [first,last]){
        assert(validPayload(address,value))
        for(const bad of [{cells},cells,{...value,score:1},{...value,prediction:'x'.repeat(1601)},
          {...value,cells:blank.cells},{...value,cells:cells.slice(1)},{...value,cells:cells.map(line=>line.slice(1))},
          {...value,cells:cells.map(line=>line.map(()=>'-'))},{...value,cells:cells.map(line=>line.map(()=>'1000001'))}]){
          assert(!validPayload(address,bad),address)
        }
      }
      assert(!validPayload(first,null))
      assert(validPayload(last,null)&&validPayload(draft,null))
    }
  }
  assert.equal(targets.size,34)
})

test('Editing the first prediction or the grid cannot rewrite the first comparison, and a repeat has its own readings',async()=>{
  const b=book(),r=stripe
  const {activity:a,example}=await r.read()
  const draft=key(r,'a-cells'),first=key(r,'a-first')
  const cells=example.rows.map(line=>line.map(String))
  const changed=cells.map(row=>[row[0]==='0'?'3':row[0],'4','1.25'])
  b.put(key(r,'prediction'),'First idea')
  b.put(draft,cells)
  assert.equal(compare(b,r,a,'a',cells),undefined)
  assert.equal(readSet(b,r,a,'a').first?.prediction,'First idea')
  assert.equal(readSet(b,r,a,'a').result?.calculation?.result[0],19)
  const original=b.entry(first)
  b.put(key(r,'prediction'),'Revised idea')
  b.put(draft,changed)
  assert.equal(readSet(b,r,a,'a').result,undefined)
  assert(!b.put(first,{prediction:'Replacement',cells}))
  assert.equal(compare(b,r,a,'a',changed),undefined)
  assert.equal(readSet(b,r,a,'a').result?.calculation?.result[0],20)
  assert.equal(readSet(b,r,a,'a').last?.prediction,'Revised idea')
  const second=emptyCells(a)
  second[0][0]='−'
  b.put(key(r,'b-cells'),second)
  assert(compare(b,r,a,'b',second))
  assert(!b.entry(key(r,'b-first')))
  assert.equal(b.entry(first),original)
  assert.equal(history(b,r).recent.resume,'/courses/calc2/field-notes#set-b')
  const text=report(b,r,a)
  for(const s of ['Set A · First comparison','Set A · Latest comparison','Set B · Unchecked draft','First idea','Revised idea','19 grid steps','20 grid steps'])assert(text.includes(s),s)
  assert(!text.includes(example.note))
})

test('Changed or corrupt fixed cells in an imported record do not produce a current comparison',async()=>{
  const b=book(),r=stripe,{activity:a,example}=await r.read()
  const bad=example.rows.map(([y,,k])=>[String(y),'3',String(k)])
  b.put(key(r,'a-first'),{cells:bad,prediction:''})
  const v=readSet(b,r,a,'a')
  assert(!v.fresh&&!v.result)
  assert(v.cells.every(row=>row[1]==='4'))
  assert.deepEqual(v.first?.cells,bad)
  assert.equal(compare(b,r,a,'a',v.cells),undefined)
  assert(readSet(b,r,a,'a').fresh)
  assert.equal(readSet(b,r,a,'a').first?.cells[0][1],'3')
})

test('A favorable arithmetic result alone cannot clear the method check',async()=>{
  const {activity:a}=await stripe.read()
  const result=inspect(a,[['3','4','1'],['0','4','1'],['0','4','1'],['0','4','1']])
  assert(!result.issue)
  assert.equal(result.calculation.outcome,'within')
  assert.equal(verdict(result),'Review the readings')
  assert.match(result.notes[0],/rise/)
  const empty=emptyCells(a)
  empty[0][0]='1'
  const bad=inspect(a,empty).issue
  assert(bad&&bad.column===0&&bad.row===0&&bad.message.includes('increments'))
})

test('A new edition keeps prior work accessible and never copies its grid into the revised activity',async()=>{
  const b=book()
  const r={...stripe,edition:'123456789abc',previous:[stripe]}
  const {activity:a,example}=await stripe.read()
  compare(b,stripe,a,'a',example.rows.map(line=>line.map(String)))
  assert.equal(history(b,r).active.path,fieldUrl(r.course)+'?edition='+stripe.edition)
  assert(!readSet(b,r,a,'a').first)
  b.put(key(r,'prediction'),'New question')
  assert.equal(history(b,r).active.row,r)
  assert.equal(history(b,r,stripe.edition).active.row,stripe)
  assert.equal(history(b,r,'does-not-exist').active.row,r)
  assert(!validPayload(key(r,'prediction')+':first','x'))
  assert(!validPayload(key(r,'prediction'),'x'.repeat(1601)))
})
