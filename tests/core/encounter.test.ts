import assert from 'node:assert/strict'
import test from 'node:test'
import {getItem} from '../../src/bank'
import {answer,at,record} from '../recovery/examples'
import {amend,draftKey,edit,openSheet,submit} from '../../src/core/cards'
import {parseArchive,transferable} from '../../src/core/records'
import {assemble,chapterPlan,finish,present,score,type Sheet} from '../../src/core/sheets'
import {dayAt,summary} from '../../src/core/study'
import {Vault,vault} from '../../src/core/vault'

const skill='06-03'
const initial=async()=>[answer(await getItem(skill,'concept'),0),answer(await getItem(skill,'apply'),0)]
const paper=(id:string)=>assemble(chapterPlan('06','A'),[],id,at(0)+500)
const submitLater=(s:Sheet)=>finish(s,'return',at(8))
const fill=(s:Sheet,i:number)=>{
  assert.equal(s.questions[i].item.skill,skill)
  s.questions[i].answer=s.questions[i].item.key
}
const day=(d:number)=>dayAt(at(d))

test('a late hand-in of saved answers earns marks without advancing the review interval or retention',async()=>{
  const start=await initial()
  const s=await paper('saved')
  assert.equal(s.questions[2].presented,null)
  assert.ok(vault.put(draftKey(s.id),s))
  for(const i of [2,7]){
    assert.ok(amend(s.id,{index:i},at(0)+1000))
    const current=openSheet(s.id)!
    edit(current,{answer:current.questions[i].item.key})
  }
  assert.ok(amend(s.id,{review:true},at(0)+2000))
  assert.ok(amend(s.id,{review:false,index:2},at(8)-1000))
  const sent=submit(s.id,at(8))!
  assert.equal(sent.at,at(8))
  assert.equal(score(sent.rows).points,2)
  assert.equal(submit(s.id,at(9)),sent)
  const book=record([...start,...sent.rows]),e=book[skill]
  assert.equal(e.state,'Independent')
  assert.equal(e.reviewIndex,0)
  assert.equal(e.dueDay,start[0].day+1)
  assert.equal(e.due,true)
  assert.deepEqual(summary(book).delayed,{n:0,correct:0})
  assert.equal(sent.rows[2].presented?.at,at(0)+1000)
  assert.equal(sent.rows[7].presented?.at,at(0)+1000)
  assert.equal(sent.rows[6].presented?.at,at(0)+2000)
})

test('an unseen question in an earlier paper can still establish a later application on another device',async()=>{
  const start=await initial()
  const opened=present({...await paper('other-device'),index:2},at(1))
  fill(opened,2)
  const left=new Vault()
  assert.ok(left.put(draftKey(opened.id),opened))
  for(const schema of [1,2]){
    const right=new Vault()
    assert.equal(right.merge(parseArchive(JSON.stringify({...left.export(),schema}))),1)
    const s=right.get<Sheet>(draftKey(opened.id))!
    assert.equal(s.questions[2].presented?.day,day(1))
    assert.equal(s.questions[7].presented,null)
    const later=present({...s,index:7},at(7))
    fill(later,7)
    const sent=submitLater(later)
    const e=record([...start,...sent.rows])[skill]
    assert.deepEqual(e.delayed.map(a=>a.id),[sent.rows[7].id])
    assert.equal(e.state,'Retained')
    assert.equal(e.retained,at(8))
    assert.equal(score(sent.rows).correct,2)
    assert.equal(e.reviewIndex,2)
    assert.equal(e.dueDay,day(7)+4)
    assert.deepEqual(parseArchive(JSON.stringify({app:'mechanical-mastery',schema,
      entries:[{key:'submit:'+s.id,at:sent.at,rev:'original',value:sent}]}))[0].value,sent)
  }
})

test('reading the review list starts the clock, and older drafts use the original start as a conservative bound',async()=>{
  const start=await initial()
  for(const legacy of [false,true]){
    const raw=await paper('review')
    if(legacy)for(const q of raw.questions)delete q.presented
    const review=present({...raw,review:true},at(0)+800)
    const later=present({...review,index:2,review:false},at(7))
    fill(later,2)
    const sent=submitLater(later)
    assert.equal(sent.rows[2].presented?.at,legacy?raw.started:at(0)+800)
    assert.equal(record([...start,...sent.rows])[skill].state,'Independent')
    assert.equal(score(sent.rows).correct,1)
  }
})

test('an existing hand-in with no display metadata keeps its original evidence and marks',async()=>{
  const start=await initial()
  const oldPaper=await assemble(chapterPlan('06','A'),[],'early-edition',at(8)-1000)
  fill(oldPaper,2)
  const sent=submitLater(oldPaper)
  for(const a of sent.rows)delete a.presented
  const old={key:'submit:'+sent.id,value:sent,rev:'legacy',at:sent.at}
  const saved=JSON.stringify(old)
  assert.ok(transferable(old))
  assert.equal(record([...start,...sent.rows])[skill].state,'Retained')
  assert.equal(score(sent.rows).correct,1)
  assert.equal(JSON.stringify(old),saved)
})

test('a second copy of the same prompt cannot reset a saved or skipped question’s clock',async()=>{
  for(const chapter of ['05','07']){
    const id=chapter+'-03',plan=chapterPlan(chapter,'A')
    const start=[answer(await getItem(id,'concept'),0),answer(await getItem(id,'apply'),0)]
    const s=present({...await assemble(plan,start,'original-'+chapter,at(0)),index:2},at(0)+500)
    if(chapter==='05')s.questions[2].answer=s.questions[2].item.key
    assert.ok(vault.put(draftKey(s.id),s))
    const snapshot=JSON.stringify(s)
    if(chapter==='07'){
      const skipped=submit(s.id,at(0)+1000)!
      assert.equal(skipped.rows[2].grade.status,'unanswered')
      assert.equal(skipped.rows[7].presented,undefined)
    }
    const copy=present({...await assemble(plan,start,'copy-'+chapter,at(8)),index:2},at(8)+500)
    assert.equal(copy.questions[2].item.stem,s.questions[2].item.stem)
    for(const i of [2,7])copy.questions[i].answer=copy.questions[i].item.key
    assert.ok(vault.put(draftKey(copy.id),present({...copy,index:7},at(8)+800)))
    const report=submit(copy.id,at(8)+1000)!
    assert.equal(report.rows[2].presented?.at,at(0)+500)
    assert.equal(report.rows[7].presented?.at,at(8)+800)
    assert.equal(score(report.rows).points,2)
    assert.equal(record([...start,report.rows[2]])[id].state,'Independent')
    assert.deepEqual(record([...start,...report.rows])[id].delayed.map(r=>r.id),[report.rows[7].id])
    if(chapter==='05')assert.equal(JSON.stringify(openSheet(s.id)),snapshot)
  }
})

test('both elapsed time and the local date at first display must support a delayed application',async()=>{
  const start=await initial()
  const a=answer(await getItem(skill,'transfer'),8)
  const check=(when:number,date:number)=>record([...start,{...a,presented:{at:when,day:date}}])[skill].state
  assert.equal(check(at(7)-1000,start[0].day+7),'Independent')
  assert.equal(check(at(7),start[0].day+6),'Independent')
  assert.equal(check(at(7),start[0].day+7),'Retained')
  for(const presented of [{at:at(1),day:day(7)},{at:-1,day:0},{at:'today',day:day(8)},null]){
    assert.equal(transferable({key:'answer:'+a.id,at:a.at,rev:'bad',value:{...a,presented}}),false)
    if(presented!==null){
      const s=await paper('badtime')
      const q={...s.questions[0],presented}
      assert.equal(transferable({key:draftKey(s.id),at:s.started,rev:'bad',value:{...s,questions:[q]}}),false)
    }
  }
})
