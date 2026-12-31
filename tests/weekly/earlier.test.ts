import {test} from 'node:test'
import {limitHistory,beforeRevision} from '../assessment/issueHistory'
import assert from 'node:assert/strict'
import type {Entry} from '../../src/core/records'
import {transferable} from '../../src/core/records'
import {weeks} from '../../src/degree/editions'
import {investigations} from '../../src/degree/investigations'
import {labKey} from '../../src/degree/labs/record'
import rotations from '../assessment/rotations.json'
import {papers} from '../../src/degree/papers'
import {solutionFor} from '../../src/degree/paper'
import {problemKey,type Work} from '../../src/degree/mark'
import {originalAnswer,previous,type EarlierPrompt} from '../../src/degree/previous'
import raw from '../../src/degree/earlier.json'
const saved:Record<string,EarlierPrompt>=raw

test('all previous responses remain individually reachable using their exact original choices',()=>{
  const all=new Set<string>(),live=new Set<string>()
  const db={entry<T>(key:string):Entry<T>|undefined{
    if(key.endsWith('-first'))return undefined
    const version=saved[key]
    assert(version,key)
    const submitted=version.choices?'0':'2 mm'
    const work:Work={entry:submitted,submitted,tries:1,first:'miss',help:false,reveal:false}
    const row={key,value:work,rev:'backup',at:90}
    assert(transferable(row))
    return row as Entry<T>
  }}
  function check(slot:string,former?:string[]){
    assert(!live.has(slot)&&!saved[slot],slot)
    live.add(slot)
    const old=previous(db,slot,former)
    assert.equal(old.length,former?.length??0)
    for(const r of old){
      assert(!all.has(r.key),r.key)
      all.add(r.key)
      const view=saved[r.key]
      assert(view.prompt&&!('correct' in view)&&!('value' in view)&&!('check' in view))
      assert.equal(originalAnswer(view,r.value.submitted),view.choices?.[0]??'2 mm')
      assert.equal(originalAnswer(view,''),'No answer entered')
      if(view.choices){
        assert.equal(originalAnswer(view,'100'),'No matching choice')
        view.choices.forEach((option,i)=>assert.equal(originalAnswer(view,String(i)),option))
      }
    }
  }
  for(const w of weeks)w.problems.forEach((_,i)=>check(problemKey(w,i),w.former?.[i+1]))
  for(const r of investigations)for(let i=1;i<=r.tasks;i++)check(labKey(r,`q${i}`),r.former?.[i])
  assert.deepEqual([...all].sort(),Object.keys(saved).sort())
})

test('revising the line-density field keeps earlier lab reports, predictions, selected rows and unaffected calculations together',()=>{
  const row=investigations.find(r=>r.course==='physics1'&&r.week==='13')!
  for(const part of ['analysis','prediction','opened','report','q1','q2'] as const)
    assert.equal(labKey(row,part),'coursework:physics1:13:lab-3766f7f92f66-'+part)
  assert.notEqual(labKey(row,'q3'),'coursework:physics1:13:lab-3766f7f92f66-q3')
  assert(row.former?.[3].includes('3766f7f92f66'))
})

test('issued papers retain their original numerical keys and choice indices across explicitly recorded changes',async()=>{
  const current=papers.filter(r=>r.current),old=papers.filter(r=>!r.current)
  assert.equal(current.length,136)
  assert(old.length>=135)
  for(const pub of old){
    const active=current.find(r=>r.course===pub.course&&r.id===pub.id)!
    const reference=beforeRevision(active)
    // Every later transition has a separate per-slot check in
    // new-editions.test.ts and limit-editions.test.ts.
    if(pub===reference||limitHistory(active).includes(pub))continue
    const prior=await pub.read()
    // The paper after the question rotation can itself be archived for written units.
    const rotation=rotations.find(r=>r.id===pub.course+'/'+pub.id&&r.after!==pub.edition)
    const now=await reference.read()
    assert.equal(prior.questions.length,now.questions.length)
    for(const [i,{task:q,week}] of prior.questions.entries()){
      const {task:t,week:w}=now.questions[i]
      assert.equal(week,w)
      assert.equal(q.kind,t.kind)
      if(q.kind==='number'&&t.kind==='number'){
        const change=rotation?.revisions.find(r=>r.slot===i+1)
        if(change){
          assert.equal(q.value,change.old,'archived answer for '+rotation!.id+' #'+(i+1))
          assert.equal(t.value,change.next,'new answer for '+rotation!.id+' #'+(i+1))
        }else assert.equal(q.value,t.value)
        if(t.discrete){
          assert.equal(t.abs,0)
          assert.equal(t.rel??0,0)
          assert(q.abs>=t.abs&&(q.rel??0)>=(t.rel??0))
        }else{
          const exact=['graphics/final-a#9','graphics/final-b#16','controls/final-a#6','numerical/final-b#11']
          const limit=rotation?.amendments.some(a=>a.slot===i+1&&a.fields.includes('context'))
          if(limit)assert.equal(t.context,'length limit')
          if(limit||exact.includes(pub.course+'/'+pub.id+'#'+(i+1))){
            assert.equal(t.abs,0)
            assert(q.abs>=0)
          }else if(rotation?.amendments.some(a=>a.slot===i+1&&a.fields.includes('abs'))){
            assert(t.abs>0&&t.abs<q.abs)
          }else assert.equal(q.abs,t.abs)
          assert.equal(q.rel,t.rel)
        }
      }else if(q.kind==='choice'&&t.kind==='choice'){
        assert.equal(q.correct,t.correct)
        assert.equal(q.options.length,t.options.length)
      }
    }
  }
  const graphic=old.find(r=>r.edition==='b262e14a777d7238')!
  const q=(await graphic.read()).questions[9].task
  assert(q.solution[0].text.includes('first option'))
  const text=solutionFor(graphic,9,q).map(s=>s.text).join(' ')
  assert(text.includes('0.09 mm')&&!text.includes('first option'))
  assert.equal(solutionFor(graphic,10,q),q.solution)
  assert(q.solution[0].text.includes('first option'))
})
