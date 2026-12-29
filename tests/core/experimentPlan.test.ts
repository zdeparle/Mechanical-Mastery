import {test} from 'node:test'
import assert from 'node:assert/strict'
import {chapters,skills} from '../../src/course/catalog'
import {buildSequence,experiments} from '../../src/course/experiments'
import {studies} from '../../src/course/shortSession'
import {dayPlan,comparedTrials,makeDay,updateTask,ongoing,selectedTrial,suggestedRoute,dayLink,todayKey,todayRoute,planForReturn,type Today,type DailyTask} from '../../src/core/daily'
import {evidenceFor,summary,type Mode} from '../../src/core/study'
import {transferable} from '../../src/core/records'

const trial=(steps:DailyTask[])=>steps.find(s=>s.kind==='trial')!.skills[0]
function comparison(id:string,t:number,minutes=5){
  const p=makeDay('compare-'+t,dayPlan(evidenceFor([]),minutes,'build',undefined,true,undefined,{experiment:id}),'build',t)
  const shown:Today={...p,trial:{...p.trial,opened:true,seen:[0,1],selected:1,prediction:'?',interpret:true}}
  return updateTask(shown,0,{status:'done'},t+1)
}
test('an ungraded circuit can visit 48 distinct experiments on each path without moving a single evidence date',()=>{
  const ids=skills.map(s=>s.id)
  assert.deepEqual([...buildSequence].sort(),ids)
  assert.deepEqual(Object.keys(studies).sort(),ids)
  assert.equal(new Set(Object.values(experiments)).size,48)
  assert.deepEqual(buildSequence.slice(0,3),['06-03','06-02','06-01'])
  const book=evidenceFor([])
  const original=structuredClone(book)
  for(const goal of ['build','refresh','foundations'] as Mode[]){
    const plans:Today[]=[]
    for(let i=0;i<ids.length;i++){
      const last=plans[0]?dayLink(plans[0]):undefined
      const next=dayPlan(book,5,goal,last,true,undefined,{plans})
      const id=trial(next)
      assert.equal(id,goal==='build'?buildSequence[i]:ids[i])
      assert.ok(!comparedTrials(plans).has(id))
      const plan=comparison(id,10+2*i)
      assert(transferable({key:todayKey(plan.id),value:plan,rev:'plan',at:200}))
      plans.unshift(plan)
    }
    const first=trial(plans.at(-1)!.tasks)
    assert.equal(trial(dayPlan(book,15,goal,undefined,true,undefined,{plans})),first)
    plans.push(comparison(first,500))
    assert.equal(trial(dayPlan(book,30,goal,undefined,true,undefined,{plans})),trial(plans.at(-3)!.tasks))
    assert.equal(comparedTrials(plans).size,48)
  }
  assert.deepEqual(book,original)
  assert.equal(summary(book).independent,0)
})
test('the register ignores older editions, partial and skipped work and honors completed trials in a longer plan',()=>{
  const p=comparison('06-03',30)
  const t=p.trial
  const other:Today[]=[
    {...p,trial:{...t,edition:undefined}},
    {...p,trial:{...t,seen:[0]}},
    {...p,trial:{...t,interpret:false}},
    {...p,tasks:p.tasks.map(s=>({...s,status:'skipped'}))},
    {...p,finished:0,tasks:p.tasks.map(s=>({...s,status:''}))}
  ]
  const book=evidenceFor([])
  const choose=(plans:Today[])=>trial(dayPlan(book,5,'build',undefined,true,undefined,{plans}))
  assert.equal(choose(other),'06-03')
  const longer=comparison('06-03',40,15)
  assert.equal(ongoing(longer),1)
  assert.equal(longer.finished,0)
  assert.equal(choose([...other,longer]),'06-02')
  assert.equal(comparedTrials([longer,p]).get('06-03'),40)
  assert.equal(comparedTrials([p,longer]).get('06-03'),40)
  assert.equal(choose([p,comparison('06-02',80),comparison('05-04',100)]),'06-01')
})
test('one chosen experiment changes the trial, relevant practice and quiz together without replacing due reviews',()=>{
  const book=evidenceFor([])
  for(const [i,e] of Object.values(book).entries()){e.last=i+1;e.due=true;e.dueDay=i+1}
  const last={id:'01-01',route:'/lab/01-01',name:'Check units',detail:'',minutes:5}
  const plans=[comparison('06-03',50)]
  const before=structuredClone(plans)
  for(const {lessons} of chapters)for(const {id} of lessons){
    assert.equal(selectedTrial(suggestedRoute(id).slice(6)),id)
    for(const m of [5,15,30]){
      const auto=dayPlan(book,m,'build',last,true,undefined,{plans})
      assert.equal(trial(auto),'01-01')
      const tasks=dayPlan(book,m,'build',last,true,undefined,{plans,experiment:id})
      assert.deepEqual(tasks.filter(t=>t.kind==='recall'),auto.filter(t=>t.kind==='recall'))
      assert(tasks.every(t=>t.kind==='recall'||t.skills.includes(id)))
      assert.equal(trial(tasks),id)
      assert.equal(tasks.find(t=>t.kind==='trial')!.why,experiments[id])
      assert.equal(tasks.reduce((v,t)=>v+t.minutes,0),m)
      assert(tasks.every(t=>t.minutes>0))
      assert.equal(!!tasks.find(t=>t.kind==='quiz'),m===30)
      const q=makeDay('practice-choice',tasks,'build',10)
      assert(transferable({key:todayKey(q.id),value:q,rev:'check',at:11}))
    }
  }
  assert.deepEqual(plans,before)
  for(const experiment of ['__proto__','constructor','13-01','01-01?quiz','02-04/','']){
    assert.equal(selectedTrial('#experiment-'+experiment),undefined)
    assert.equal(trial(dayPlan(book,5,'build',last,false,undefined,{plans,experiment})),'01-01')
  }
})
test('a separate quiz may return only to a finished comparison of the same subject on this desk',()=>{
  const p=comparison('04-03',123)
  const route=todayRoute(p.id)
  const read=(key:string)=>key===todayKey(p.id)?p:undefined
  assert.equal(planForReturn(route,'04-03',read),route)
  assert.equal(planForReturn(route,'04-02',read),'')
  assert.equal(planForReturn(route,'04-03',()=>undefined),'')
  assert.equal(planForReturn(route,'04-03',()=>({...p,finished:0})),'')
  assert.equal(planForReturn(route,'04-03',()=>({...p,id:'otherplan'})),'')
  for(const back of [null,'//example.com',route+'&step=2',route+'#plan','/lab/04-03','/today/session?plan=bad']){
    assert.equal(planForReturn(back,'04-03',read),'')
  }
})
