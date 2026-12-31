import test from 'node:test'
import assert from 'node:assert/strict'
import {renderToStaticMarkup} from 'react-dom/server'
import {parseArchive,type Entry} from '../../src/core/records'
import {weeks} from '../../src/degree/editions'
import {displayed} from '../../src/degree/choices'
import {evaluate,fresh,problemKey,type Work} from '../../src/degree/mark'
import {firstKey,practiceEntry} from '../../src/degree/first'
import {originalAnswer,previous,type EarlierPrompt} from '../../src/degree/previous'
import earlier from '../../src/degree/earlier.json'

const week=(course:string,id:string)=>weeks.find(w=>w.course===course&&w.id===id)!
const pull=week('capstone1','03'),bar=week('capstone2','02'),coupon=week('capstone2','04')
const prompts:Record<string,EarlierPrompt>=earlier

test('opposite accelerations isolate drag only if velocity is matched',async()=>{
  const w=await pull.read(),calc=w.practice[4],decision=w.practice[5]
  assert(calc.kind==='number'&&decision.kind==='choice')
  assert.match(calc.prompt,/unknown mass/)
  assert.match(calc.prompt,/moving right at the same speed both times/)
  const first=26,second=17,a=1.5,m=(first-second)/(2*a),D=first-m*a
  assert.equal(m,3)
  assert.equal(second+m*a,D)
  assert.equal(evaluate(calc,String(D)+' N').state,'correct')
  assert.equal(evaluate(calc,'4.5 N').state,'miss')
  assert.match(decision.prompt,/separate test/)
  assert.match(decision.prompt,/right with acceleration \+1.5 .*left with acceleration −1.5/)
  // Reverse both velocity and acceleration. Using the original positive
  // 17 N drive force here would place both horizontal forces to the right.
  const returning=-D-m*a
  assert.equal((first+returning)/2,0)
  assert.equal((returning+D)/m,-a)
  assert.match(decision.solution[0].text,/average is zero/)
  const answer=displayed(decision).find(c=>c.option.text.startsWith('Drag has'))
  assert(answer)
  assert.equal(evaluate(decision,String(answer.index)).state,'correct')
})

test('the exaggerated bar uses a single vertical scale from the dashed datum',async()=>{
  const w=await bar.read(),fig=w.figures!['problem-5']!
  const svg=renderToStaticMarkup(fig.lines)
  const datum=Number(svg.match(/d="M26 ([\d.]+)H397"/)?.[1])
  const dots=Array.from(svg.matchAll(/<circle cx="([\d.]+)" cy="([\d.]+)"/g),m=>[+m[1],+m[2]])
  assert.equal(dots.length,3)
  const [A,B,X]=dots
  assert.equal((B[0]-A[0])/(X[0]-A[0]),150/400)
  const scale=(datum-A[1])/6
  assert(scale>0)
  const remote=6+400*(15-6)/150
  assert(Math.abs((datum-B[1])/scale-15)<1e-9)
  assert(Math.abs((datum-X[1])/scale-remote)<1e-9)
  assert.equal(evaluate(w.practice[4],remote+' μm').state,'correct')
})

test('the local gauge spans only the uniform section of the dog-bone',async()=>{
  const w=await coupon.read(),calc=w.practice[4],fig=w.figures!['problem-5']!
  assert.match(calc.prompt,/dog-bone .*uniform original cross section/)
  assert.match(fig.description,/straight, uniform gauge section/)
  const svg=renderToStaticMarkup(fig.lines)
  const neck=svg.match(/ ([\d.]+) 89H([\d.]+)Q/)
  const gauges=svg.match(/M([\d.]+) 84V124 M([\d.]+) 84V124/)
  assert(neck&&gauges)
  assert(+neck[1]<+gauges[1]&&+gauges[1]<+gauges[2]&&+gauges[2]<+neck[2])
  const modulus=(1000-200)/40*(120/.012)
  assert.equal(evaluate(calc,modulus+' MPa').state,'correct')
  assert.equal(evaluate(calc,modulus*(12/18)+' MPa').state,'miss')
})

test('all three retired questions preserve the original prompt, response and first check',async()=>{
  for(const [row,i,code,submitted,entry,original] of [
    [pull,4,'7b8df6548d39','0.0215 kN','21.5','The same bridge'],
    [pull,5,'f0fa24072a40','0','1','The second record'],
    [coupon,4,'136baa40aa86','200 GPa','200000 MPa','A prismatic elastic coupon'],
  ] as const){
    const active=problemKey(row,i),retired=active.replace(/[0-9a-f]{12}$/,code)
    assert.notEqual(active,retired)
    assert(row.former?.[i+1]?.includes(code))
    const view=prompts[retired]
    assert(view.prompt.startsWith(original))
    assert.equal(view.reason,'prompt')
    assert(!('correct' in view)&&!('value' in view))
    const draft:Work={...fresh,entry}
    const records=parseArchive(JSON.stringify({app:'mechanical-mastery',schema:2,entries:[
      {key:retired,value:draft,at:2,rev:'draft'},
      {key:firstKey(retired),value:{submitted,first:'met'},at:1,rev:'receipt'}
    ]}))
    const db={entry:<T>(key:string)=>records.find(r=>r.key===key) as Entry<T>|undefined}
    assert.equal(practiceEntry(db,active),undefined)
    const old=previous(db,active,row.former?.[i+1])
    assert.equal(old.length,1)
    assert.deepEqual(old[0].value,{...draft,submitted,first:'met',tries:1})
    if(i===5){
      assert.equal(originalAnswer(view,submitted),'Drag has the same signed value in both records.')
      assert.equal(originalAnswer(view,entry),'The force unit changes when velocity changes sign.')
    }else assert.equal(originalAnswer(view,submitted),submitted)
  }
})

test('the hotter rail loads the end plates in compression and stretches the cooler tie',async()=>{
  const w=await week('capstone2','10').read()
  const memo=w.drive!.response.join(' ')
  assert.match(memo,/rail pushes the end plates apart/)
  assert.match(memo,/cooler tie stretches/)
})
