import {test} from 'node:test'
import assert from 'node:assert/strict'
import {evaluate} from '../../src/degree/mark'
import {earlierCases, extended} from '../../src/degree/extended'

test('the adjustable pen trial is independent of production choices and the specified dial has exactly one passing position',async()=>{
  const current=extended.find(c=>c.course==='controls'&&c.week==='07')!
  const old=earlierCases.find(c=>c.course==='controls'&&c.edition==='f15996c613ca')!
  const a=(await current.read()).main
  const b=(await old.read()).main
  const before=b.tasks[2],now=a.tasks[2]
  assert(before.kind==='choice'&&now.kind==='choice')
  assert.equal(before.options[before.correct].text,'166 N/m')
  assert.equal(now.options[now.correct].text,'160 N/m')
  const prior=await earlierCases.find(c=>c.course==='controls'&&c.edition==='4bc249debbe9')!.read()
  assert.deepEqual(prior.main.tasks.slice(0,2),b.tasks.slice(0,2))
  assert.deepEqual(a.tasks[1],b.tasks[1])
  for(const [stage,cutoff] of [['main',288],['transfer',170]] as const){
    const issued=prior[stage].tasks[0],live=(await current.read())[stage].tasks[0]
    assert(issued.kind==='number'&&live.kind==='number')
    assert.equal(live.value,cutoff)
    assert.equal(issued.value,live.value)
    assert.equal(live.abs,0)
    assert.equal(live.context,'specified limit')
    for(const offset of [-.005,.005]){
      const value=String(cutoff+offset)+' N/m'
      assert.equal(evaluate(issued,value).state,'correct')
      assert.equal(evaluate(live,value).state,'miss')
    }
    assert.equal(evaluate(live,String(cutoff/1000)+' N/mm').state,'correct')
  }
  const dial=now.options.map(o=>parseFloat(o.text))
  assert.deepEqual(dial,[140,160,190])
  assert(a.brief.includes(dial.slice(0,-1).join(', ')+' and '+dial.at(-1)+' N/m'))
  assert(!dial.includes(166))
  const accepted=dial.map(k=>{
    // Solve the monotone cubic in squared angular frequency by Newton iteration.
    let u=64
    for(let step=0;step<12;step++){
      const f=4*u*(36+u)*(324+u)-324*k*k
      u-=f/(4*(3*u*u+720*u+36*324))
    }
    const w=Math.sqrt(u)
    assert(Math.abs(Math.hypot(12*w,2*u)*Math.hypot(1,w/18)-k)<1e-10)
    const phase=Math.atan2(12*w-2*u*w/18,(2+12/18)*u)*180/Math.PI
    const lag=12*25/k
    assert(now.solution.some(line=>line.text.includes(phase.toFixed(2)+'°')&&line.text.includes(lag.toFixed(3))))
    return phase>=13&&lag<=2&&k>0&&k<288
  })
  assert.deepEqual(accepted,now.options.map((_,i)=>i===now.correct))
})
