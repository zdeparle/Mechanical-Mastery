import {test} from 'node:test'
import assert from 'node:assert/strict'
import {parseQuantity,unitChoices} from '../../src/bank/units'
import {weeks} from '../../src/degree/editions'
import {investigations} from '../../src/degree/investigations'
import {papers} from '../../src/degree/papers'
import {begin,syntax,resultFor} from '../../src/degree/paper'
import {evaluate} from '../../src/degree/mark'
import type {Exercise} from '../../src/degree/types'

test('dollars, cents, annual flows and project-day costs preserve their dimensions',()=>{
  for(const [unit,value,attempts] of [
    ['USD',18.5,['18.50','18.5 USD','USD 18.5','US$18.5','$18.50','1850 cents','1850¢','1.85e3 cents','18.5 US dollars']],
    ['USD',-6.5,['−$6.50','USD −6.50','$-6.5','-650 cents','−6.5 dollars']],
    ['USD/yr',1210,['1210','1210 USD/yr','1210 USD per year','$1210/year','USD 1210 per year','121000 cents/yr']],
    ['USD/day',750,['750','750 USD/day','USD 750/day','$750 per day','75000 cents/day']]
  ] as const){
    assert.equal(unitChoices(unit).length,2)
    for(const text of attempts){
      const parsed=parseQuantity(text,unit)
      assert('value' in parsed,text)
      assert.equal(parsed.value,value,text)
    }
  }
  for(const text of ['18.5%','1850%','18.5 J','EUR 18.5','18.5 EUR','$18.50 USD','18.5 USD/year',
    '$18/day','18/2','$1,210','-$-6.5','USD 20+4','USD 1e400','$','US$NaN','USD 0.1%','1 USD 2 cents']){
    assert('error' in parseQuantity(text,'USD'),text)
  }
  assert('error' in parseQuantity('750 USD/day','USD/yr'))
  assert('error' in parseQuantity('750 USD/yr','USD/day'))
  assert('error' in parseQuantity('$50','N'))
  assert('error' in parseQuantity('50 cents','%'))
  assert('error' in parseQuantity('50 USD',''))
})

const isMoney=(q:Exercise)=>q.kind==='number'&&q.unit.startsWith('USD')
function verify(q:Exercise){
  if(q.kind!=='number'||!isMoney(q))return 0
  assert.equal(evaluate(q,String(q.value)).state,'correct')
  const cents=q.unit.replace('USD','cents')
  assert.equal(evaluate(q,q.value*100+' '+cents).state,'correct')
  assert.equal(evaluate(q,q.value*100+'%').state,'invalid')
  assert.equal(evaluate(q,q.value+' kg').state,'invalid')
  return 1
}
test('the cash amounts in weekly practice and investigations have explicit units',async()=>{
  let weekly=0,labs=0
  for(const row of weeks.filter(w=>w.course==='practice')){
    for(const q of (await row.read()).practice)weekly+=verify(q)
  }
  for(const row of investigations.filter(w=>w.course==='practice')){
    for(const q of (await row.read()).tasks)labs+=verify(q)
  }
  assert.equal(weekly,24)
  assert.equal(labs,6)
})

test('the four issued economics papers are still readable with their original answer contract',async()=>{
  const archived=['6707c16a8af689cd','8e210f211778aafc','c4ce6a397e4604d2','99dd9c023fae5ee0']
  const subjects=papers.filter(p=>p.course==='practice')
  const issued=subjects.filter(p=>archived.includes(p.edition))
  assert.equal(issued.length,4)
  let total=0
  for(const old of issued){
    assert(!old.current)
    const next=subjects.find(p=>p.current&&p.id===old.id)!
    const [paper,newer]=await Promise.all([old.read(),next.read()])
    const script=begin(old,'practice-'+old.edition,false,100)
    for(const [i,{task}] of paper.questions.entries()){
      const q=newer.questions[i].task
      if(task.kind!=='number'||q.kind!=='number'||!isMoney(q))continue
      total+=verify(q)
      assert.equal(task.unit,'')
      assert.equal(task.value,q.value)
      if(old.id==='final-a'&&i===19){
        const prior=subjects.find(p=>p.edition==='187b7759974bd196')
        assert(prior&&!prior.current)
        assert.equal(task.prompt,(await prior.read()).questions[i].task.prompt)
        assert.equal(task.prompt.replace('Report the threshold to the nearest dollar.',
          'Report the annual threshold in USD/yr, rounded to the nearest whole dollar per year.'),q.prompt)
      }else assert.equal(task.prompt,q.prompt)
      assert.equal(task.abs,q.abs)
      assert.equal(task.rel,q.rel)
      assert.equal(syntax(q,q.value+' '+q.unit),'')
      assert.notEqual(syntax(q,'1%'),'')
      script.rows[i].entry=String(task.value)
    }
    script.finished=120
    const grades=resultFor(script,paper)
    assert(grades.right>0)
    assert.equal(grades.right+grades.empty,old.length)
  }
  assert.equal(total,30)
})
