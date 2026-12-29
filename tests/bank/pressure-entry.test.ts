import {strict as assert} from 'node:assert'
import {test} from 'node:test'
import {answerText,getItem,grade,parseQuantity,scenarioId,slots,variationWindow,type Answer,type Item} from '../../src/bank'
import {inspectFields} from '../../src/bank/grade'

test('an explicit pressure reference survives unit changes, including below ambient',async()=>{
  const abs=await getItem('09-01','debug')
  const gauge=await getItem('10-01','mixed')
  const tank=await getItem('10-01','apply')
  const psi=.45359237*9.80665/.0254**2
  // The cell is 20 kPa below 98 kPa. The chamber is 60 mm of water below room pressure.
  const absolutePa=(98-20)*1000
  const relativePa=-1000*9.81*.060
  const examples:[Item,string[]][]=[
    [abs,['78 kPa absolute','78000 Pa (a)','0.78 bara','0.078 MPa abs.',absolutePa/psi+' psia','78 kPaA','7.8e4 N/m² (abs)']],
    [gauge,['−588.6 Pa gauge','−0.5886 kPa (g)','-588.6 PaG','−5.886e-3 barg',relativePa/psi+' psig','−588.6 Pa gage']],
    [tank,['40.525 kPa(g)','40525 Pa gauge','4.0525e−2 MPaG']],
  ]
  for(const [item,list]of examples)for(const text of list){
    assert.ok(grade(item,text).correct,text)
    assert.equal(answerText(item,text),text)
    assert.deepEqual(inspectFields(item,text),[])
  }
  assert.equal(grade(abs,'−1 Pa absolute').pattern,'outside-model')
  assert.equal(grade(gauge,'+588.6 Pa gauge').pattern,grade(gauge,'588.6').pattern)
})

test('the same family can ask for a final gauge reading and an absolute pressure trace',async()=>{
  const gauge=await getItem('09-02','debug')
  const trace=await getItem('09-02','debug',2)
  assert.ok(grade(gauge,'116 kPag').correct)
  // Even when the stem gives 100 kPa room pressure, use the requested datum.
  for(const text of ['116 kPa(a)','216 kPa absolute']){
    const wrong=grade(gauge,text)
    assert.equal(wrong.status,'invalid')
    assert.equal(wrong.pattern,'unit')
    assert.match(wrong.feedback,/gauge pressure/)
    assert.deepEqual(inspectFields(gauge,text),[0])
  }
  const entered=['120 kPa absolute','1.6 bar(a)','0.24 MPa(a)','360000 Pa abs']
  assert.ok(grade(trace,entered).correct)
  const swapped=entered.with(1,'160 kPag').with(3,'360 kPa gauge')
  assert.deepEqual(inspectFields(trace,swapped),[1,3])
  assert.match(grade(trace,swapped).feedback,/absolute pressure/)
  const partial=entered.with(2,'250 kPa(a)')
  assert.deepEqual(inspectFields(trace,partial),[])
  assert.equal(grade(trace,partial).score,.75)
  assert.deepEqual(grade(trace,partial),grade(trace,['120','160','250','360']))
})

test('a reference cannot turn a difference, resisting load, stress or unitless entry into an absolute reading',async()=>{
  const absolute=await getItem('09-01','debug')
  for(const text of ['78 absolute','78 (a)','78 kPaG absolute','78 g (a)','78 kPa(a)(a)','78 kPa abs. gauge','78 kPa × 1 absolute','78 kPa - 20 gauge']){
    assert.equal(grade(absolute,text).status,'invalid',text)
    assert.deepEqual(inspectFields(absolute,text),[0])
  }
  for(const item of [await getItem('10-01','debug'),await getItem('09-03','exam'),await getItem('05-01','test1')]){
    assert.ok(item.kind==='number')
    for(const suffix of [' gauge','(a)']){
      const text:string=item.key+' '+item.field.unit+suffix
      assert.equal(grade(item,text).status,'invalid',text)
      assert.deepEqual(inspectFields(item,text),[0])
    }
  }
  for(const text of ['78 kPa absolute','1 psig','1 bara'])assert.ok('error' in parseQuantity(text,'kPa'))
})

test('all 35 referenced readings retain the score and clue on current and earlier setups',async()=>{
  const seen=new Set<string>()
  const ref=(q:Item)=>q.skill==='10-01'||q.skill==='10-03'||q.id==='09-02-debug'&&q.kind==='number'?'gauge':'absolute'
  for(const id of ['09-01','09-02','10-01','10-03'])for(const slot of slots)for(const form of ['A','B']as const)for(let i=0;i<variationWindow;i++){
    const q=await getItem(id,slot,i,form)
    if((q.kind!=='number'&&q.kind!=='sketch')||!['Pa','kPa'].includes(q.field.unit)||q.id==='10-01-debug')continue
    if(seen.has(scenarioId(q)))continue
    seen.add(scenarioId(q))
    const legacy:Item=JSON.parse(JSON.stringify(q))
    delete legacy.setup
    const before=JSON.stringify(legacy)
    const tag=(v:Answer,name:string):Answer=>Array.isArray(v)?v.map(n=>n+' '+q.field.unit+' '+name):v+' '+q.field.unit+' '+name
    for(const item of [q,legacy]){
      const wrong=tag(q.key,ref(q)==='gauge'?'absolute':'gauge')
      assert.equal(grade(item,wrong).status,'invalid')
      assert.ok(inspectFields(item,wrong).length)
      for(const text of [q.key,...q.errors.map(e=>e.answer)]){
        const qualified=tag(text,ref(q))
        assert.deepEqual(grade(item,qualified),grade(q,text))
        assert.deepEqual(inspectFields(item,qualified),[])
      }
    }
    assert.equal(JSON.stringify(legacy),before)
  }
  assert.equal(seen.size,35)
})
