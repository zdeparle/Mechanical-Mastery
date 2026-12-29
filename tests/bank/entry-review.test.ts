import {strict as assert} from 'node:assert'
import {test} from 'node:test'
import {getItem,grade,scenarioId,slots,variationWindow,type Answer,type Item} from '../../src/bank'
import {inspectFields} from '../../src/bank/grade'
import {skills} from '../../src/course/catalog'

// The review screen can validate only the response format, including the
// stated physical domain. Throw on any access to grading or simulation data.
function sealed(q:Item):Item {
  const hidden=new Set(['key','values','errors','solution','hints','choices','simulator','params'])
  return new Proxy(q,{get(target,property){
    if(hidden.has(String(property)))assert.fail('Review tried to read '+String(property)+' on '+q.id)
    return Reflect.get(target,property)
  }})
}

test('sealed review identifies all and only the quantities needing repair',async()=>{
  const moment=await getItem('04-01','apply')
  const angle=await getItem('04-01','debug')
  const reactions=await getItem('04-02','apply')
  const gas=await getItem('09-02','test2')
  const encoder=await getItem('08-01','transfer',0,'B')
  const rail=await getItem('06-03','test2')
  const entries:[Item,Answer,number[]][]=[
    [moment,'−15 N·m',[]],[moment,'30 N m',[]],[moment,'0.015 kNm',[]],
    [moment,'15 J',[0]],[moment,' ',[0]],[moment,'Infinity',[0]],
    [angle,'−30°',[0]],[angle,'181',[0]],[angle,'0',[]],[angle,'180',[]],
    [angle,'30',[]],[angle,'150',[]],[angle,'3.141 rad',[]],
    [reactions,['180 N',''],[1]],[reactions,['0.18 kN'],[1]],
    [reactions,['3 kg','60 m'],[0,1]],[reactions,['0.18 kN','75 N'],[]],
    [reactions,['0.18 kN','60 N'],[]],[reactions,'180 N',[0,1]],
    [gas,['200','−1 kPa','1 bar','1 kg'],[1,3]],
    [gas,['2 bar','','66 kPa'],[1,3]],[gas,[],[0,1,2,3]],
    [encoder,'−450 ticks',[]],[encoder,'−450.1',[0]],
    [rail,['25.5'],[0]],[rail,['33'],[0]],[rail,['25 kg'],[0]],
    [rail,['8'],[]],[rail,['25'],[]],[rail,['32'],[]],
  ]
  for(const [item,answer,issues]of entries){
    const label=item.id+' '+JSON.stringify(answer)
    const reported=inspectFields(sealed(item),answer)
    assert.deepEqual(reported,issues,label)
    assert.equal(reported.length>0,['invalid','unanswered'].includes(grade(item,answer).status),label)
  }
  assert.equal(grade(reactions,['0.18 kN','75 N']).status,'partial')
  assert.equal(grade(rail,['8']).score,1/3)
  assert.equal(grade(rail,['25']).status,'correct')
  assert.equal(grade(rail,['32']).status,'partial')
})

test('no key, plausible miss or selection state leaks through field inspection',async t=>{
  const seen=new Set<string>(),kinds=new Set<string>()
  let responses=0
  for(const {id}of skills)for(const slot of slots)for(const form of ['A','B']as const){
    if(slot==='exam'&&form!==(Number(id[4])%2?'A':'B'))continue
    for(let seed=0;seed<variationWindow;seed++){
      const item=await getItem(id,slot,seed,form)
      const key=scenarioId(item)
      if(seen.has(key))continue
      seen.add(key)
      kinds.add(item.kind)
      const sealedItem=sealed(item)
      const length=item.kind==='number'?1:item.kind==='vector'?item.fields.length:
        item.kind==='sketch'?item.xs.length:item.kind==='design'?item.controls.length:0
      assert.deepEqual(inspectFields(sealedItem,''),Array.from({length},(_,i)=>i),item.id)
      if(!length)assert.deepEqual(inspectFields(sealedItem,['unknown','unknown']),[])
      for(const response of [item.key,...item.errors.map(e=>e.answer)]){
        assert.deepEqual(inspectFields(sealedItem,response),[],item.id)
        responses++
      }
    }
  }
  assert.deepEqual([...kinds].sort(),['design','fbd','match','multi','number','order','single','sketch','vector'])
  t.diagnostic(seen.size+' delivered scenarios, '+responses+' submitted readings and selections')
})
